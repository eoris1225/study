"""수능 영어 기출(평가원 PDF) → 기출 빈도순 단어 목록 + 실제 기출 예문.
사용: python3 tools/eng_gichul.py <pdf텍스트폴더> <출력.json>
 - 폴더 안의 YYYY[-mm].txt (pdftotext 결과, -layout 없이)를 읽음. mm 없으면 수능(11월).
 - 18~45번(독해)만 사용. 문장 단위로 쪼개 단어 원형(lemma)별로 몇 개 지문에 나왔는지 셈.
"""
import re, sys, json, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from eng_corpus import passages as corpus_passages, bad
from lemminflect import getAllLemmas
from wordfreq import zipf_frequency

src, out = sys.argv[1], sys.argv[2]
STOP_ZIPF = 6.0           # 이보다 흔한 단어(the, make, people…)는 제외. 5.0~6.0은 뜻을 달아 예문에서 누를 때 보이게
MIN_ZIPF = 1.5            # 너무 희귀(오타·고유명사 조각) 제외

JUNK = set('don isn doesn didn won couldn wouldn shouldn aren wasn weren haven hasn hadn ain mustn needn etc'.split())

def lemma(w):
    lw = w.lower(); L = getAllLemmas(lw)
    if not L: return lw
    for pos in (('VERB',) if re.search(r'(ing|ed|es|s)$', lw) else ()) + ('NOUN', 'ADJ', 'VERB', 'ADV'):
        if pos in L: return L[pos][0]
    return next(iter(L.values()))[0]

data = {}; passages = 0
for pid, sents in corpus_passages(src):
    passages += 1
    for sent in sents:
        for w in set(re.findall(r"[A-Za-z][a-z]+(?:-[a-z]+)?", sent)):
            if w[0].isupper() and sent.find(w) > 0: continue                    # 문장 중간 대문자 = 고유명사
            lm = lemma(w); z = zipf_frequency(lm, 'en')
            if z >= STOP_ZIPF or z < MIN_ZIPF or len(lm) < 3 or lm in JUNK: continue
            d = data.setdefault(lm, {'w': lm, 'z': round(z, 2), 'src': {}, 'forms': set()})
            d['forms'].add(w.lower())
            if pid not in d['src']: d['src'][pid] = sent
words = []
for d in data.values():
    n = len(d['src']); yrs = sorted({k.split('학년도')[0] for k in d['src']})
    ex = sorted(d['src'].items(), key=lambda kv: (bad(*kv), -int(kv[0][:4]), len(kv[1])))[:3]
    ex = [kv for kv in ex if bad(*kv) < 20] or ex[:1]          # 틀린 말이 섞였을 수 있는 문장은 다른 예문이 없을 때 하나만
    words.append({'w': d['w'], 'n': n, 'yrs': len(yrs), 'z': d['z'], 'forms': sorted(d['forms']), 'ex': [[k, v] for k, v in ex]})
words.sort(key=lambda x: (-x['n'], x['z']))
json.dump({'passages': passages, 'words': words}, open(out, 'w', encoding='utf-8'), ensure_ascii=False)
print('passages', passages, 'words', len(words), 'n>=2', sum(1 for w in words if w['n'] >= 2), 'n>=3', sum(1 for w in words if w['n'] >= 3))
