#!/usr/bin/env python3
"""Record a pronunciation correction, and keep it only if it measurably helps.

The owner hears a word read wrongly and says how it should sound. This tool:
  1. makes N takes of a sentence with the word as written, and N with the replacement spelling,
     using the designed Gemini voice (direct call);
  2. transcribes every take with the Darija recognizer and scores it against the intended text;
  3. adds the word to data/respell.tsv (and the app's respell.json) only if the replacement
     lowers the mean CER by at least --margin, or if --force says a native listener asked for it;
  4. logs the decision in data/corrections.tsv either way.

    add_correction.py WORD REPLACEMENT --context "جملة فيها WORD" --asr ASR_DIR
    add_correction.py فلاح فلّاح --context "كان الفلاح كيسقي الأرض" --asr ASR_DIR --voice darija-male
    add_correction.py WORD REPLACEMENT --force --note "owner ear 2026-11-25"      # no test, owner's decision

Needs GEMINI_API_KEY (or the cloud proxy), a CPU torch and transformers, and the recognizer
(see connector_eval.py). Variants of the word with the Arabic prefixes و ف ب ل ال are
added too when --prefixes is given.
"""
import argparse
import base64
import datetime
import importlib.util
import json
import os
import re
import subprocess
import sys
import tempfile
import wave

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, '..', 'data')
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
TSV = os.path.join(DATA, 'respell.tsv')
LOG = os.path.join(DATA, 'corrections.tsv')
APP_JSON = os.path.join(REPO, 'app', 'src', 'lib', 'darija', 'respell.json')
VOICES = os.path.join(REPO, 'app', 'src', 'lib', 'tts', 'designed-voices.json')
STYLE = ('Speak in natural, general Moroccan Darija that every Moroccan understands, like a native speaker from Morocco. '
         'Relaxed and friendly, like chatting with a close friend. Short natural breathing pauses.')
sys.path.insert(0, HERE)
from normalize import normalize, load_respell  # noqa: E402


def speak(voice_id: str, text: str, dest: str) -> None:
    body = {'model': 'gemini-3.8-flash-tts',
            'input': [{'type': 'user_input', 'content': [{'type': 'text', 'text': text, 'annotations': [{'type': 'speech_metadata', 'style': STYLE}]}]}],
            'response_format': {'type': 'audio'}, 'generation_config': {'speech_config': [{'voice': voice_id}]}}
    key = os.environ.get('GEMINI_API_KEY', 'proxy-injected')
    r = subprocess.run(['curl', '-s', '-m', '120', 'https://generativelanguage.googleapis.com/v1beta/interactions', '-H', 'content-type: application/json',
                        '-H', f'x-goog-api-key: {key}', '-d', json.dumps(body)], capture_output=True, text=True)
    j = json.loads(r.stdout)
    if 'error' in j:
        raise RuntimeError(j['error']['message'][:160])
    data = [c['data'] for s in j['steps'] if s['type'] == 'model_output' for c in s['content'] if c['type'] == 'audio'][-1]
    pcm = base64.b64decode(data)
    if pcm[:4] == b'RIFF':
        open(dest, 'wb').write(pcm)
    else:
        with wave.open(dest, 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)


def mean_cer(ce, asr, voice_id, spoken, intended, n, tmp, tag):
    scores = []
    for i in range(n):
        wav = os.path.join(tmp, f'{tag}{i}.wav')
        speak(voice_id, spoken, wav)
        heard = asr(wav)
        c, _ = ce.rates(intended, heard)
        scores.append(c)
        print(f'  {tag} take {i + 1}: CER {c:.3f}  {heard}', flush=True)
    return sum(scores) / len(scores)


def add_entries(entries: dict[str, str]) -> None:
    have = load_respell()
    new = {w: r for w, r in entries.items() if have.get(w) != r}
    if not new:
        return
    text = open(TSV, encoding='utf-8').read()
    if not text.endswith('\n'):
        text += '\n'
    text += ''.join(f'{w}\t{r}\n' for w, r in new.items())
    open(TSV, 'w', encoding='utf-8').write(text)
    merged = {**have, **new}
    with open(APP_JSON, 'w', encoding='utf-8') as f:
        json.dump(merged, f, ensure_ascii=False, indent=2)
        f.write('\n')


def log(row: list[str]) -> None:
    new = not os.path.exists(LOG)
    with open(LOG, 'a', encoding='utf-8') as f:
        if new:
            f.write('# date\tword\treplacement\tdecision\tcer_before\tcer_after\tnote\n')
        f.write('\t'.join(row) + '\n')


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('word')
    ap.add_argument('replacement')
    ap.add_argument('--context', help='a sentence that contains the word, as written')
    ap.add_argument('--asr')
    ap.add_argument('--voice', default='darija-male', help='key in designed-voices.json')
    ap.add_argument('--takes', type=int, default=4)
    ap.add_argument('--margin', type=float, default=0.02)
    ap.add_argument('--force', action='store_true', help="a native listener asked for it: add without testing")
    ap.add_argument('--prefixes', action='store_true', help='also add the word with the prefixes و ف ب ل ال')
    ap.add_argument('--note', default='')
    a = ap.parse_args()
    today = datetime.date.today().isoformat()
    entries = {a.word: a.replacement}
    if a.prefixes:
        for p in ('و', 'ف', 'ب', 'ل', 'ال', 'وال', 'فال', 'بال', 'لل'):
            entries[p + a.word] = p + a.replacement
    if a.force:
        add_entries(entries)
        log([today, a.word, a.replacement, 'added (owner)', '', '', a.note or 'native listener asked'])
        print(f'added {len(entries)} entries without a test')
        return
    if not (a.context and a.asr):
        sys.exit('--context and --asr are needed for a test (or use --force)')
    if a.word not in a.context:
        sys.exit('the context sentence must contain the word exactly as written')
    spec = importlib.util.spec_from_file_location('ce', os.path.join(HERE, 'connector_eval.py'))
    ce = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(ce)
    asr = ce.Asr(a.asr)
    voice_id = json.load(open(VOICES))[a.voice]
    intended = normalize(a.context)
    # the recognizer writes what it hears, so score both variants against the intended text
    before = normalize(a.context)
    after = normalize(a.context.replace(a.word, a.replacement))
    with tempfile.TemporaryDirectory() as tmp:
        cb = mean_cer(ce, asr, voice_id, before, intended, a.takes, tmp, 'before')
        ca = mean_cer(ce, asr, voice_id, after, intended, a.takes, tmp, 'after')
    print(f'\nbefore {cb:.3f}  after {ca:.3f}  (needs a drop of {a.margin})')
    if cb - ca >= a.margin:
        add_entries(entries)
        log([today, a.word, a.replacement, 'added', f'{cb:.3f}', f'{ca:.3f}', a.note])
        print(f'kept: {len(entries)} entries added to respell.tsv and respell.json')
    else:
        log([today, a.word, a.replacement, 'rejected', f'{cb:.3f}', f'{ca:.3f}', a.note])
        print('rejected: the replacement does not help beyond take-to-take noise. Logged, nothing changed.')


if __name__ == '__main__':
    main()
