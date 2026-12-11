/* 수학 기출을 시발점 강의 진도에 맞춰 여는 표를 만든다 → js/ma/gate.js
   강의 목록: data/ma/sibaljeom.json (메가스터디 강좌 소개 페이지의 공개 강의목차, 2026-12-10)
   규칙: 기출 소주제(js/ma/bank.js의 tp)마다 그 내용을 다 배우는 강의 번호. 두 단원에 걸친 소주제는 뒤 단원 강의 번호 (예: 지수법칙+로그 성질 → 로그 강의).
   시발점은 대수 → 미적분Ⅰ → 확률과 통계를 한 줄로 듣는다 (첫 화면 lec_v1의 'hwj', 들은 강 수 n 하나). 그래서 g = 앞 권 강 수 합 + 그 권의 강 번호.
   node tools/ma_gate.js */
const fs = require('fs'), vm = require('vm');
global.window = global; vm.runInThisContext(fs.readFileSync(__dirname + '/../js/ma/bank.js', 'utf8'));
const LEC = JSON.parse(fs.readFileSync(__dirname + '/../data/ma/sibaljeom.json', 'utf8'));
const C = [['대수', 69], ['미적분Ⅰ', 85], ['확률과 통계', 51]], OFF = [0, 69, 154];
C.forEach(([n, k]) => { if (LEC[n].length !== k) throw n + ' 강 수 ' + LEC[n].length; });
/* [단원, tp 정규식, 권(0 대수, 1 미적분Ⅰ, 2 확통), 강 번호, 다른 권도 필요하면 [[권, 강]]]. 위에서부터 먼저 맞는 것 */
const R = [
  ['A', /^거듭제곱근/, 0, 4], ['A', /^지수법칙(: 정수조건)?$/, 0, 6], ['A', /^지수법칙\+로그 성질/, 0, 9], ['A', /^로그 성질/, 0, 9],
  ['A', /^지수함수의 그래프: 최대최소/, 0, 16], ['A', /^지수함수의 그래프/, 0, 12], ['A', /^로그함수의 그래프: 최대최소/, 0, 16], ['A', /^로그함수의 (정의|그래프)/, 0, 14],
  ['A', /^지수함수와 로그함수의 그래프/, 0, 24], ['A', /^지수함수와 (방정식|부등식)/, 0, 18], ['A', /^로그함수와 (방정식|부등식)/, 0, 19], ['A', /^지수함수, 로그함수와 방정식/, 0, 19],
  ['A', /개수 세기$/, 0, 24],
  ['B', /^일반각과 호도법/, 0, 27], ['B', /^삼각함수의 뜻/, 0, 29], ['B', /^삼각함수의 그래프: 해집합/, 0, 42], ['B', /^삼각함수의 그래프/, 0, 38],
  ['B', /^삼각함수의 성질: 이차함수/, 0, 39], ['B', /^삼각함수의 성질/, 0, 31], ['B', /^삼각함수와 (방정식|부등식)/, 0, 42], ['B', /^사인법칙/, 0, 44], ['B', /^코사인법칙/, 0, 46],
  ['C', /^등차수열$|^등차중항|^등차수열: 절댓값/, 0, 50], ['C', /^등차수열의 합: 절댓값/, 0, 55], ['C', /^등차수열의 합/, 0, 52], ['C', /^수열의 합과 일반항의 관계/, 0, 53],
  ['C', /^등비수열$|^등비중항/, 0, 58], ['C', /^등비수열의 합/, 0, 59], ['C', /^등차수열과 등비수열/, 0, 60], ['C', /^시그마\([12]\)/, 0, 62], ['C', /^시그마: /, 0, 64],
  ['C', /^수열의 귀납적 정의|^발견적 추론/, 0, 67], ['C', /^수학적 귀납법/, 0, 68],
  ['D', /^함수의 극한: 그래프/, 1, 7], ['D', /^함수의 극한 계산: 활용/, 1, 14], ['D', /^함수의 극한 계산/, 1, 10], ['D', /^함수의 연속: (분수함수|역함수)/, 1, 16],
  ['D', /^함수의 연속: (구간별|절댓값)/, 1, 17], ['D', /^함수의 연속/, 1, 18], ['D', /^합성함수의 (극한|연속)/, 1, 19], ['D', /^연속함수의 성질/, 1, 20],
  ['E', /^미분계수의 기하적 해석/, 1, 22], ['E', /^미분계수의 정의/, 1, 23], ['E', /^미분 가능성과 연속성/, 1, 24], ['E', /^도함수: 미분계수 계산$/, 1, 26], ['E', /^도함수/, 1, 28],
  ['E', /^항등식에서 함수 결정/, 1, 29], ['E', /^미분 가능성$/, 1, 34], ['E', /^접선: /, 1, 31], ['E', /^공통접선|^법선/, 1, 33], ['E', /^평균값의 정리: 그래프의 개형/, 1, 40],
  ['E', /^평균값의 정리/, 1, 36], ['E', /^함수의 증가와 감소/, 1, 38], ['E', /^함수의 극대와 극소/, 1, 39], ['E', /^그래프의 개형/, 1, 40],
  ['E', /의 그래프: 미분 가능성\(절댓값\)/, 1, 57], ['E', /^삼차함수의 그래프/, 1, 47], ['E', /^(사차함수|다항함수)의 그래프/, 1, 50], ['E', /^함수의 최대최소/, 1, 51],
  ['E', /^방정식에 대한 연구|^(방정식|부등식)에의 활용/, 1, 56], ['E', /^위치/, 1, 58],
  ['F', /^부정적분/, 1, 61], ['F', /^정적분으로 주어진 함수/, 1, 73], ['F', /^정적분(: 방정식 결정)?$/, 1, 64], ['F', /^정적분(의)? 계산/, 1, 68],
  ['F', /^넓이: 이차함수/, 1, 79], ['F', /^넓이: 삼차함수/, 1, 82], ['F', /^넓이$/, 1, 77], ['F', /^속도와 거리/, 1, 84],
  ['G', /^중복순열/, 2, 6], ['G', /^같은 것이 있는 순열/, 2, 8], ['G', /^중복조합$/, 2, 10], ['G', /^중복조합\((합|연립방정식|연립부등식|부등식)\)/, 2, 12], ['G', /^중복조합\(/, 2, 14],
  ['G', /^이항정리\(성질\)|^파스칼의 삼각형/, 2, 17, [[0, 62]]], ['G', /^이항정리/, 2, 16],   /* 이항계수의 성질은 Σ로 나오는 문제가 많아 대수 시그마도 */
  ['H', /^확률\(경우의 수\)/, 2, 20], ['H', /^덧셈정리/, 2, 22], ['H', /^조건부 확률\(계산\)/, 2, 25], ['H', /^조건부 확률/, 2, 30], ['H', /^곱셈정리\(계산\)/, 2, 25], ['H', /^곱셈정리/, 2, 28],
  ['H', /^독립종속/, 2, 33], ['H', /^독립시행의 확률/, 2, 34],
  ['I', /^이산확률변수/, 2, 36], ['I', /^기댓값|^분산/, 2, 39], ['I', /^이항분포와 정규분포/, 2, 46], ['I', /^이항분포/, 2, 40], ['I', /^연속확률변수/, 2, 42], ['I', /^정규분포/, 2, 46],
  ['I', /^표본평균의 분포/, 2, 48], ['I', /^모평균의 추정/, 2, 49], ['I', /^모비율|^표본비율/, 2, 50]
];
/* IMPROVE N제 단원: 그 단원 내용을 다 배우는 강의 */
const IMR = { A1: [0, 9], A2: [0, 24], A3: [0, 42], A4: [0, 46], A5: [0, 60], A6: [0, 68], B1: [1, 51], B2: [1, 23], B3: [1, 47], B4: [1, 59], B5: [1, 74], B6: [1, 85] };
const g = (c, k) => OFF[c] + k;
const IDS = {}, HARD = [], seen = {}, report = [];
MBANK.bank.forEach(p => {
  const u = p.id[0], r = R.find(x => x[0] === u && x[1].test(p.tp)); if (!r) throw '규칙 없음: ' + u + ' ' + p.tp;
  const gg = Math.max(g(r[2], r[3]), ...(r[4] || []).map(x => g(x[0], x[1])));
  (IDS[gg] = IDS[gg] || []).push(p.id); if (p.lv > 3) HARD.push(p.id);
  const key = u + ' ' + p.tp; if (!seen[key]) { seen[key] = 1; report.push(key + ' → ' + C[r[2]][0] + ' ' + r[3] + '강 ' + LEC[C[r[2]][0]][r[3] - 1]); }
});
const IMU = {}; for (const u in IMR) IMU[u] = g(IMR[u][0], IMR[u][1]);
const T = C.map(([n]) => LEC[n]);
const out = `/* 자동 생성: tools/ma_gate.js — 수학 기출을 시발점 강의 진도에 맞춰 연다.
   g = 그 문제를 풀려면 들어야 하는 시발점 강 수 (대수 69 → 미적분Ⅰ 85 → 확률과 통계 51을 한 줄로 센 번호).
   두 단원에 걸친 소주제는 뒤 단원 강의까지 들어야 열린다. 진도는 첫 화면 오늘 몫의 '현우진 시발점' (localStorage lec_v1, id 'hwj')의 n.
   MGATE.done(): 들은 강 수 (시발점 일정을 뺐으면 null → 다 연다), MGATE.gate(id): 문제의 g, MGATE.where(g): { c: 권, k: 강, t: 강의 제목 } */
window.MGATE = (function () {
  var C = ${JSON.stringify(C)}, OFF = ${JSON.stringify(OFF)};
  var T = ${JSON.stringify(T)};
  var IDS = ${JSON.stringify(Object.fromEntries(Object.entries(IDS).map(([k, v]) => [k, v.join(' ')])))};
  var IMU = ${JSON.stringify(IMU)}, HARD = ${JSON.stringify(HARD.join(' '))};
  var G = {}, HD = {}, AT = {};
  for (var k in IDS) IDS[k].split(' ').forEach(function (id) { G[id] = +k; });
  HARD.split(' ').forEach(function (id) { HD[id] = 1; });
  function track() { try { var L = JSON.parse(localStorage.getItem('lec_v1')); return L && L.tracks ? L.tracks.filter(function (t) { return t.id === 'hwj'; })[0] || null : { n: 0 }; } catch (e) { return { n: 0 }; } }
  function done() { var t = track(); return t ? t.n : null; }
  function gate(id) { return G[id] || IMU[String(id).slice(0, 2)] || 0; }
  function where(g) { for (var c = C.length - 1; c >= 0; c--) if (g > OFF[c]) return { c: C[c][0], k: g - OFF[c], t: T[c][g - OFF[c] - 1] }; return null; }
  function name(g) { var w = where(g); return w ? w.c + ' ' + w.k + '강' : ''; }
  /* 비킬러(○ ~ ○○○) 기출만: 첫 화면 오늘 몫에서 센다 */
  function easy() { return Object.keys(G).filter(function (id) { return !HD[id]; }); }
  /* n강 뒤에 처음으로 비킬러 기출이 열리는 강 (없으면 0) */
  function next(n) { var m = 0; for (var id in G) if (!HD[id] && G[id] > n && (!m || G[id] < m)) m = G[id]; return m; }
  return { done: done, gate: gate, where: where, name: name, easy: easy, next: next, hard: function (id) { return !!HD[id]; },
    /* 강의 목록: 개념서 목차가 Theme 이름을 여기서 읽는다 */ list: function () { return { C: C, OFF: OFF, T: T }; } };
})();
`;
fs.writeFileSync(__dirname + '/../js/ma/gate.js', out);
fs.writeFileSync(process.argv[2] || '/dev/null', report.join('\n'));
console.log('rules ok', Object.keys(seen).length, 'topics,', Object.values(IDS).reduce((a, v) => a + v.length, 0), 'ids,', fs.statSync(__dirname + '/../js/ma/gate.js').size, 'bytes');
