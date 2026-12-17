"""Narration timing -> subtitle cues (voice/cues.json, read by the page and mix.py) and subtitles_en.srt.

Each line starts at START[id] (film seconds). Long lines split into two cues at a word (asr word timestamps).
Every cue is held at least 1.8 s and at least its spoken part + 0.6 s.
"""
import json, os
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(HERE, 'voice')
SPLIT = {'v01': ('see', ['Flip a padlock over.', 'See that tiny hole?']),
         'v03': ('water', ['Every time it rains,', 'water sneaks in through the top.']),
         'v05': ('and', ['The pins rust.', 'And in winter, the water freezes solid.']),
         'v08': ('and', ['Water runs straight through,', 'and drips out the bottom.']),
         'v09': ('oil', ['If a lock gets stiff,', 'oil the keyhole. Not the drain.'])}
lines = json.load(open(os.path.join(V, 'lines.json')))
dur = json.load(open(os.path.join(V, 'dur.json')))
words = json.load(open(os.path.join(V, 'words.json')))
# place lines: each after the previous one's hold; a split line's first half may need extra lead; a silence before v07
START, t = {}, 0.6
for L in lines:
    i = L['id']
    START[i] = round(t, 2)
    nxt = lines[lines.index(L) + 1]['id'] if L is not lines[-1] else None
    gap = 1.0
    if nxt in SPLIT:
        key = SPLIT[nxt][0]; s0 = next(x for x in words[nxt] if x[0].strip('.,?').lower() == key)[1]
        gap = max(gap, 2.4 - s0)
    if nxt == 'v07': gap += 1.5
    gap += {'v03': 0.12, 'v09': 0.3}.get(nxt, 0)
    t += dur[i] + gap
cues = []
for L in lines:
    i, t, d = L['id'], START[L['id']], dur[L['id']]
    if i in SPLIT:
        key, parts = SPLIT[i]
        w = next(x for x in words[i] if x[0].strip('.,?').lower() == key)
        s = w[1]
        b = t + s - 0.05
        cues.append({'id': i + 'a', 't0': t - 0.3, 't1': b, 'en': parts[0], 'spoken': s})
        cues.append({'id': i + 'b', 't0': b, 't1': t + d + 0.7, 'en': parts[1], 'spoken': d - s})
    else:
        cues.append({'id': i, 't0': t - 0.3, 't1': t + d + 0.7, 'en': L['text'], 'spoken': d})
cues.sort(key=lambda c: c['t0'])
for a, b in zip(cues, cues[1:]):
    if a['t1'] > b['t0'] - 0.05: a['t1'] = b['t0'] - 0.05
# short first halves may borrow time from before the line starts
for c in cues:
    need = max(1.8, c['spoken'] + 0.6)
    if c['t1'] - c['t0'] < need and c['id'].endswith('a'):
        c['t0'] = c['t1'] - need
for a, b in zip(cues, cues[1:]):
    if a['t1'] > b['t0'] - 0.05: a['t1'] = b['t0'] - 0.05
bad = [c for c in cues if c['t1'] - c['t0'] < max(1.8, c['spoken'] + 0.6) - 1e-6]
for c in cues:
    print(f"{c['id']:5} {c['t0']:6.2f}-{c['t1']:6.2f}  {c['t1'] - c['t0']:.2f}s (spoken {c['spoken']:.2f})  {c['en']}")
if bad: print('TOO SHORT:', [c['id'] for c in bad])
json.dump({'start': START, 'dur': dur, 'words': {k: words[k] for k in START}, 'cues': cues},
          open(os.path.join(V, 'cues.json'), 'w'), ensure_ascii=False, indent=1)
fmt = lambda s: f"{int(s // 3600):02d}:{int(s % 3600 // 60):02d}:{int(s % 60):02d},{int(round(s % 1 * 1000)) % 1000:03d}"
with open(os.path.join(HERE, 'subtitles_en.srt'), 'w', encoding='utf-8') as f:
    for n, c in enumerate(cues, 1):
        f.write(f"{n}\n{fmt(max(0, c['t0']))} --> {fmt(c['t1'])}\n{c['en']}\n\n")
print('cues', len(cues))
