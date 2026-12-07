#!/usr/bin/env python3
"""이미 만든 영어 데이터에 작은 고침을 덧입힌다 (기출 원문 텍스트 폴더 없이도 되게).
원문 폴더가 있으면 tools/eng_gichul.py → eng_build.py → eng_sent.py를 다시 돌리면 되고, 그때는
tools/eng_corpus.py의 RELABEL과 data/eng/phrases.txt가 같은 고침을 이미 담고 있다.

  python3 tools/eng_patch.py && python3 tools/eng_build.py

1. 지문 이름 고치기 (eng_corpus.RELABEL): data/eng/gichul_words.json, js/eng/phrase.js
2. 숙어 하나 더하기 (ADD): js/eng/phrase.js의 PHRASE 끝에 붙이고(번호가 안 바뀌게),
   예문·구문 문장 중 그 말이 든 문장의 SENT에 자리를 적는다. 쉬움(ez)이면 공부 목록엔 안 들고 누르면 뜻만.
"""
import json, os, re, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
from eng_corpus import RELABEL

ADD = [  # (id, 보이는 말, 뜻, 찾을 정규식)
    ('whole-new', 'whole new', "완전히 새로운 (whole은 '전체의'가 아니라 new를 세게 함)", r'\bwhole new\b'),
]


def skey(s):
    """voca.js의 skey와 같은 값 (djb2, UTF-16 단위)"""
    h = 5381; b = s.encode('utf-16-le')
    for i in range(0, len(b), 2): h = ((h << 5) + h + (b[i] | b[i + 1] << 8)) & 0xFFFFFFFF
    d, out = '0123456789abcdefghijklmnopqrstuvwxyz', ''
    while True:
        out = d[h % 36] + out; h //= 36
        if not h: return out


def relabel(ex):
    return [[RELABEL.get(e[0], e[0])] + e[1:] for e in ex]


# 1. gichul_words.json
p = os.path.join(ROOT, 'data/eng/gichul_words.json'); W = json.load(open(p, encoding='utf-8'))
n1 = sum(e[0] in RELABEL for w in W['words'] for e in w['ex'])
for w in W['words']: w['ex'] = relabel(w['ex'])
json.dump(W, open(p, 'w', encoding='utf-8'), ensure_ascii=False)

# 2. phrase.js: 한 줄에 하나씩 window.X = …;
p = os.path.join(ROOT, 'js/eng/phrase.js'); L = open(p, encoding='utf-8').read().split('\n'); V = {}
for i, l in enumerate(L):
    m = re.match(r'window\.(\w+) = (.*);$', l)
    if m: V[m.group(1)] = (i, json.loads(m.group(2)))
(ip, P), (isn, SENT) = V['PHRASE'], V['SENT']
n2 = sum(e[0] in RELABEL for x in P for e in x['ex'])
for x in P: x['ex'] = relabel(x['ex'])

gm = json.loads(subprocess.check_output(['node', '-e', "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.GUMUN))", os.path.join(ROOT, 'js/eng/gumun.js')]))
texts = {}   # 문장 → 지문 이름
for w in W['words']:
    for e in w['ex']: texts.setdefault(e[1], e[0])
for x in P:
    for e in x['ex']: texts.setdefault(e[1], e[0])
for g in gm: texts.setdefault(g['s'], g['src'])
for pid, shown, m, pat in ADD:
    if any(x['id'] == pid for x in P): continue
    k, hits = len(P), [(s, src) for s, src in texts.items() if re.search(pat, s, re.I)]
    P.append({'id': pid, 'p': shown, 'm': m, 'n': len({src for _, src in hits}), 'ez': 1, 'ex': [[src, s] for s, src in hits[:3]]})
    for s, _ in hits:
        d = SENT.setdefault(skey(s), [[], [], [], []])
        for mm in re.finditer(pat, s, re.I): d[0].append([k, mm.start(), mm.end()])
    print('숙어 더함:', shown, len(hits), '문장')
L[ip] = 'window.PHRASE = ' + json.dumps(P, ensure_ascii=False, separators=(',', ':')) + ';'
L[isn] = 'window.SENT = ' + json.dumps(SENT, ensure_ascii=False, separators=(',', ':')) + ';'
open(p, 'w', encoding='utf-8').write('\n'.join(L))
print('지문 이름 고침: 단어 예문', n1, ', 숙어 예문', n2)
