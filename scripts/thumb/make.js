// 칼럼 썸네일 생성 (1200x630). 사용: node 초안/thumb/make.js <spec.json>
// spec: { "no": "글번호", "ko": {...}, "en": {...} }
//   각 언어: { tag, title(줄바꿈 \n, 강조 *단어*), sub, steps: ["상자1","상자2",...] (2~4개), footRight }
// 디자인: 홈페이지 베이지 테마(2026-12-16) — 크림 바탕, 남색 명조 제목, 주황 강조, 둥근 상자
// --text=분류: 글자만 넣는 단순형(키워드 + 제목 두 줄, 강조색 없음). 분류마다 바탕색이 다름
//   strategy(지식재산 전략)=연한 남청, patent(특허 출원)=연한 세이지 그린, trademark(상표/디자인)=연한 로즈 그레이
// 결과: spec 파일과 같은 폴더(보통 초안/thumb/)에 <no>.jpg, <no>_en.jpg
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const DIR = path.dirname(path.resolve(process.argv[2]));
if (!fs.existsSync(path.join(DIR, 'unique-mark.png'))) fs.copyFileSync(path.join(__dirname, 'unique-mark.png'), path.join(DIR, 'unique-mark.png'));
const spec = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fmtTitle = t => esc(t).replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');

function html(s, en) {
  const steps = s.steps || [];
  const boxes = steps.map((st, i) => `<div class="box${i === steps.length - 1 ? ' last' : ''}">${esc(st)}</div>`)
    .join('<div class="arr">→</div>');
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&family=Noto+Serif+KR:wght@700;900&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden}
body{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;color:#15233F;position:relative;background:#F6F4EF}
.bg{position:absolute;inset:0;overflow:hidden}
.bg::before{content:'';position:absolute;right:-140px;top:-170px;width:520px;height:520px;border-radius:50%;background:#EDE8DC}
.bg::after{content:'';position:absolute;right:120px;top:70px;width:120px;height:120px;border-radius:50%;background:#F4A57A;opacity:.35}
.card{position:absolute;inset:22px;border:2px solid #E2DED5;border-radius:28px}
.wrap{position:absolute;left:70px;right:70px;top:58px}
.tag{display:inline-block;background:#15233F;color:#F6F4EF;font-weight:700;font-size:21px;padding:8px 20px;border-radius:999px}
h1{margin-top:22px;font-family:'Noto Serif KR',serif;font-size:${s.size || 56}px;font-weight:900;line-height:1.24;letter-spacing:${en ? '-1px' : '-1.6px'};color:#15233F}
h1 em{font-style:normal;color:#C2410C}
.sub{margin-top:14px;font-size:24px;color:#5D6B78;font-weight:500}
.flow{position:absolute;left:70px;right:70px;bottom:118px;display:flex;align-items:center;gap:14px}
.box{flex:1;min-height:74px;display:flex;align-items:center;justify-content:center;text-align:center;padding:10px 14px;border-radius:18px;
  background:#fff;border:2px solid #E2DED5;color:#15233F;font-size:${en ? 20 : 22}px;font-weight:700;line-height:1.3;word-break:keep-all;box-shadow:0 6px 16px rgba(21,35,63,.06)}
.box.last{background:#15233F;color:#F6F4EF;border-color:#15233F}
.arr{color:#C2410C;font-size:28px;font-weight:900}
.foot{position:absolute;left:70px;right:70px;bottom:44px;display:flex;align-items:center;justify-content:space-between;font-size:21px;color:#5D6B78}
.brand{display:flex;align-items:center;gap:12px;font-weight:700;color:#15233F;font-size:23px}
.brand img{height:38px;background:#fff;border-radius:10px;padding:4px;border:1px solid #E2DED5}
</style></head><body><div class="bg"></div><div class="card"></div>
<div class="wrap"><span class="tag">${esc(s.tag)}</span><h1>${fmtTitle(s.title)}</h1><p class="sub">${esc(s.sub)}</p></div>
<div class="flow">${boxes}</div>
<div class="foot"><div class="brand"><img src="unique-mark.png">${en ? 'Unic Patent & Law Office' : '유니크 특허사무소'}</div>
<div>${esc(s.footRight || (en ? 'Patent Attorney Junhyek Lee · Incheon, Korea' : '이준혁 변리사 · 인천 청라'))}</div></div>
</body></html>`;
}

const TEXT_ARG = process.argv.find(a => a.startsWith('--text'));
const TEXT = !!TEXT_ARG;
const THEMES = {
  strategy: { bg: 'linear-gradient(160deg,#EEF2F7 0%,#DFE6EF 100%)', tag: '#4A6285' },
  patent: { bg: 'linear-gradient(160deg,#E7EFE8 0%,#D3E1D6 100%)', tag: '#4C6B55' },
  trademark: { bg: 'linear-gradient(160deg,#F1E7EA 0%,#E3D1D8 100%)', tag: '#7D5868' }
};
const THEME = THEMES[(TEXT_ARG || '').split('=')[1]] || THEMES.strategy;
function textHtml(s, en) {
  const title = esc(s.title).replace(/\*(.+?)\*/g, '$1').replace(/\n/g, '<br>');
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@500;700;900&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden}
body{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;background:${THEME.bg};color:#15233F;
  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 90px}
.brand{position:absolute;top:46px;left:0;right:0;display:flex;align-items:center;justify-content:center;gap:10px;font-size:20px;font-weight:700;color:#15233F;opacity:.75}
.brand img{height:30px;background:#fff;border-radius:8px;padding:3px}
.tag{font-size:${en ? 30 : 34}px;font-weight:700;color:${THEME.tag};letter-spacing:${en ? '0' : '-.5px'}}
h1{margin-top:18px;font-size:${s.size ? s.size + 6 : (en ? 60 : 66)}px;font-weight:900;line-height:1.28;letter-spacing:${en ? '-1px' : '-2px'};color:#15233F;word-break:keep-all}
</style></head><body>
<div class="brand"><img src="unique-mark.png">${en ? 'Unic Patent & Law Office' : '유니크 특허사무소'}</div>
<p class="tag">${esc(s.tag)}</p><h1>${title}</h1>
</body></html>`;
}

for (const [lang, sfx] of [['ko', ''], ['en', '_en']]) {
  const s = spec[lang];
  if (!s) continue;
  const base = path.join(DIR, `${spec.no}${sfx}`);
  fs.writeFileSync(`${base}.html`, (TEXT ? textHtml : html)(s, lang === 'en'));
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1200,630',
    '--virtual-time-budget=5000', `--screenshot=${base}.png`, 'file:///' + `${base}.html`.replace(/\\/g, '/')], { stdio: 'ignore' });
  execFileSync('python', ['-c', `from PIL import Image; Image.open(r'${base}.png').convert('RGB').save(r'${base}.jpg',quality=86,optimize=True,progressive=True)`]);
  console.log(`${base}.jpg`);
}
