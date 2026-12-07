#!/usr/bin/env python3
"""IMPROVE N제 그림 → data/improve/fig/<번호>.svg  (문제지 PDF가 없어 문제 조건으로 다시 그림)

  python3 tools/improve_fig.py

선 굵기·글자 크기는 문제 글(36px)에 맞춤. 글자(점 이름, 식)는 SVG 안 HTML($…$)로 넣어
tools/improve_render.js가 KaTeX로 조판한다. 넓이 부분은 옅은 회색(회색 4단계 안).
"""
import math, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'data/improve/fig')
os.makedirs(OUT, exist_ok=True)
SW = 2.6          # 선 굵기 px
SHADE = '#d4d4d4'


def bisect(f, a, b, n=80):
    fa = f(a)
    for _ in range(n):
        m = (a + b) / 2; fm = f(m)
        if (fm > 0) == (fa > 0): a, fa = m, fm
        else: b = m
    return (a + b) / 2


def add(p, q, k=1): return (p[0] + k * q[0], p[1] + k * q[1])
def sub(p, q): return (p[0] - q[0], p[1] - q[1])
def dist(p, q): return math.hypot(p[0] - q[0], p[1] - q[1])
def lerp(p, q, t): return (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)
def unit(v): d = math.hypot(*v); return (v[0] / d, v[1] / d)
def pol(r, deg): return (r * math.cos(math.radians(deg)), r * math.sin(math.radians(deg)))


def circum(a, b, c):
    ax, ay = a; bx, by = b; cx, cy = c
    d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d
    uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d
    return (ux, uy), dist((ux, uy), a)


def foot(p, a, b):
    d = sub(b, a); t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2)
    return lerp(a, b, t)


def second(p, u, o, r):
    """p가 원(o, r) 위에 있을 때 p에서 방향 u로 그은 직선이 원과 다시 만나는 점"""
    s = -2 * (u[0] * (p[0] - o[0]) + u[1] * (p[1] - o[1]))
    return add(p, u, s)


class Fig:
    def __init__(s, x0, x1, y0, y1, sx, sy=None, pad=34):
        s.x0, s.y1, s.sx, s.sy, s.pad = x0, y1, sx, sy or sx, pad
        s.W = round((x1 - x0) * s.sx + 2 * pad); s.H = round((y1 - y0) * s.sy + 2 * pad)
        s.bg, s.fg, s.tx = [], [], []

    @classmethod
    def fit(cls, pts, circles=(), W=600, pad=40, extra=0.0):
        xs = [p[0] for p in pts] + [c[0] - r for c, r in circles] + [c[0] + r for c, r in circles]
        ys = [p[1] for p in pts] + [c[1] - r for c, r in circles] + [c[1] + r for c, r in circles]
        x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
        e = extra * max(x1 - x0, y1 - y0)
        return cls(x0 - e, x1 + e, y0 - e, y1 + e, (W - 2 * pad) / (x1 - x0 + 2 * e), pad=pad)

    def m(s, p): return (s.pad + (p[0] - s.x0) * s.sx, s.pad + (s.y1 - p[1]) * s.sy)

    def path(s, pts, close=False, fill=None, dash=False, w=SW, back=False):
        d = 'M' + ' L'.join('%.1f %.1f' % s.m(p) for p in pts) + (' Z' if close else '')
        st = 'fill="%s" stroke="none"' % fill if fill else 'fill="none" stroke="#000" stroke-width="%.1f" stroke-linejoin="round" stroke-linecap="round"%s' % (w, ' stroke-dasharray="7 6"' if dash else '')
        (s.bg if back or fill else s.fg).append('<path d="%s" %s/>' % (d, st))

    def seg(s, a, b, **k): s.path([a, b], **k)
    def poly(s, pts, **k): s.path(pts, close=True, **k)

    def circle(s, c, r, dash=False):
        X, Y = s.m(c)
        s.fg.append('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="none" stroke="#000" stroke-width="%.1f"%s/>' % (X, Y, r * s.sx, SW, ' stroke-dasharray="7 6"' if dash else ''))

    def dot(s, p, r=4.2):
        X, Y = s.m(p); s.fg.append('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#000"/>' % (X, Y, r))

    def curve(s, f, a, b, n=240, ylim=None, **k):
        pts = []
        for i in range(n + 1):
            x = a + (b - a) * i / n; y = f(x)
            if ylim and not (ylim[0] <= y <= ylim[1]):
                if len(pts) > 1: s.path(pts, **k)
                pts = []; continue
            pts.append((x, y))
        if len(pts) > 1: s.path(pts, **k)

    def lab(s, p, tex, dx=0, dy=0, a='c'):
        """p에서 (dx, dy) 화면 px만큼 옮긴 곳에 수식 글자. a: l 왼쪽 맞춤, c 가운데, r 오른쪽"""
        X, Y = s.m(p); X += dx; Y += dy
        w, h = 400, 56
        x = X - {'l': 0, 'c': w / 2, 'r': w}[a]
        al = {'l': 'left', 'c': 'center', 'r': 'right'}[a]
        s.tx.append('<foreignObject x="%.1f" y="%.1f" width="%d" height="%d"><div xmlns="http://www.w3.org/1999/xhtml" class="fl" style="text-align:%s">$%s$</div></foreignObject>' % (x, Y - h / 2, w, h, al, tex))

    def pt(s, p, name, ang, r=26, dot=False):
        """점 이름을 각도 ang(도, 화면 기준 반시계) 방향으로 r px 떨어뜨려"""
        if dot: s.dot(p)
        tex = '\\mathrm{%s}_{%s}' % tuple(name.split('_')) if '_' in name else '\\mathrm{%s}' % name
        s.lab(p, tex, r * math.cos(math.radians(ang)), -r * math.sin(math.radians(ang)))

    def axes(s, xa, xb, ya, yb, o=True):
        s.arrow((xa, 0), (xb, 0)); s.arrow((0, ya), (0, yb))
        s.lab((xb, 0), 'x', 6, 22, 'l'); s.lab((0, yb), 'y', 18, 6, 'l')
        if o: s.lab((0, 0), '\\mathrm{O}', -20, 22)

    def arrow(s, a, b):
        s.seg(a, b, w=2)
        X1, Y1 = s.m(a); X2, Y2 = s.m(b)
        u = unit((X2 - X1, Y2 - Y1)); n = (-u[1], u[0]); L, Wd = 13, 5.5
        P = [(X2, Y2), (X2 - L * u[0] + Wd * n[0], Y2 - L * u[1] + Wd * n[1]), (X2 - L * u[0] - Wd * n[0], Y2 - L * u[1] - Wd * n[1])]
        s.fg.append('<path d="M%.1f %.1f L%.1f %.1f L%.1f %.1f Z" fill="#000"/>' % tuple(c for q in P for c in q))

    def tick(s, x, tex, below=True):
        X, Y = s.m((x, 0)); s.fg.append('<path d="M%.1f %.1f V%.1f" stroke="#000" stroke-width="2"/>' % (X, Y - 5, Y + 5))
        s.lab((x, 0), tex, 0, 24 if below else -24)

    def right_angle(s, p, a, b, k=14):
        """p에서 a, b 쪽으로 직각 표시 (화면 px)"""
        X, Y = s.m(p); A, B = s.m(a), s.m(b)
        u = unit((A[0] - X, A[1] - Y)); v = unit((B[0] - X, B[1] - Y))
        q1 = (X + k * u[0], Y + k * u[1]); q3 = (X + k * v[0], Y + k * v[1]); q2 = (q1[0] + k * v[0], q1[1] + k * v[1])
        s.fg.append('<path d="M%.1f %.1f L%.1f %.1f L%.1f %.1f" fill="none" stroke="#000" stroke-width="1.8"/>' % (*q1, *q2, *q3))

    def svg(s):
        return ('<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d">' % (s.W, s.H, s.W, s.H)
                + ''.join(s.bg) + ''.join(s.fg) + ''.join(s.tx) + '</svg>\n')


def away(p, c):
    """중심 c에서 p 쪽 화면 각도(도) — 점 이름을 바깥으로"""
    return math.degrees(math.atan2(p[1] - c[1], p[0] - c[0]))


def name_out(F, pts, c=None):
    if c is None: c = (sum(p[0] for p in pts.values()) / len(pts), sum(p[1] for p in pts.values()) / len(pts))
    for n, p in pts.items(): F.pt(p, n, away(p, c))


FIGS = {}
def fig(fn): FIGS[fn.__name__[1:].replace('_', '-')] = fn; return fn


@fig
def _A3_11():
    k = 0.5; c = -math.sqrt(1 - k * k); T = 2 * math.pi
    F = Fig(-0.45, T + 2.45, -1.4, 1.45, 84, 120)
    F.axes(-0.3, T + 0.55, -1.3, 1.4)
    F.curve(math.sin, 0, T)
    F.seg((-0.2, k), (T + 0.3, k)); F.seg((-0.2, c), (T + 0.3, c))
    F.lab((T + 0.3, k), 'y=k', 10, 0, 'l'); F.lab((T + 0.3, c), 'y=-\\sqrt{1-k^2}', 10, 0, 'l')
    F.lab((math.pi / 2, 1), 'y=\\sin x', 0, -24)
    F.tick(T, '2\\pi', below=False)
    A, B, C, D = (math.pi / 6, k), (5 * math.pi / 6, k), (4 * math.pi / 3, c), (5 * math.pi / 3, c)
    for p, n, a in ((A, 'A', 140), (B, 'B', 40), (C, 'C', 215), (D, 'D', 325)): F.pt(p, n, a, dot=True)
    return F


@fig
def _A4_02():
    B, A, C, O1, O2 = (0, 0), (0, 8), (6, 0), (3, 4), (-5, 4); r2 = math.sqrt(41)
    F = Fig.fit([], [(O1, 5), (O2, r2)], W=640)
    F.poly([A, B, C]); F.circle(O1, 5); F.circle(O2, r2); F.right_angle(B, A, C)
    F.pt(A, 'A', 75); F.pt(B, 'B', 250); F.pt(C, 'C', 20)
    F.pt(O1, 'O_1', 20, dot=True); F.pt(O2, 'O_2', 160, dot=True)
    F.lab(add(O1, pol(5, 55)), 'C_1', 22, -16); F.lab(add(O2, pol(r2, 215)), 'C_2', -24, 18)
    return F


@fig
def _A4_03():
    B, C = (0, 0), (5, 0); A = pol(3, 120)
    O, R = circum(A, B, C)
    n = unit((-(C[1] - A[1]), C[0] - A[0]))
    D1, D2 = add(O, n, R), add(O, n, -R)
    D = D1 if dist(D1, B) > dist(D2, B) else D2
    F = Fig.fit([], [(O, R)], W=520)
    F.circle(O, R); F.poly([A, B, C, D])
    name_out(F, {'A': A, 'B': B, 'C': C, 'D': D}, O)
    return F


@fig
def _A4_05():
    B, C = (0, 0), (5, 0); A = (6 * 0.75, 6 * math.sqrt(7) / 4); D = lerp(A, B, 4 / 9)
    F = Fig.fit([A, B, C], W=560, extra=0.06)
    F.poly([A, B, C]); F.seg(C, D)
    F.pt(A, 'A', 80); F.pt(B, 'B', 210); F.pt(C, 'C', 330); F.pt(D, 'D', 125)
    return F


@fig
def _A4_06():
    u1, u2 = pol(1, -30), pol(1, 30)
    P = (0, 0); B, A, C, D = add(P, u1, 9), add(P, u1, 14), add(P, u2, 6), add(P, u2, 21)
    O, R = circum(A, B, C)
    F = Fig.fit([P], [(O, R)], W=620, extra=0.03)
    F.circle(O, R); F.seg(P, A); F.seg(P, D); F.seg(B, C); F.seg(A, D)
    F.pt(P, 'P', 180); F.pt(B, 'B', 250); F.pt(A, 'A', 300); F.pt(C, 'C', 110); F.pt(D, 'D', 60)
    return F


@fig
def _A4_07():
    B, C, D = (0, 0), (11, 0), (3, 0); O = (5.5, 5 * math.sqrt(3) / 2); A = (9, 6 * math.sqrt(3)); R = 7
    F = Fig.fit([], [(O, R)], W=520)
    F.circle(O, R); F.poly([A, B, C]); F.seg(A, D)
    F.pt(A, 'A', 70); F.pt(B, 'B', 200); F.pt(C, 'C', 340); F.pt(D, 'D', 270); F.pt(O, 'O', 180, dot=True)
    return F


@fig
def _A4_09():
    k = math.sqrt(2 / 5); BD = 8 * k
    B, D = (0, 0), (BD, 0)
    ax = (9 - 25 + BD * BD) / (2 * BD); A = (ax, math.sqrt(9 - ax * ax))
    O, R = circum(A, B, D)
    C = (BD / 2, O[1] - math.sqrt(R * R - (BD / 2 - O[0]) ** 2))
    E = lerp(A, C, 3 / 5)
    F = Fig.fit([], [(O, R)], W=500)
    F.circle(O, R); F.poly([A, B, C, D]); F.seg(A, C); F.seg(B, D)
    name_out(F, {'A': A, 'B': B, 'C': C, 'D': D}, O); F.pt(E, 'E', 20, r=24)
    return F


@fig
def _A4_10():
    B, C = (-5.5, 0), (5.5, 0); A = (0, math.sqrt((77 / 6) ** 2 - 5.5 ** 2))
    d = 30.25 / A[1]; O = (0, -d); R = math.hypot(5.5, d)
    def Q_of(phi):
        u = (math.sin(phi), -math.cos(phi))
        w = sub(A, O); bq = u[0] * w[0] + u[1] * w[1]; cq = w[0] ** 2 + w[1] ** 2 - R * R
        s1 = -bq - math.sqrt(bq * bq - cq); s2 = -bq + math.sqrt(bq * bq - cq)
        return add(A, u, s1), add(A, u, s2)
    def ang(p, a, q):
        v1, v2 = sub(a, p), sub(q, p)
        return math.acos((v1[0] * v2[0] + v1[1] * v2[1]) / (math.hypot(*v1) * math.hypot(*v2)))
    def g(phi):
        Q = Q_of(phi)[0]; return math.sin(ang(B, A, Q)) / math.sin(ang(C, A, Q)) - 6 / 7
    phi = bisect(g, -0.2, 0.0) if g(-0.2) * g(0.0) < 0 else bisect(g, 0.0, 0.2)
    Q, P = Q_of(phi)
    F = Fig.fit([A], [(O, R)], W=460, extra=0.04)
    F.circle(O, R); F.seg(A, B); F.seg(A, C); F.seg(B, C); F.seg(A, P); F.seg(B, Q); F.seg(C, Q)
    F.pt(A, 'A', 90); F.pt(B, 'B', 180); F.pt(C, 'C', 0); F.pt(Q, 'Q', 35 if phi < 0 else 145, r=24); F.pt(P, 'P', 270); F.pt(O, 'O', 200, dot=True)
    return F


@fig
def _A4_11():
    B, C, A = (0, 0), (3, 0), (0, 4)
    ac = unit(sub(C, A))
    def parts(r):
        E = add(A, ac, r)
        t = math.acos(r / 5)
        cands = [add(A, (ac[0] * math.cos(s * t) - ac[1] * math.sin(s * t), ac[0] * math.sin(s * t) + ac[1] * math.cos(s * t)), r) for s in (1, -1)]
        side = lambda p: (C[0] - A[0]) * (p[1] - A[1]) - (C[1] - A[1]) * (p[0] - A[0])
        G = [p for p in cands if side(p) * side(B) > 0][0]
        O, R = circum(C, E, G)
        H = second(G, unit(sub(G, A)), O, R)
        return E, G, O, R, H
    r = bisect(lambda r: parts(r)[4][1], 0.5, 3.9)
    E, G, O, R, H = parts(r)
    F = Fig.fit([A, B, C, H], [(A, r), (O, R)], W=520)
    F.poly([A, B, C]); F.circle(A, r); F.circle(O, R); F.seg(A, H); F.seg(C, G); F.seg(E, G); F.seg(B, H, dash=True)
    F.right_angle(B, A, C)
    F.pt(A, 'A', 120); F.pt(B, 'B', 225); F.pt(C, 'C', 315); F.pt(E, 'E', 40, r=24); F.pt(G, 'G', 200, r=24); F.pt(H, 'H', 270)
    F.lab(add(A, pol(r, 160)), '\\omega', -20, -10)
    return F


@fig
def _A4_12():
    A, B = (0, 0), (7, 0)
    def Qf(th):
        C = pol(9, math.degrees(th)); return C, lerp(B, C, 7 / 9)
    th = bisect(lambda t: dist(Qf(t)[1], A) - 7, 0.05, math.pi / 2 + 0.6)
    C, Q = Qf(th); P = pol(7, math.degrees(th))
    F = Fig.fit([C], [(A, 7)], W=600)
    F.circle(A, 7); F.poly([A, B, C]); F.seg(P, Q); F.seg(P, B, dash=True)
    F.pt(A, 'A', 225, dot=True); F.pt(B, 'B', 300); F.pt(C, 'C', 70); F.pt(P, 'P', 160, r=24); F.pt(Q, 'Q', 15, r=24)
    return F


@fig
def _A4_13():
    A, B, D = (0, 0), (10, 0), (6, 0); C = (8, 8 * math.sqrt(3)); E = pol(6, 60)
    F = Fig.fit([C, B], [(A, 6)], W=480)
    F.circle(A, 6); F.poly([A, B, C]); F.seg(D, E); F.seg(B, E); F.seg(C, D)
    F.pt(A, 'A', 225, dot=True); F.pt(B, 'B', 330); F.pt(C, 'C', 80); F.pt(D, 'D', 270); F.pt(E, 'E', 160, r=24)
    F.lab(add(A, pol(6, 200)), '\\mathrm{O}', -22, 0)
    return F


@fig
def _A4_14():
    B, C, A = (0, 0), (8, 0), (1, math.sqrt(15))
    D = lerp(B, C, 1 / 3); E = lerp(A, D, 0.5); Fp = lerp(A, C, 0.25)
    O, R = circum(B, C, Fp)
    F = Fig.fit([A], [(O, R)], W=520, extra=0.03)
    F.circle(O, R); F.poly([A, B, C]); F.seg(A, D); F.seg(B, Fp)
    F.pt(A, 'A', 100); F.pt(B, 'B', 210); F.pt(C, 'C', 330); F.pt(D, 'D', 270); F.pt(E, 'E', 175, r=24); F.pt(Fp, 'F', 45, r=24)
    return F


@fig
def _A4_15():
    A, P, O1, O2 = (0, 3), (0, -3), (-4, 0), (4, 0)
    def BC(phi):
        u = pol(1, phi); return second(P, (-u[0], -u[1]), O1, 5), second(P, u, O2, 5)
    phi = bisect(lambda f: dist(*BC(f)) - 12, 10, 60)
    Bp, Cp = BC(phi)
    F = Fig.fit([], [(O1, 5), (O2, 5)], W=600)
    F.circle(O1, 5); F.circle(O2, 5); F.seg(add(Bp, unit(sub(Bp, Cp)), 0.9), add(Cp, unit(sub(Cp, Bp)), 0.9)); F.poly([A, Bp, Cp]); F.seg(A, P, dash=True)
    F.pt(A, 'A', 90); F.pt(P, 'P', 285, r=24); F.pt(Bp, 'B', 200); F.pt(Cp, 'C', 300)
    F.lab(add(Cp, unit(sub(Cp, Bp)), 0.9), 'l', 14, -14, 'l')
    F.lab(add(O1, pol(5, 220)), 'C_1', -20, 14); F.lab(add(O2, pol(5, -40)), 'C_2', 20, 14)
    return F


@fig
def _A4_16():
    C, B = (0, 0), (4, 0); D = (1, 2 * math.sqrt(2))
    O, R = circum(B, C, D)
    # 원 위에서 B와 거리 3인 점 중 D 쪽(위)
    cand = []
    for i in range(3600):
        p = add(O, pol(R, i / 10))
        cand.append((abs(dist(p, B) - 3) + (0 if p[1] > 0.5 else 9), p))
    A = min(cand)[1]
    E = lerp(A, C, 1 / 3)
    P1, P2, Q1, Q2 = foot(E, A, B), foot(E, A, D), foot(E, B, C), foot(E, C, D)
    F = Fig.fit([A, B, C, D], [(lerp(A, E, .5), dist(A, E) / 2), (lerp(C, E, .5), dist(C, E) / 2)], W=640, extra=0.06)
    F.poly([A, B, C, D]); F.seg(A, C)
    F.circle(lerp(A, E, .5), dist(A, E) / 2); F.circle(lerp(C, E, .5), dist(C, E) / 2)
    F.seg(P1, P2); F.seg(Q1, Q2)
    cen = ((A[0] + C[0]) / 2, (A[1] + C[1]) / 2)
    name_out(F, {'A': A, 'B': B, 'C': C, 'D': D}, cen)
    F.pt(E, 'E', 60, r=24, dot=True)
    for p, n in ((P1, 'P_1'), (P2, 'P_2'), (Q1, 'Q_1'), (Q2, 'Q_2')): F.dot(p, 3.4); F.lab(p, '\\mathrm{%s}_%s' % (n[0], n[2]), *[32 * c for c in (math.cos(math.radians(away(p, cen))), -math.sin(math.radians(away(p, cen))))])
    return F


@fig
def _B5_05():
    def f(x): return 1 - abs(x + 1) if x < 0 else (-x * x + 3 * x if x <= 3 else 1 - abs(x - 4))
    F = Fig(-3.0, 6.6, -1.0, 2.9, 66, 84)
    F.axes(-2.8, 6.4, -0.9, 2.8)
    F.curve(f, -2.6, 5.7, n=600)
    for x, t in ((-2, '-2'), (3, '3'), (5, '5')): F.tick(x, t)
    F.lab((1.5, 2.25), 'y=f(x)', 70, -24, 'l')
    return F


@fig
def _B6_03():
    f = lambda x: x ** 3 - 9 * x * x + 2 * x; m = -16
    F = Fig(-1.0, 10.9, -122, 22, 66, 2.9)
    xs = [i / 100 for i in range(0, 601)]
    F.poly([(x, f(x)) for x in xs] + [(6, m * 6), (0, 0)], fill=SHADE)
    F.axes(-0.9, 7.2, -118, 20)
    F.curve(f, -0.45, 7.0, ylim=(-118, 20)); F.seg((-0.45, m * -0.45), (7.3, m * 7.3))
    F.lab((7.0, f(7.0)), 'y=x^3-9x^2+2x', 10, 0, 'l'); F.lab((7.3, -116.8), 'y=mx', 12, 0, 'l')
    return F


@fig
def _B6_05():
    f = lambda x: x ** 3 - 3 * x * x - 24 * x + 16
    xq = (-1 + math.sqrt(17)) / 2; P = (4, f(4)); Q = (xq, -16 * xq)
    F = Fig(-0.9, 7.0, -76, 28, 88, 5.4)
    F.poly([(x / 100, f(x / 100)) for x in range(0, int(xq * 100) + 1)] + [Q, (0, 0)], fill=SHADE)
    F.poly([(xq + (4 - xq) * i / 200, f(xq + (4 - xq) * i / 200)) for i in range(201)] + [Q], fill=SHADE)
    F.axes(-0.8, 5.4, -74, 26)
    F.curve(f, -0.75, 5.15, ylim=(-74, 26)); F.seg((0, 0), P); F.seg((4, 0), P, dash=True)
    F.tick(4, '4', below=False)
    F.pt(P, 'P', 300, dot=True); F.pt(Q, 'Q', 40, dot=True)
    F.lab((0.42, -1.5), 'A'); F.lab((3.15, -52), 'B')
    F.lab((5.15, f(5.15)), 'y=f(x)', 10, 0, 'l')
    return F


@fig
def _B6_07():
    f = lambda x: x * (x - 3) ** 2; t = 2; a, b = 3 - math.sqrt(2), 3 + math.sqrt(2)
    F = Fig(-0.8, 7.9, -2.6, 17.5, 80, 24)
    F.poly([(a * i / 200, f(a * i / 200)) for i in range(201)] + [(0, 0)], fill=SHADE)
    F.poly([(a + (b - a) * i / 200, f(a + (b - a) * i / 200)) for i in range(201)], fill=SHADE)
    F.axes(-0.7, 6.8, -2.4, 17.2)
    F.curve(f, -0.12, 5.75, ylim=(-2.4, 16.8)); F.seg((-0.4, -0.8), (6.4, 12.8))
    F.seg((a, 0), (a, f(a)), dash=True); F.seg((b, 0), (b, f(b)), dash=True)
    F.lab((a, 0), '\\alpha', 0, 24); F.lab((b, 0), '\\beta', 0, 24)
    F.lab((0.7, 2.6), 'P'); F.lab((3.0, 3.3), 'Q')
    F.lab((5.75, f(5.75)), 'y=x(x-3)^2', -10, -4, 'r'); F.lab((6.4, 12.8), 'y=tx', 12, 6, 'l')
    return F


@fig
def _B6_12():
    f = lambda x: (x - 1) ** 3 + 1
    g = lambda y: 1 + math.copysign(abs(y - 1) ** (1 / 3), y - 1)
    F = Fig(-1.8, 15.6, -1.8, 13.4, 39)
    reg = [(2 + i / 100, f(2 + i / 100)) for i in range(101)] + [(9, 3)] + [(f(3 - i / 100), 3 - i / 100) for i in range(101)]
    F.poly(reg, fill=SHADE)
    F.axes(-1.6, 12.9, -1.6, 12.9)
    F.curve(f, -0.35, 3.25, ylim=(-1.6, 12.6)); F.curve(lambda y: y, -1.5, 12.4)
    F.path([(f(y), y) for y in [-0.35 + (3.25 + 0.35) * i / 240 for i in range(241)] if -1.6 <= f(y) <= 12.6])
    F.seg((1.2, 10.8), (10.8, 1.2))
    F.lab((3.25, f(3.25)), 'y=f(x)', 6, 6, 'l'); F.lab((12.4, 3.25), 'y=g(x)', 0, -26, 'r')
    F.lab((12.4, 12.4), 'y=x', 6, 0, 'l'); F.lab((10.8, 1.2), 'x+y=12', 6, 16, 'l')
    return F


if __name__ == '__main__':
    for name, fn in FIGS.items():
        open(os.path.join(OUT, name + '.svg'), 'w', encoding='utf-8').write(fn().svg())
    print(len(FIGS), 'figures')
