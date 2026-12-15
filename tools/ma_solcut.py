"""이동훈 기출 해설 그림(img/ma/s/*.png)을 줄 단위로 나눌 자리를 찾아 js/ma/solcut.js 로 쓴다.
막혔을 때 해설을 한 줄씩 보여 주는 데 쓴다 (math.js).

  python3 tools/ma_solcut.py

한 줄 = 잉크가 있는 가로 띠. 빈 줄이 16px 이상이면 줄이 바뀐 것으로 본다 (분수의 분자·가로선·분모 사이는 3~11px).
첫 띠(문항 번호와 '|답 ②')는 답이 보이므로 빼고, '[풀이]' 줄은 다음 줄과 붙인다. 20px보다 낮은 띠(가로선)는 다음 줄에 붙인다.
결과: window.MSCUT = { A002: [첫 줄 위 y, 1줄 높이, 2줄 높이, ...] } (그림 픽셀, 줄 끝 y = 앞의 합).
"""
import glob, json, os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAP, LOW = 16, 20


def bands(path):
    a = np.array(Image.open(path).convert('L'))
    ink = (a < 160).sum(1) > 0
    out, y, H = [], 0, len(ink)
    while y < H:
        if not ink[y]:
            y += 1
            continue
        s = y
        while True:
            while y < H and ink[y]:
                y += 1
            g = y
            while g < H and not ink[g]:
                g += 1
            if g < H and g - y < GAP:
                y = g
                continue
            break
        out.append([s, y])
        y = g if y < H else H
    return out


def cuts(path):
    b = bands(path)
    while b and b[0][1] - b[0][0] < LOW:   # 맨 위 얇은 선
        b = b[1:]
    if len(b) < 3:
        return None
    b = b[1:]                              # 문항 번호와 답
    top = max(0, b[0][0] - 8)
    ends, i = [], 1                        # '[풀이]' 줄은 다음 줄과 같이
    while i < len(b):
        if b[i][1] - b[i][0] < LOW and i + 1 < len(b):
            i += 1
            continue
        ends.append(min(b[i][1] + 8, (b[i + 1][0] if i + 1 < len(b) else b[i][1] + 8)))
        i += 1
    return [top] + ends


def main():
    res, odd = {}, []
    for p in sorted(glob.glob(os.path.join(ROOT, 'img/ma/s/*.png'))):
        k = os.path.basename(p)[:-4]
        c = cuts(p)
        if c:
            res[k] = [c[0]] + [c[j] - c[j - 1] for j in range(1, len(c))]
        hb = [x for x in bands(p) if x[1] - x[0] >= LOW][0]
        if not (35 <= hb[1] - hb[0] <= 70 and hb[0] < 20):
            odd.append((k, hb))
    with open(os.path.join(ROOT, 'js/ma/solcut.js'), 'w') as f:
        f.write('/* tools/ma_solcut.py 가 만든 해설 줄 자리 */\nwindow.MSCUT=' + json.dumps(res, separators=(',', ':')) + ';\n')
    print(len(res), 'solutions;', sum(len(v) - 1 for v in res.values()), 'lines; odd headers:', odd[:20], len(odd))


main()
