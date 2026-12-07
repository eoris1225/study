"""기출 숙어 + 문장 구조 → js/eng/phrase.js
사용: python3 tools/eng_sent.py <기출 텍스트 폴더> [--model en_core_web_trf] [--cache 파일] [--report 파일]
 1) data/eng/phrases.txt의 숙어를 기출 339지문에서 찾아 몇 개 지문에 나오는지 세고, 기출 예문 3개를 고른다.
 2) 앱에 나오는 모든 예문(단어 예문, 숙어 예문, 구문 문장)마다 미리 계산해 둔다:
    - 숙어 위치(글자 범위): 예문에서 숙어 속 단어를 누르면 숙어째로 밑줄 + 뜻
    - 문장 구조: 주어·동사·목적어·보어·수식어 덩어리, 꾸밈말 괄호, 진짜 동사
 spaCy 의존 구문 분석. en_core_web_trf(정확)가 있으면 그것, 없으면 en_core_web_sm.
 숙어 판정은 단어 순서만이 아니라 의존 관계도 본다: result in의 result가 명사면(the result in Korea) 숙어가 아님.
"""
import sys, os, re, json, argparse, subprocess
from collections import defaultdict
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from eng_corpus import passages, bad
import spacy
from spacy.tokens import DocBin

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('--model', default=None); ap.add_argument('--cache', default=None); ap.add_argument('--report', default=None)
args = ap.parse_args()

# ── 숙어 목록 ──
FUNC = set('''in on at as a an the for by to with so such not both either neither whether even rather according due because thanks
 instead regardless along apart other now given when there it no more over can of from into than that this some many what which only
 far anything nothing let after above provided providing about worth from'''.split())
STOP = {'.', ';', ':', '?', '!', '—', '–', '(', ')', '"', '“', '”'}


def compile_pat(s):
    pre, els = [], []
    for t in s.split():
        m = re.match(r'^A(\d*)(,?)$', t)
        if t == 'AA': els.append(('gap', 1, 12, False))
        elif m: els.append(('gap', 1, int(m.group(1) or (10 if m.group(2) else 6)), bool(m.group(2))))
        elif t in ('V', '-ing'): els.append(('look', {'V': {'@V'}, '-ing': {'@ING'}}[t], False))
        elif t.startswith('>!'): els.append(('look', set(t[2:].split('/')), True))
        elif t.startswith('>'): els.append(('look', set(t[1:].split('/')), False))
        elif t == '<P': pre.append('P')
        elif t == '~be': pre.append('~be')
        elif t == 'CMP': els.append(('cmp',))
        else:
            w, _, cond = t.partition(':'); els.append(('w', w, cond))
    assert els and els[0][0] == 'w', s
    return pre, els


def slug(p):
    return re.sub(r'-+', '-', re.sub(r'[^a-z]+', '-', p.lower().replace('~', ' x '))).strip('-')


PH = []
for ln in open(os.path.join(ROOT, 'data/eng/phrases.txt'), encoding='utf-8'):
    if ln.startswith('#') or not ln.strip(): continue
    p = ln.rstrip('\n').split('\t')
    assert len(p) >= 3, ln
    PH.append({'pats': [compile_pat(x.strip()) for x in p[0].split('|')], 'p': p[1], 'm': p[2], 'ez': len(p) > 3 and p[3] == '쉬움'})
ids = {}
for ph in PH:
    i = slug(ph['p']); assert i not in ids, ('같은 id', i); ids[i] = 1; ph['id'] = i
FIRST = defaultdict(list)                      # 첫 단어 → (숙어 번호, 패턴)
for pi, ph in enumerate(PH):
    for pre, els in ph['pats']: FIRST[els[0][1]].append((pi, pre, els))


TAGRE = re.compile(r'^(VB[DGNPZ]?|NNS?|JJ[RS]?|RB[RS]?|IN|DT|PRP)$')


def wmatch(w, cond, t):
    """cond: VBN·RB 같은 세부 품사, VERB·ADJ 같은 품사, prep·mark 같은 의존 관계, -dobj = 그 관계의 자식이 없어야 함 (: 로 여러 개)"""
    if not (t.lower_ == w or t.lemma_.lower() == w): return False
    for c in filter(None, cond.split(':')):
        if c.startswith('-'):
            if any(x.dep_ == c[1:] for x in t.children): return False
        elif TAGRE.match(c):
            if t.tag_ != c: return False
        elif c.isupper():
            if t.pos_ != c: return False
        elif t.dep_ != c: return False
    return True


NOT_NP = {'ADP', 'AUX', 'SCONJ'}
FINITE = {'VB', 'VBZ', 'VBP', 'VBD', 'VBG'}


def np_gap(T, a, b):
    """동사 + A + 전치사 꼴에서 A는 명사 덩어리여야 함 (prevent or reduce damage from은 아님)"""
    return all(T[x].pos_ not in NOT_NP and T[x].tag_ not in FINITE for x in range(a, b))


def look(sets, T, j):
    t = T[j] if j < len(T) else None
    for x in sets:
        if x == 'P' and (t is None or t.is_punct): return True
        if t is None: continue
        if x == '@V' and t.tag_ == 'VB': return True
        if x == '@ING' and t.tag_ == 'VBG': return True
        if t.lower_ == x: return True
    return False


def match_at(els, T, i, lo, np=False):
    """i번 토큰부터 패턴을 맞춰 고정 단어 토큰 번호 목록을 돌려줌. lo = 이 문장의 끝, np = 틈(A)은 명사 덩어리만"""
    def rec(k, j, acc):
        if k == len(els): return acc
        e = els[k]
        if e[0] == 'w':
            return rec(k + 1, j + 1, acc + [j]) if j < lo and wmatch(e[1], e[2], T[j]) else None
        if e[0] == 'cmp':
            ok = j < lo and (T[j].tag_ in ('JJR', 'RBR') or T[j].lower_ in ('more', 'less', 'fewer'))
            return rec(k + 1, j + 1, acc + [j]) if ok else None
        if e[0] == 'gap':
            _, a, b, commas = e
            for g in range(1, b + 1):
                x = j + g - 1
                if x >= lo or T[x].text in STOP or (not commas and T[x].text == ','): break
                if np and not np_gap(T, x, x + 1): break
                if g >= a:
                    r = rec(k + 1, j + g, acc)
                    if r is not None: return r
            return None
        if e[0] == 'look':
            return rec(k + 1, j, acc) if look(e[1], T, j) != e[2] else None
    return rec(0, i, [])


BLOCK = {'advcl', 'relcl', 'acl', 'conj', 'parataxis', 'csubj', 'csubjpass', 'appos'}


def attached(idx, T):
    """첫 단어가 동사·형용사인 숙어: 뒤의 단어들이 실제로 그 말에 붙어 있는지 (2단계 위까지, 다른 절을 거치면 안 됨)"""
    s = set(idx)
    for x in idx[1:]:
        t, ok = T[x], False
        for _ in range(3):
            if t.head.i == t.i: break
            if t.i != x and t.dep_ in BLOCK: break
            t = t.head
            if t.i in s and t.i != x: ok = True; break
        if not ok: return False
    return True


def find_phrases(doc):
    T, found = list(doc), set()
    for sent in doc.sents:
        lo = sent.end
        for i in range(sent.start, sent.end):
            t = T[i]
            for key in {t.lower_, t.lemma_.lower()}:
                for pi, pre, els in FIRST.get(key, ()):
                    if 'P' in pre and i > sent.start and not T[i - 1].is_punct: continue
                    if '~be' in pre and i > 0 and T[i - 1].lemma_ in ('be', 'get'): continue
                    content = els[0][1] not in FUNC
                    r = match_at(els, T, i, lo, np=content)
                    if not r: continue
                    if content:
                        if T[r[0]].pos_ not in ('VERB', 'ADJ'): continue
                        if not attached(r, T): continue
                    if els[0][1] in ('so', 'such') and len(r) == 2 and r[1] - r[0] > 1:
                        # so ~ that: 사이엔 형용사·부사·명사만, that절이 그 사이 말에 붙어야 함 (so appealing is that…은 아님)
                        if not np_gap(T, r[0] + 1, r[1]): continue
                        if not (r[0] <= T[r[1]].head.head.i < r[1]): continue
                    found.add((pi, tuple(r)))
    keep, used = [], set()
    for pi, idx in sorted(found, key=lambda x: (-len(x[1]), x[1][0])):   # 겹치면 긴 숙어 우선 (as a result of > as a result)
        if used & set(idx): continue
        keep.append((pi, idx)); used |= set(idx)
    return sorted(keep, key=lambda x: x[1][0])


def ranges(T, idx):
    """토큰 번호들 → 이어진 것끼리 묶은 글자 범위 [a, b, a, b, …]"""
    out = []
    for x in sorted(idx):
        a, b = T[x].idx, T[x].idx + len(T[x].text)
        if out and x - 1 in idx and T[x - 1].idx + len(T[x - 1].text) <= a and out[-1][2] == x - 1: out[-1][1] = b; out[-1][2] = x
        else: out.append([a, b, x])
    return [v for r in out for v in r[:2]]


# ── 문장 구조 ──
LINKING = set('be seem appear become remain look sound feel get grow stay prove turn keep'.split())
ROLE = {'S': 0, 'V': 1, 'O': 2, 'C': 3, 'M': 4, 'J': 5, 'G': 6, 'R': 7}
SAY = set('say ask suggest reply add tell explain shout answer whisper cry exclaim respond think wonder write insist announce continue admit remark note comment declare mutter laugh sigh scream yell call murmur'.split())


def structure(doc):
    T = list(doc); chunks, parens, verbs = [], [], []
    for sent in doc.sents:
        root = sent.root
        if root.pos_ not in ('VERB', 'AUX'): return None
        cons, vgs, n = {}, [], [0]

        def add(role, toks):
            n[0] += 1
            for t in toks: cons.setdefault(t.i, (n[0], role))
            return n[0]

        def clause(h):
            vg = [h] + [c for c in h.children if c.dep_ in ('aux', 'auxpass', 'neg', 'prt')]
            vgs.append((add('V', vg), sorted(t.i for t in vg)))
            kids = [c for c in h.children if c not in vg]
            has_obj = any(c.dep_ == 'dobj' for c in kids)
            there = any(c.dep_ == 'expl' and c.lower_ == 'there' for c in kids)
            # 가주어 it … 진주어 (It is important to…, It is true that…, It is said that…, It seems that…)
            it = next((c for c in kids if c.dep_ in ('nsubj', 'nsubjpass', 'expl') and c.lower_ == 'it'), None); real = None
            if it is not None and (any(c.dep_ in ('acomp', 'attr') for c in kids) and h.lemma_ in LINKING
                                   or any(c.dep_ == 'auxpass' for c in h.children) or h.lemma_ in ('seem', 'appear', 'happen')):
                for c in kids:
                    if c.dep_ in ('ccomp', 'xcomp', 'csubj', 'advcl') and c.i > h.i:
                        f = next(iter(c.subtree)).lower_
                        if f == 'to' and h.lemma_ in ('seem', 'appear', 'happen') and not any(x.dep_ in ('acomp', 'attr') for x in kids): continue  # it seems to be X는 가주어 아님
                        if f in ('that', 'to', 'whether', 'what', 'how', 'why', 'who', 'when', 'where', 'if'): real = c; break
            for c in kids:
                d = c.dep_
                if real is not None and c is it: add('G', list(c.subtree)); continue
                if c is real: add('R', list(c.subtree)); continue
                if d == 'punct':
                    inner = [x for x in c.subtree if x.i != c.i]
                    if any(not x.is_punct for x in inner):          # “Try adding…,” he suggested: 따옴표에 매달린 말
                        add('O' if h.lemma_ in SAY else 'M', inner)
                    continue
                if d == 'conj' and c.pos_ in ('VERB', 'AUX'): clause(c); continue
                if d in ('nsubj', 'nsubjpass', 'csubj', 'csubjpass'): r = 'S'
                elif d == 'expl': r = 'V' if c.lower_ == 'there' else 'S'
                elif d in ('dobj', 'dative'): r = 'O'
                elif d == 'attr': r = 'S' if there else 'C'
                elif d in ('acomp', 'oprd'): r = 'C'
                elif d == 'ccomp': r = 'C' if h.lemma_ == 'be' else 'O'
                elif d == 'xcomp': r = 'C' if (has_obj or h.lemma_ in LINKING) else 'O'
                elif d in ('cc', 'mark', 'preconj'): r = 'J'
                else: r = 'M'
                add(r, list(c.subtree))
        clause(root)
        if any(not t.is_punct and t.i not in cons for t in sent): return None   # 분석이 이상하면 구조를 안 보여 줌
        # can easily see, does not really matter: 동사 사이의 부사 한 단어는 동사 덩어리에 넣음
        for cid, vi in vgs:
            for t in sent:
                c = cons.get(t.i)
                if c and c[1] == 'M' and vi[0] < t.i < vi[-1] and t.dep_ in ('advmod', 'neg') and sum(1 for v in cons.values() if v[0] == c[0]) == 1:
                    cons[t.i] = (cid, 'V')
        # 덩어리: 같은 성분이 이어진 토큰들 (문장 부호는 끊되 덩어리 끝에서 뺌)
        runs, cur = [], None
        for t in sent:
            c = cons.get(t.i)
            if c is None: cur = None; continue
            if cur and cur[0] == c[0]: cur[2].append(t)
            else: cur = [c[0], c[1], [t]]; runs.append(cur)
        for cid, role, toks in runs:
            while toks and toks[-1].is_punct: toks.pop()
            while toks and toks[0].is_punct: toks.pop(0)
            if not toks: continue
            a, b = toks[0].idx, toks[-1].idx + len(toks[-1].text)
            if chunks and role == 'V' and chunks[-1][2] == ROLE['V'] and not doc.text[chunks[-1][1]:a].strip():
                chunks[-1][1] = b                                      # There + are → 한 덩어리
            else: chunks.append([a, b, ROLE[role]])
        # 꾸밈말 괄호: 관계절·분사구·to부정사 꾸밈·동격, 주어 속 명사를 꾸미는 전치사구
        for t in sent:
            if t.dep_ in ('relcl', 'acl', 'appos') or (t.dep_ == 'prep' and t.head.pos_ in ('NOUN', 'PROPN', 'PRON', 'NUM') and cons.get(t.i, (0, ''))[1] == 'S'):
                st = [x for x in t.subtree]
                while st and st[-1].is_punct: st.pop()
                while st and st[0].is_punct: st.pop(0)
                if not st: continue
                a, b = st[0].idx, st[-1].idx + len(st[-1].text)
                if any(c[0] < a < c[1] < b or a < c[0] < b < c[1] for c in chunks): continue   # 덩어리를 넘나들면 버림
                if any(c[0] == a and c[1] == b for c in chunks): continue
                parens.append([a, b])
        for cid, vi in vgs:
            verbs += ranges(T, set(vi))
        if not any(c[2] == ROLE['V'] for c in chunks): return None
    parens = sorted({tuple(p) for p in parens})
    return [v for c in chunks for v in c], [v for p in parens for v in p], verbs


def skey(s):
    """voca.js의 skey와 같은 값 (djb2, UTF-16 단위)"""
    h = 5381
    b = s.encode('utf-16-le')
    for i in range(0, len(b), 2):
        h = ((h << 5) + h + (b[i] | b[i + 1] << 8)) & 0xFFFFFFFF
    d, out = '0123456789abcdefghijklmnopqrstuvwxyz', ''
    while True:
        out = d[h % 36] + out; h //= 36
        if not h: return out


# ── 실행 ──
model = args.model
if not model:
    try: spacy.util.get_package_path('en_core_web_trf'); model = 'en_core_web_trf'
    except Exception: model = 'en_core_web_sm'
nlp = spacy.load(model)
print('model', model)

corpus = passages(args.src)
gich = json.loads(open(os.path.join(ROOT, 'js/eng/gichul.js'), encoding='utf-8').read().split('window.GICHUL = ', 1)[1].rstrip().rstrip(';'))
gm = json.loads(subprocess.check_output(['node', '-e', "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.GUMUN))", os.path.join(ROOT, 'js/eng/gumun.js')]))

texts = [s for _, ss in corpus for s in ss] + [e[1] for w in gich['words'] for e in w['ex']] + [g['s'] for g in gm]
docs = {}
if args.cache and os.path.exists(args.cache):
    for d in DocBin().from_disk(args.cache).get_docs(nlp.vocab): docs[d.text] = d
todo = [t for t in dict.fromkeys(texts) if t not in docs]
print('parse', len(todo), 'new of', len(set(texts)))
for t, d in zip(todo, nlp.pipe(todo, batch_size=32)): docs[t] = d
if todo and args.cache:
    db = DocBin()
    for d in docs.values(): db.add(d)
    db.to_disk(args.cache)

# 1) 기출에서 숙어 세기 + 예문
hits = defaultdict(dict)            # 숙어 번호 → {지문: 문장}
for pid, ss in corpus:
    for s in ss:
        for pi, idx in find_phrases(docs[s]):
            hits[pi].setdefault(pid, s)
for pi, ph in enumerate(PH):
    h = hits.get(pi, {})
    ph['n'] = len(h)
    ex = sorted(h.items(), key=lambda kv: (bad(*kv), -int(kv[0][:4]), len(kv[1])))[:3]
    ph['ex'] = [[k, v] for k, v in ([kv for kv in ex if bad(*kv) < 20] or ex[:1])]

# 2) 앱에 나오는 모든 문장: 숙어 위치 + 구조
order = sorted([i for i, ph in enumerate(PH) if ph['n']], key=lambda i: (-PH[i]['n'], i))
pos = {pi: k for k, pi in enumerate(order)}
app = list(dict.fromkeys([e[1] for w in gich['words'] for e in w['ex']] + [e[1] for i in order for e in PH[i]['ex']] + [g['s'] for g in gm]))
for s in app:
    if s not in docs: docs[s] = nlp(s)
SENT, nsx, nph = {}, 0, 0
for s in app:
    if any(ord(c) > 0xFFFF for c in s): continue
    d = docs[s]; T = list(d)
    ph = [[pos[pi]] + ranges(T, set(idx)) for pi, idx in find_phrases(d) if pi in pos]
    sx = structure(d)
    nph += bool(ph); nsx += bool(sx)
    k = skey(s); assert k not in SENT or SENT[k][4] == s, ('키 충돌', s)
    SENT[k] = [ph or 0] + (list(sx) if sx else [0, 0, 0]) + [s]
for k in SENT: SENT[k].pop()            # 충돌 검사용으로 넣은 문장은 빼고 저장

out = [{'id': PH[i]['id'], 'p': PH[i]['p'], 'm': PH[i]['m'], 'n': PH[i]['n'], **({'ez': 1} if PH[i]['ez'] else {}), 'ex': PH[i]['ex']} for i in order]
js = ('/* 자동 생성: tools/eng_sent.py (spaCy ' + model + ') — 기출 숙어와 문장 구조. 고치려면 data/eng/phrases.txt를 고치고 다시 실행 */\n'
      'window.PHRASE = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'
      '/* 문장키 → [숙어 [번호, 시작, 끝, …], 덩어리 [시작, 끝, 성분(0 주어 1 동사 2 목적어 3 보어 4 수식어 5 연결 6 가주어 7 진주어)…], 꾸밈 괄호 [시작, 끝…], 진짜 동사 [시작, 끝…]] */\n'
      'window.SENT = ' + json.dumps(SENT, ensure_ascii=False, separators=(',', ':')) + ';\n')
open(os.path.join(ROOT, 'js/eng/phrase.js'), 'w', encoding='utf-8').write(js)
print('phrases', len(out), 'study (n>=2, not easy)', sum(1 for p in out if p['n'] >= 2 and not p.get('ez')), '| sentences', len(SENT), 'with phrase', nph, 'with structure', nsx, '| bytes', len(js.encode()))

if args.report:
    with open(args.report, 'w', encoding='utf-8') as f:
        for i in order:
            ph = PH[i]; f.write(f"\n## {ph['p']}  n={ph['n']}{'  쉬움' if ph['ez'] else ''}  — {ph['m']}\n")
            for pid, s in list(hits[i].items())[:8]:
                d = docs[s]; T = list(d); mk = s
                for pi, idx in reversed(find_phrases(d)):
                    if pi != i: continue
                    for x in sorted(idx, reverse=True):
                        a, b = T[x].idx, T[x].idx + len(T[x].text); mk = mk[:a] + '[' + mk[a:b] + ']' + mk[b:]
                f.write(f"  - {mk}\n")
