/* 햄토리: 보조 친구 3D (Mixamo 리그 → 뼈를 직접 움직여 감정 표현) */
import * as THREE from 'three';
import { FBXLoader } from '../vendor/jsm/loaders/FBXLoader.js';

const cv = document.getElementById('ham');
const R = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.outputColorSpace = THREE.SRGBColorSpace;
const S = new THREE.Scene();
S.add(new THREE.HemisphereLight('#ffffff', '#6a6a88', 2.4));
const sun = new THREE.DirectionalLight('#fff4e0', 1.6); sun.position.set(6, 14, 18); S.add(sun);
const cam = new THREE.PerspectiveCamera(30, 1, 1, 300); cam.position.set(0, 7.6, 44); cam.lookAt(0, 6.6, 0);
const root = new THREE.Group(); S.add(root);
const shadow = new THREE.Mesh(new THREE.CircleGeometry(5, 32), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .22 })); shadow.rotation.x = -Math.PI / 2; shadow.position.y = .05; S.add(shadow);

let skin = null, B = {}, rest = {}, ready = false, mood = 'idle', moodUntil = 0, talkUntil = 0, cur = {}, t = 0;
root.rotation.order = 'YXZ';
const NAMES = { hip: 'mixamorigHips', sp: 'mixamorigSpine', sp2: 'mixamorigSpine2', nk: 'mixamorigNeck', hd: 'mixamorigHead',
  L: 'mixamorigLeftArm', LF: 'mixamorigLeftForeArm', LH: 'mixamorigLeftHand', R: 'mixamorigRightArm', RF: 'mixamorigRightForeArm', RH: 'mixamorigRightHand',
  LU: 'mixamorigLeftUpLeg', LL: 'mixamorigLeftLeg', LT: 'mixamorigLeftFoot', RU: 'mixamorigRightUpLeg', RL: 'mixamorigRightLeg', RT: 'mixamorigRightFoot' };

(async () => {
  const mgr = new THREE.LoadingManager(); mgr.setURLModifier(u => /\.(png|jpe?g|tga)$/i.test(u) ? 'data:image/gif;base64,R0lGODlhAQABAAAAACw=' : u);
  const o = await new FBXLoader(mgr).loadAsync('models/ham/Ham.fbx?v=1');
  const tex = new THREE.TextureLoader().load('models/ham/ham.jpg?v=1'); tex.colorSpace = THREE.SRGBColorSpace;
  o.traverse(n => { if (n.isBone) B[n.name] = n; if (n.isMesh) { n.frustumCulled = false;
    const ms = [].concat(n.material).map(m => m.name.includes('Eye') ? Object.assign(new THREE.MeshPhongMaterial({ color: '#08080c', specular: '#8a8a8a', shininess: 80 }), { userData: { eye: 1 } }) : m.name.includes('Hige') ? new THREE.MeshBasicMaterial({ color: '#3a3a40' }) : new THREE.MeshToonMaterial({ map: tex }));
    n.material = ms.length === 1 ? ms[0] : ms; if (n.isSkinnedMesh) skin = n; } });
  root.add(o); o.updateMatrixWorld(true);
  /* 눈: 원본(Unity)처럼 반짝이는 검은 눈 + 하이라이트 */
  if (skin) { const g = skin.geometry, pos = g.attributes.position, idx = g.index, eyeMat = [].concat(skin.material).findIndex(m => m.userData.eye);
    const grp = g.groups.find(x => x.materialIndex === eyeMat); const head = B.mixamorigHead;
    if (grp && head) { const v = new THREE.Vector3(), boxes = [new THREE.Box3(), new THREE.Box3()];
      for (let i = grp.start; i < grp.start + grp.count; i++) { const k = idx ? idx.getX(i) : i; skin.getVertexPosition(k, v); skin.localToWorld(v); boxes[v.x < 0 ? 0 : 1].expandByPoint(v); }
      for (const bx of boxes) { if (bx.isEmpty()) continue; const sz = bx.getSize(new THREE.Vector3()), c = bx.getCenter(new THREE.Vector3());
        for (const [dx, dy, r] of [[.18, .2, .2], [-.16, -.18, .09]]) { const hl = new THREE.Mesh(new THREE.SphereGeometry(Math.max(sz.x, sz.y) * r, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
          const w = new THREE.Vector3(c.x + sz.x * dx * (c.x < 0 ? -1 : 1) * -1, c.y + sz.y * dy, bx.max.z); head.worldToLocal(w); hl.position.copy(w); head.add(hl); } } } }
  const rq = o.getWorldQuaternion(new THREE.Quaternion()).invert();
  for (const [n, b] of Object.entries(B)) rest[n] = { l: b.quaternion.clone(), w: rq.clone().multiply(b.getWorldQuaternion(new THREE.Quaternion())) };
  ready = true; cv.classList.add('on');
})();

/* ─────────────────────────────────────────────
   움직임: 원래 네 발로 다니던 햄스터가 똑똑해져서 두 발로 서게 됨.
   → 앞으로 기운 채 휘청휘청, 앞발은 가슴 앞에 모으고, 발발발 종종걸음,
     놀라거나 급하면 자기도 모르게 네 발로 털썩. 세수·킁킁·두리번 같은 햄스터 버릇.
   각 값은 '쉬는 자세 기준 월드 축' 오일러 [x, y, z] (L = 화면 오른쪽 팔).
   ───────────────────────────────────────────── */
const ALIAS = { 기본: 'idle', 기쁨: 'joy', 놀람: 'surprise', 슬픔: 'sad', 설명: 'explain', 화남: 'angry', 졸림: 'sleepy', 고민: 'think' };
const MIR = { L: 'R', LF: 'RF', LH: 'RH', LU: 'RU', LL: 'RL', LT: 'RT' };
let act = null, nextIdle = 2, q4 = 0, stepPh = 0, moodAt = 0, nextGag = 0;
/* 병맛 개그: 일부러 뚝뚝 끊기는(초당 4~10컷) 손으로 만든 듯한 동작 — 기쁨·슬픔·놀람·화남 때 가끔 대신 나옴 */
const stp = (f = 6) => Math.floor(t * f) / f;
const VAR = { joy: ['joy', 'robot', 'spin', 'nodbroken'], sad: ['sad', 'faint', 'flat'], surprise: ['surprise', 'launch'], angry: ['angry', 'headspin'] };
const GAG = {
  robot: (P, R) => { const k = Math.floor(t * 4) % 4; Object.assign(P, [{ L: [0, -.3, 1.2], R: [0, .3, .8], hd: [0, .5, 0] }, { L: [0, -.3, -.2], R: [0, .3, -1.2], hd: [0, -.5, 0] }, { L: [0, -.3, 1.2], R: [0, .3, -1.2], hd: [-.3, 0, 0] }, { L: [0, -.6, -.8], R: [0, .6, .8], hd: [.2, 0, .4] }][k]); R.ry = .3 + (k % 2 ? .5 : -.3); },
  faint: (P, R, e) => { const k = Math.min(1, Math.floor(e * 6) / 6 / .5); Object.assign(P, { L: [0, -.2, 1.4], R: [0, .2, -1.4], hd: [-.2, 0, 0], LU: [-1.2, 0, 0], RU: [-1.2, 0, 0] }); R.rx = -1.45 * k; R.ry = .1; if (e > .5) R.x = Math.sin(t * 40) * .05; },   // 뻣뻣하게 뒤로 꽈당, 다리 하늘로
  flat: (P, R, e) => { Object.assign(P, { L: [0, -.2, 1.5], R: [0, .2, -1.5] }); if (e > .15) { R.sy = .35; R.sx = 1.5; } },                                                              // 납작 호떡
  headspin: (P) => { Object.assign(P, { L: [0, -1.15, -.75], R: [0, 1.15, .75], hd: [0, stp(5) * 3.2 % (Math.PI * 2), 0] }); },
  spin: (P, R) => { Object.assign(P, { L: [0, -.2, 1.3], R: [0, .2, -1.3], hd: [-.2, 0, 0] }); R.y = Math.abs(Math.sin(stp(8) * 4)) * 1.5; R.ry = stp(8) * 9; },                          // 뚝뚝 끊기며 빙글빙글
  launch: (P, R, e) => { Object.assign(P, { L: [0, -.1, 1.5], R: [0, .1, -1.5], hd: [-.4, 0, 0], LU: [.5, 0, 0], RU: [.5, 0, 0] }); if (e < .9) { R.y = Math.sin(Math.min(1, e / .9) * Math.PI) * 26; R.rz = stp(10) * 7; } else if (e < 1.15) { R.sy = .45; R.sx = 1.4; } },  // 화면 밖 발사 → 쿵
  nodbroken: (P) => { Object.assign(P, { L: [0, -1.15, -.75], R: [0, 1.15, .75], hd: [(Math.floor(t * 10) % 2) * .5 - .1, 0, 0] }); },
  doze: (P, R, e) => { Object.assign(P, { L: [0, -.4, -1.1], R: [0, .4, 1.1], hd: [.6, 0, .2] }); R.rz = Math.min(.55, Math.floor(e * 3) / 3 * .18); },                                 // 서서 졸다 옆으로 기울기
  stare: (P, R) => { Object.assign(P, { L: [0, -1.15, -.75], R: [0, 1.15, .75] }); R.ry = 0; },                                                                                          // 갑자기 정면 응시
};
const rnd = (a, b) => a + Math.random() * (b - a);
const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
const env = (u, a = .18, b = .2) => ease(u / a) * ease((1 - u) / b); // 동작 시작·끝 부드럽게
function startAct(name, dur) { act = { name, t0: t, dur }; }
const IDLE = [['sniff', 3, 1.3], ['wash', 3, 2.4], ['look', 2, 1.4], ['wobble', 3, 1.5], ['drop', 1.4, 2.4], ['scurry', 1.2, 2.8], ['stretch', 1, 1.7], ['scratch', 1.5, 1.8]];
function pickIdle() { let s = IDLE.reduce((a, x) => a + x[1], 0) * Math.random(); for (const [n, w, d] of IDLE) { if ((s -= w) <= 0) return startAct(n, d); } }

function pose(dt) {
  const P = {}, Rt = { x: 0, y: 0, z: 0, rx: 0, ry: .3, rz: 0 };
  const add = (k, x = 0, y = 0, z = 0, w = 1) => { const a = P[k] || (P[k] = [0, 0, 0]); a[0] += x * w; a[1] += y * w; a[2] += z * w; };
  const sym = (k, x, y, z, w = 1) => { add(k, x, y, z, w); add(MIR[k], x, -y, -z, w); }; // 좌우 대칭
  const m = performance.now() < moodUntil ? mood : 'idle', talking = performance.now() < talkUntil;
  let want4 = 0, stepAmt = .25, stepHz = 9, swayAmp = 1, armW = 1;
  /* 아직 서툰 두 발 서기: 휘청거림(여러 사인 합) */
  const sway = Math.sin(t * 1.6) * .06 + Math.sin(t * 2.7 + 1.3) * .035 + Math.sin(t * .63 + 2) * .04;
  const nod = Math.sin(t * 2.2) * .03;
  /* ── 기본 두 발 자세 ── */
  add('hip', .22); sym('LU', -.22 - .3, 0, .03); sym('LL', .55, 0, 0); sym('LT', -.25, 0, 0); Rt.y -= .3;          // 앞으로 기울고 무릎 살짝 굽힘
  add('nk', -.18); add('hd', -.06 + nod, Math.sin(t * .7) * .1, Math.sin(t * .9) * .05);                     // 기운 만큼 고개 들기
  sym('L', 0, -1.15, -.75); sym('LF', 0, -.7, .75); sym('LH', 0, 0, .4);                                         // 앞발은 가슴 앞에 오므림
  if (Math.sin(t * 2.3) > .7) { const tw = Math.sin(t * 38) * .07; sym('LF', 0, tw, tw); }                     // 앞발 꼼지락
  /* ── 감정 ── */
  if (talking || m === 'talk') { stepAmt = .55; stepHz = 11; Rt.y += Math.abs(Math.sin(t * 6)) * .45; add('hd', Math.sin(t * 9) * .09); add('L', 0, 0, Math.sin(t * 5.5) * .35); add('R', 0, 0, Math.sin(t * 5.5 + 2) * .3); }
  if (m === 'explain') { const k = .85; add('L', 0, 1.05 * k, 1.05 * k); add('LF', 0, .7 * k, -.75 * k); add('LH', 0, 0, -.4 * k); add('hd', 0, .45, -.12); Rt.ry += .25; add('L', 0, 0, Math.sin(t * 7) * .12); }
  if (m === 'joy') { const j = Math.abs(Math.sin(t * 7.5)); Rt.y += j * 2.6; stepAmt = 0; sym('LU', -.7 * j, 0, 0); sym('LL', 1.1 * j, 0, 0);
    add('L', 0, .5, 1.5 + Math.sin(t * 26) * .45); add('R', 0, -.5, -1.5 - Math.sin(t * 26 + 1) * .45); sym('LF', 0, .5, -.6); Rt.ry += Math.sin(t * 3.7) * .7; Rt.rz += Math.sin(t * 7.5) * .15; add('hd', -.2); }
  if (m === 'sad') { swayAmp = .3; stepAmt = 0; sym('LU', -1.15, 0, .1); sym('LL', 1.55, 0, 0); Rt.y -= 1.45; add('hip', .25); add('hd', .55, 0, .1); add('nk', .2);
    sym('L', 0, -.2, -.5); sym('LF', 0, -.5, 0); Rt.y += Math.sin(t * 1.4) * .05; }
  if (m === 'angry') { stepAmt = 1; stepHz = 13; Rt.x += Math.sin(t * 31) * .2; add('hd', .18, Math.sin(t * 15) * .15);
    add('L', 0, -.5 - Math.max(0, Math.sin(t * 13)) * .9, .15); add('R', 0, .5 + Math.max(0, Math.sin(t * 13 + Math.PI)) * .9, -.15); }
  if (m === 'sleepy') { swayAmp = 2.2; stepAmt = 0; const d = (t % 3.2) / 3.2; add('hd', .65 * ease(d / .85) - (d > .85 ? .65 * (d - .85) / .15 : 0), 0, .25); sym('L', 0, .2, -.35); Rt.y -= .2; }
  if (m === 'think') { add('R', 0, -.45, -1.0); add('RF', 0, .7, -1.25); add('hd', .12, -.3, .28); stepAmt = .15; stepHz = 3; }
  if (m === 'surprise') want4 = 1;
  /* ── 행동(버릇) ── */
  if (!act && t > nextIdle && (m === 'idle' || m === 'explain' && Math.random() < .3)) { pickIdle(); nextIdle = t + rnd(2.8, 5.5); }
  if (act) { const u = (t - act.t0) / act.dur, e = env(u); if (u >= 1) act = null; else switch (act.name) {
    case 'sniff': add('hd', (-.3 + Math.sin(t * 42) * .05) * e); add('nk', .25 * e); Rt.z += .4 * e; break;
    case 'wash': sym('L', 0, -.35 * e, .95 * e); sym('LF', 0, -.6 * e, .9 * e + Math.sin(t * 17) * .25 * e); add('hd', (.28 + Math.sin(t * 8.5) * .07) * e, Math.sin(t * 4) * .15 * e); stepAmt *= 1 - e; swayAmp *= 1 - .7 * e; break;
    case 'look': add('hd', -.1 * e, Math.sin((u) * Math.PI * 3) * .75 * e); add('nk', 0, Math.sin(u * Math.PI * 3) * .2 * e); break;
    case 'wobble': { const w = Math.sin(u * Math.PI * 4) * (1 - u); Rt.rz += w * .32 * e; Rt.x += w * .5 * e; add('L', 0, .9 * e, 1.1 * e + Math.sin(t * 22) * .5 * e); add('R', 0, -.9 * e, -1.1 * e - Math.sin(t * 22 + 1) * .5 * e); stepAmt = .9 * e + stepAmt * (1 - e); stepHz = 15; add('hd', -.15 * e); break; }
    case 'drop': want4 = u < .62 ? 1 : 0; if (u > .7) Rt.x += Math.sin(t * 28) * .12 * (1 - u) * 3; break;       // 아차, 네 발로 털썩 → 다시 일어남
    case 'scurry': want4 = u < .8 ? 1 : 0; { const dir = u < .4 ? 1 : -1, s = Math.sin(Math.min(u / .8, 1) * Math.PI * 2); Rt.x += s * 3.2 * e; Rt.ry += dir * 1.25 * ease(Math.min(u, .8) / .1) * (u < .8 ? 1 : 0); act.run = u < .8; } break;
    case 'stretch': sym('L', 0, .4 * e, 1.9 * e); sym('LF', 0, 0, -.2 * e); Rt.y += .35 * e; add('hd', -.35 * e); add('hip', -.15 * e); stepAmt *= 1 - e; break;
    case 'scratch': add('L', 0, .2 * e, 1.3 * e); add('LF', 0, .6 * e, 1.1 * e + Math.sin(t * 30) * .3 * e); add('hd', 0, .3 * e, -.35 * e); Rt.rz += -.1 * e; break;
  } }
  /* ── 네 발 자세 블렌드 (몸은 원래 네 발이 편함) ── */
  q4 += (want4 - q4) * (1 - Math.exp(-dt * (want4 ? 14 : 5)));
  const f = ease(q4); if (f > .001) { const g = 1 - f;
    for (const k of Object.keys(P)) P[k] = P[k].map(v => v * g);
    Rt.y *= g; Rt.y += -1.75 * f; Rt.z += .9 * f;
    add('hip', 1.3 * f); sym('LU', -1.3 * f - .75 * f, 0, .05 * f); sym('LL', 1.35 * f, 0, 0); sym('LT', -.35 * f, 0, 0);
    add('nk', -.85 * f); add('hd', -.35 * f);
    sym('L', 0, -1.45 * f, -.25 * f); sym('LF', 0, -.15 * f, 0); sym('LH', -.6 * f, 0, 0);
    if (m === 'surprise') { Rt.x += Math.sin(t * 55) * .06 * f; add('hd', -.2 * f); swayAmp = .1; }                  // 얼음! 바들바들
    if (act && act.run) { const r = Math.sin(t * 24); sym('LU', -.45 * r * f, 0, 0); sym('L', 0, 0, 0); add('L', 0, -.35 * r * f); add('R', 0, -.35 * r * f); Rt.y += Math.abs(r) * .3 * f; stepAmt = 0; }
    else stepAmt *= .3; swayAmp *= .25; }
  /* ── 발발발 종종걸음 ── */
  stepPh += dt * stepHz; const sL = Math.max(0, Math.sin(stepPh * 2)), sR = Math.max(0, Math.sin(stepPh * 2 + Math.PI));
  add('LU', -.35 * sL * stepAmt); add('LL', .55 * sL * stepAmt); add('RU', -.35 * sR * stepAmt); add('RL', .55 * sR * stepAmt); Rt.y += (sL + sR) * .07 * stepAmt;
  Rt.rz += sway * swayAmp; Rt.x += sway * 1.2 * swayAmp; add('L', 0, 0, -sway * 2 * swayAmp * armW); add('R', 0, 0, -sway * 2 * swayAmp * armW);        // 균형 잡으려 팔 휘적
  if (GAG[m]) { const G = {}, GR = { x: 0, y: 0, z: 0, rx: 0, ry: .3, rz: 0, sx: 1, sy: 1 }; GAG[m](G, GR, (performance.now() - moodAt) / 1000); return { P: G, Rt: GR, snap: true }; }
  if (m === 'idle' && !act && performance.now() > nextGag) { const now = performance.now(); if (nextGag) { mood = Math.random() < .5 ? 'doze' : 'stare'; moodAt = now; moodUntil = now + (mood === 'doze' ? 2600 : 1500); } nextGag = now + 14000 + Math.random() * 12000; }
  return { P, Rt };
}

const qW = new THREE.Quaternion(), qT = new THREE.Quaternion(), eu = new THREE.Euler();
function apply(P) {
  for (const [n, r] of Object.entries(rest)) B[n].quaternion.copy(r.l);
  for (const [k, e] of Object.entries(P)) { const n = NAMES[k], b = B[n], r = rest[n]; if (!b) continue; eu.set(e[0], e[1], e[2], 'YXZ'); qW.setFromEuler(eu); qT.copy(r.w).invert().multiply(qW).multiply(r.w); b.quaternion.copy(r.l).multiply(qT); }
}
const RC = { x: 0, y: 0, z: 0, rx: 0, ry: .3, rz: 0 };
export function step(dt, draw = true) {
  t += dt; const { P, Rt, snap } = pose(dt); const k = snap ? 1 : 1 - Math.exp(-dt * 14);
  for (const key of Object.keys(NAMES)) { const tg = P[key] || [0, 0, 0]; const c = cur[key] || (cur[key] = [0, 0, 0]); for (let i = 0; i < 3; i++) c[i] += (tg[i] - c[i]) * k; }
  apply(cur); const kr = snap ? 1 : 1 - Math.exp(-dt * 10); for (const a in RC) RC[a] += (Rt[a] - RC[a]) * (a === 'y' ? Math.min(1, kr * 2.2) : kr); root.scale.set(Rt.sx || 1, Rt.sy || 1, Rt.sx || 1);
  root.position.set(RC.x, Math.max(-2.2, RC.y), RC.z); if (snap) q4 = 0; root.rotation.set(RC.rx, RC.ry, RC.rz); shadow.position.x = RC.x; shadow.scale.setScalar(Math.max(.5, 1 - Math.max(0, RC.y) * .1));
  if (draw) R.render(S, cam);
}
let last = performance.now(); export const ctl = { manual: false };
function loop(now) { requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; if (!ready || cv.hidden || ctl.manual) return; step(dt); }
requestAnimationFrame(loop);
export const isReady = () => ready;

export function size() { const r = cv.getBoundingClientRect(); if (!r.width) return; R.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); }
addEventListener('resize', size);
/* 감정: 이름(한글/영문) · 지속(ms, 0이면 계속). 기쁨/놀람은 바로 한 번 '반응 동작'도 */
export function feel(m, ms = 1600) { m = ALIAS[m] || m || 'idle'; if (VAR[m] && Math.random() < .55) m = VAR[m][1 + Math.floor(Math.random() * (VAR[m].length - 1))]; if (m === 'launch' || m === 'faint') ms = Math.max(ms, 1800); mood = m; moodAt = performance.now(); moodUntil = moodAt + (ms || 1e9); nextGag = moodAt + 15000; if (m !== 'idle') { act = null; nextIdle = t + rnd(3, 5); } }
export function talk(ms = 1400) { talkUntil = performance.now() + ms; }
export function calm() { mood = 'idle'; moodUntil = 0; }
export function doAct(n, d = 2) { startAct(n, d); }
