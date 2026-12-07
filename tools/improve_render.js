#!/usr/bin/env node
/* IMPROVE N제 S1 문제를 글(data/improve/문제_*.md)에서 그림으로: KaTeX로 조판해 1080px 폭 PNG
   node tools/improve_render.js [A1-01 ...]     (번호를 주면 그 문제만)

   문제 파일 형식 (한 문제):
     ## A1-01 S 342              번호, 난이도 S(Semi Killer) K(Killer) K+(Killer+), 정답
     본문. 수식은 $…$, 가운데 수식은 $$…$$ (한 줄)
     [조건] … [/조건]              조건 상자. 안의 (가) (나) (다) 줄은 들여 씀
     [보기] … [/보기]              <보기> 상자
     @abc                         '명제 ㄱ, ㄴ, ㄷ이 참이면 …' 규칙 문단
     @fig 이름                     data/improve/fig/이름.svg 를 가운데에
   '#'로 시작하는 줄 중 '# A1 …'은 단원 제목, '%'로 시작하는 줄은 메모.
   결과: img/ma/im/q/<번호>.png (회색 4단계는 tools/improve_build.py가 줄임), 크기는 data/improve/q_size.json */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'img/ma/im/q');
fs.mkdirSync(OUT, { recursive: true });

function parse(file) {
  const out = [];
  let cur = null;
  for (const raw of fs.readFileSync(file, 'utf8').split('\n')) {
    const line = raw.replace(/\s+$/, '');
    let m;
    if ((m = line.match(/^## ([AB]\d-\d\d) (S|K\+?|K) (\S+)$/))) { cur = { id: m[1], lv: m[2], a: m[3], lines: [] }; out.push(cur); continue; }
    if (/^#/.test(line) || /^%/.test(line)) continue;
    if (cur) cur.lines.push(line);
  }
  out.forEach(p => { while (p.lines.length && !p.lines[p.lines.length - 1]) p.lines.pop(); });
  return out;
}

const ABC = '<보기>의 각 명제에 대하여 다음 규칙에 따라 $A$, $B$, $C$의 값을 정할 때, $A+B+C$의 값을 구하시오. (단, $A+B+C\\neq 0$)<br>명제 ㄱ, ㄴ, ㄷ이 참이면 각각 $A=100$, $B=10$, $C=1$이고, 거짓이면 $0$이다.';

function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function inline(s) {   /* 수식 밖의 <, > 는 글자로. 수식은 그대로 두고 auto-render가 처리 */
  s = s.replace(/\\overline\{([A-Z][A-Z0-9_]*)\}/g, '\\overline{\\mathrm{$1}}')
       .replace(/\\(angle|triangle)\s*([A-Z]{2,})/g, '\\$1\\mathrm{$2}');
  return s.split(/(\$\$[^$]*\$\$|\$[^$]*\$)/).map((t, i) => i % 2 ? esc(t) : esc(t).replace(/&lt;(\/?)(b|br)&gt;/g, '<$1$2>')).join('');
}
function body(p) {
  let h = '', para = [], box = null;
  const flush = () => { if (para.length) { h += '<p>' + para.map(inline).join(' ') + '</p>'; para = []; } };
  for (const l of p.lines) {
    if (l === '[조건]' || l === '[보기]') { flush(); box = { k: l, rows: [] }; continue; }
    if (l === '[/조건]' || l === '[/보기]') {
      h += box.k === '[조건]'
        ? '<div class="cond">' + (() => { let tagged = false; return box.rows.map(r => { const ind = tagged ? ' ind' : ''; if (/^\$\$.*\$\$$/.test(r)) return '<div class="disp' + ind + '">' + inline(r) + '</div>'; const m = r.match(/^\((가|나|다|라)\)\s*(.*)$/); if (m) { tagged = true; return '<div class="row"><span class="tag">(' + m[1] + ')</span><span class="ct">' + inline(m[2]) + '</span></div>'; } return '<div class="row' + ind + '"><span class="ct full">' + inline(r) + '</span></div>'; }).join(''); })() + '</div>'
        : '<div class="bogi"><span class="bt">&lt;보 기&gt;</span>' + box.rows.map(r => { const m = r.match(/^(ㄱ|ㄴ|ㄷ)\.\s*(.*)$/); return '<div class="row"><span class="tag">' + (m ? m[1] + '.' : '') + '</span><span class="ct">' + inline(m ? m[2] : r) + '</span></div>'; }).join('') + '</div>';
      box = null; continue;
    }
    if (box) { if (l.trim()) box.rows.push(l.trim()); continue; }
    if (l === '@abc') { flush(); h += '<p>' + inline(ABC) + '</p>'; continue; }
    let m;
    if ((m = l.match(/^@fig (\S+)$/))) { flush(); h += '<div class="fig">' + fs.readFileSync(path.join(ROOT, 'data/improve/fig', m[1] + '.svg'), 'utf8') + '</div>'; continue; }
    if (/^\$\$.*\$\$$/.test(l)) { flush(); h += '<div class="disp">' + inline(l) + '</div>'; continue; }
    if (!l.trim()) { flush(); continue; }
    para.push(l.trim());
  }
  flush();
  return h;
}

const CSS = `
body { margin: 0; background: #fff; }
.prob { width: 1080px; box-sizing: border-box; padding: 18px 24px 22px 8px; font: 500 36px/1.75 'Pretendard Variable', sans-serif; color: #000; word-break: keep-all; }
.prob p { margin: 0 0 6px; }
.prob .katex { font-size: 1.08em; }
.disp { text-align: center; margin: 10px 0 14px; }
.cond, .bogi { border: 2px solid #000; margin: 14px 0 16px; padding: 14px 20px; position: relative; }
.bogi { padding-top: 26px; margin-top: 30px; }
.bogi .bt { position: absolute; top: -26px; left: 50%; transform: translateX(-50%); background: #fff; padding: 0 12px; }
.row { display: flex; gap: 14px; margin: 4px 0; }
.tag { flex: none; }
.ct.full { padding-left: 0; }
.ind { padding-left: 62px; }
.fig { text-align: center; margin: 12px 0; }
.fig > svg { max-width: 100%; height: auto; }
.fig .fl { font-size: 30px; line-height: 56px; white-space: nowrap; }
.fig .fl .katex { font-size: 1.04em; }
`;

(async () => {
  const only = process.argv.slice(2);
  const probs = [...parse(path.join(ROOT, 'data/improve/문제_대수.md')), ...(fs.existsSync(path.join(ROOT, 'data/improve/문제_미적분.md')) ? parse(path.join(ROOT, 'data/improve/문제_미적분.md')) : [])]
    .filter(p => !only.length || only.includes(p.id));
  const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${ROOT}/css/fonts.css"><link rel="stylesheet" href="file://${ROOT}/js/vendor/katex/katex.min.css"><style>${CSS}</style>
<script src="file://${ROOT}/js/vendor/katex/katex.min.js"></script><script src="file://${ROOT}/js/vendor/katex/auto-render.min.js"></script></head><body>
${probs.map(p => `<div class="prob" id="p${p.id}">${body(p)}</div>`).join('\n')}
<script>renderMathInElement(document.body, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false, errorColor: '#f00' });</script></body></html>`;
  const tmp = path.join(require('os').tmpdir(), 'improve_render.html');
  fs.writeFileSync(tmp, html);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 800 }, deviceScaleFactor: 1 });
  await page.goto('file://' + tmp);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const errs = await page.$$eval('.katex-error', es => es.map(e => (e.closest('.prob') || {}).id + ': ' + e.getAttribute('title')));
  if (errs.length) console.log('KaTeX 오류:\n' + errs.join('\n'));
  const sizeFile = path.join(ROOT, 'data/improve/q_size.json');
  const sizes = fs.existsSync(sizeFile) ? JSON.parse(fs.readFileSync(sizeFile, 'utf8')) : {};
  for (const p of probs) {
    const el = await page.$('#p' + p.id);
    const bb = await el.boundingBox();
    await el.screenshot({ path: path.join(OUT, p.id + '.png') });
    sizes[p.id] = [Math.round(bb.width), Math.round(bb.height)];
  }
  fs.writeFileSync(sizeFile, JSON.stringify(sizes));
  await browser.close();
  console.log(probs.length + '문제');
})();
