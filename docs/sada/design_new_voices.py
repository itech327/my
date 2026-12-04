#!/usr/bin/env python3
"""Sada · design four new, distinctive Moroccan Darija voices (Gemini Voice design API).

Run on your own computer, with the Gemini key of the Sada project:

    GEMINI_API_KEY=... python3 design_new_voices.py

or in a Claude cloud session whose environment has the Gemini key as a network secret
(host generativelanguage.googleapis.com, header x-goog-api-key): python3 design_new_voices.py

It writes new-voices.json (voice ids, not secret) and one sample WAV per voice in samples/.
Voices already in new-voices.json are skipped, so it can be run again after a 429.
Only Python 3 is needed (no extra package).
"""
import base64, json, os, time, urllib.error, urllib.request

URL = 'https://generativelanguage.googleapis.com/v1beta/voices'
MODEL = 'gemini-3.8-flash-tts'
DARIJA = ' He speaks simple, general Moroccan Darija that every Moroccan understands, like a native Moroccan.'

VOICES = {
    # key: (display name, gender, design prompt)
    'hakim': ('Sada Hakim', 'male',
              'A calm, deep-voiced Moroccan man in his early 50s, an experienced teacher with a slightly low, grainy timbre.'
              ' He speaks slowly and clearly, with short pauses, never shouting, steady and reassuring, never theatrical.' + DARIJA),
    'salma': ('Sada Salma', 'female',
              'A Moroccan woman in her late 30s with a warm, slightly husky, low-pitched voice. Direct and natural,'
              ' like a friend explaining something important; relaxed, no forced enthusiasm, no sing-song advertising tone.'
              + DARIJA.replace('He ', 'She ')),
    'ilyas': ('Sada Ilyas', 'male',
              'An energetic Moroccan man in his mid 20s, quick and punchy delivery, bright mid-range voice with a natural laugh in it,'
              ' like a sports commentator hosting a quiz show; lively but never childish.' + DARIJA),
    'rawi': ('Sada Rawi', 'male',
             'A Moroccan storyteller in his 40s with a soft, low, intimate voice close to the microphone, like a late-night'
             ' radio narrator; smooth, unhurried and expressive, with gentle emphasis on key words.' + DARIJA),
}


def post(body):
    # on a Mac: GEMINI_API_KEY=... ; in a Claude cloud session the network secret is added by the proxy
    key = os.environ.get('GEMINI_API_KEY', 'proxy-injected')
    for i in range(6):
        req = urllib.request.Request(URL, json.dumps(body).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': key})
        try:
            return json.load(urllib.request.urlopen(req, timeout=120))
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 503):
                raise SystemExit(f'{e.code}: {e.read()[:300]!r}')
            time.sleep(20 * (i + 1))
    raise SystemExit('gave up after retries')


def main():
    out = 'new-voices.json'
    ids = json.load(open(out)) if os.path.exists(out) else {}
    os.makedirs('samples', exist_ok=True)
    for key, (name, gender, prompt) in VOICES.items():
        if key in ids:
            continue
        d = post({'store': True, 'voice': {'model': MODEL, 'type': 'prompted', 'display_name': name,
                                           'gender': gender, 'language_code': 'ar-MA', 'prompted': {'input': prompt}}})
        ids[key] = d['id']
        json.dump(ids, open(out, 'w'), indent=2, sort_keys=True)
        if d.get('sample_audio', {}).get('data'):
            open(os.path.join('samples', f'{key}.wav'), 'wb').write(base64.b64decode(d['sample_audio']['data']))
        print(key, d['id'], flush=True)
        time.sleep(5)
    print('Done. Send new-voices.json (ids only, no key) back to Claude.')


if __name__ == '__main__':
    main()
