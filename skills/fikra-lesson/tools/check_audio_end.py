#!/usr/bin/env python3
"""Check that no voice clip lost its last words.

Since 10 Dec 2026 Sada sometimes cuts the end of a clip. This tool transcribes
the last seconds of each clip with faster-whisper and compares them with the
end of the text that was sent to the voice (audioText, or `text` in a 3D
page's VOICE table).

Usage:
  python3 check_audio_end.py LESSON.html [LESSON2.html ...] [--model small] [--tail 5]
  python3 check_audio_end.py --selftest LESSON.html     # also cuts each clip by 0,8 s and expects a failure

Exit code 1 when a clip looks cut. Needs ffmpeg and `pip install faster-whisper`
(the model is downloaded from the Hugging Face Hub the first time).
"""
import difflib, os, re, subprocess, sys, tempfile

AR_DIAC = re.compile(r'[ً-ْٰـ]')


def norm(s):
    s = AR_DIAC.sub('', s)
    s = re.sub('[إأآا]', 'ا', s)
    s = s.replace('ى', 'ي').replace('ة', 'ه').replace('ؤ', 'و').replace('ئ', 'ي')
    s = re.sub(r'[^ء-يa-zA-Z0-9 ]', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def pairs(html_path):
    """(audio file, spoken text) pairs found in a lesson page or JSON spec."""
    s = open(html_path, encoding='utf-8').read()
    out = []
    q = r'(["\'`])((?:\\.|(?!\1).)*)\1'
    # light lessons and specs: an object with audio then audioText (either order, within 4000 chars)
    for m in re.finditer(r'["\']?audio["\']?\s*:\s*["\'](audio/[^"\']+\.mp3)["\']', s):
        win = s[max(0, m.start() - 4000): m.end() + 4000]
        t = None
        best = None
        for tm in re.finditer(r'["\']?(?:audioText|text)["\']?\s*:\s*' + q, win):
            d = abs(tm.start() - (m.start() - max(0, m.start() - 4000)))
            if re.search('[؀-ۿ]', tm.group(2)) and (best is None or d < best):
                best, t = d, tm.group(2)
        if m.group(1) != 'audio/file.mp3':  # placeholder in the engine's comments
            out.append((m.group(1), t))
    seen, res = set(), []
    for a, t in out:
        if a not in seen:
            seen.add(a); res.append((a, t))
    return res


def load_tail(path, tail):
    import numpy as np
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32)
    return x[-int(tail * 16000):] if tail else x


def score(text, heard):
    """How well the LAST WORD of the text matches the very end of what was heard (0 to 1).

    Only the end counts: a clip that lost its last word still matches most of the sentence,
    so a whole-sentence comparison would pass it."""
    a = norm(text).replace(' ', '')[-7:]
    b = norm(heard).replace(' ', '')[-12:]
    if not a or not b:
        return 0.0
    best = 0.0
    for i in range(0, max(1, len(b) - len(a) + 1)):
        best = max(best, difflib.SequenceMatcher(None, a, b[i:i + len(a) + 2]).ratio())
    return best


def main():
    args = sys.argv[1:]
    model_name, tail, selftest = 'small', 5.0, False
    if '--model' in args:
        i = args.index('--model'); model_name = args[i + 1]; del args[i:i + 2]
    if '--tail' in args:
        i = args.index('--tail'); tail = float(args[i + 1]); del args[i:i + 2]
    if '--selftest' in args:
        args.remove('--selftest'); selftest = True
    if not args:
        print(__doc__); sys.exit(2)
    from faster_whisper import WhisperModel
    model = WhisperModel(model_name, device='cpu', compute_type='int8')

    def cut_copy(path, cut):
        """A copy that loses `cut` seconds of SPEECH: trailing silence (Sada pads, we add 0,5 s) is ignored."""
        dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                                   capture_output=True, text=True).stdout)
        log = subprocess.run(['ffmpeg', '-nostdin', '-i', path, '-af', 'silencedetect=n=-40dB:d=0.2', '-f', 'null', '-'],
                             capture_output=True, text=True).stderr
        starts = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', log)]
        ends = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', log)]
        speech_end = starts[-1] if starts and len(starts) > len(ends) else dur
        tmp = tempfile.NamedTemporaryFile(suffix='.wav', delete=False).name
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', path, '-t', str(max(0.5, speech_end - cut)), tmp], check=True)
        return tmp

    def heard_tail(path, t):
        segs, _ = model.transcribe(load_tail(path, t), language='ar', beam_size=1, vad_filter=False)
        return ' '.join(x.text for x in segs).strip()

    def judge(path, text):
        """Best score over three windows (tail, tail + 3 s, whole clip): Whisper sometimes hears nothing in a short tail."""
        h = heard_tail(path, tail); sc = score(text, h)
        for t2 in (tail + 3, 0):
            if sc >= 0.5:
                break
            h2 = heard_tail(path, t2); s2 = score(text, h2)
            if s2 > sc:
                h, sc = h2, s2
        return sc, h

    bad = 0
    for page in args:
        base = os.path.dirname(os.path.abspath(page))
        for audio, text in pairs(page):
            path = os.path.join(base, audio)
            if not os.path.exists(path):
                print(f'MISSING  {audio}'); bad += 1; continue
            if not text:
                print(f'NO TEXT  {audio} (add audioText or text next to it)'); continue
            sc, h = judge(path, text)
            ok = sc >= 0.5
            bad += 0 if ok else 1
            print(f"{'OK  ' if ok else 'CUT?'} {sc:.2f}  {os.path.basename(audio)}  | text …{norm(text)[-28:]} | heard …{norm(h)[-28:]}")
            if selftest:
                sc2, _ = judge(cut_copy(path, 0.8), text)  # same three windows as the real check
                print(f"     selftest cut 0,8 s → {sc2:.2f} {'(caught)' if sc2 < 0.5 else '(NOT caught)'}")
    print('RESULT:', 'OK' if not bad else f'{bad} clip(s) to listen to')
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
