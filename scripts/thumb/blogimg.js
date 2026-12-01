// 블로그 본문 도표 이미지 생성 (남색·금색, 1200x800). 사용: node scripts/thumb/blogimg.js <spec.js>
// spec.js는 { out: '폴더', images: [{ file, kicker, title(강조 *단어*), css, body, footRight }] } 를 module.exports 한다.
// 결과: out 폴더에 <file>.html, <file>.jpg
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const spec = require(path.resolve(process.argv[2]));
const OUT = path.resolve(spec.out);
fs.mkdirSync(OUT, { recursive: true });
fs.copyFileSync(path.join(__dirname, 'unique-mark.png'), path.join(OUT, 'unique-mark.png'));

const BASE = `*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:800px;overflow:hidden}
body{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;color:#fff;position:relative;word-break:keep-all;
 background:radial-gradient(circle at 88% 8%,rgba(212,175,55,.18) 0,transparent 40%),linear-gradient(160deg,#0f1c33 0%,#14284a 55%,#0f1c33 100%)}
.top{position:absolute;left:70px;right:70px;top:48px;text-align:center}
.kicker{display:inline-flex;align-items:center;gap:16px;color:#e8c766;font-size:24px;font-weight:700;letter-spacing:1px}
.kicker:before,.kicker:after{content:"";width:70px;height:2px;background:#c9a646}
h1{margin-top:12px;font-size:54px;font-weight:900;letter-spacing:-1.5px;line-height:1.22}
h1 em{font-style:normal;color:#f0cf6b}
.foot{position:absolute;left:0;right:0;bottom:0;height:70px;background:#0a1426;border-top:2px solid #c9a646;display:flex;align-items:center;justify-content:space-between;padding:0 50px;font-size:20px;color:#d9cfa8}
.brand{display:flex;align-items:center;gap:12px;color:#fff;font-weight:700;font-size:21px}
.brand img{height:34px;background:#fff;border-radius:6px;padding:3px}
.card{background:#fbf8f0;color:#14213d;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.35)}`;

for (const im of spec.images) {
  const title = im.title.replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
  const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&display=swap" rel="stylesheet">
<style>${BASE}\n${im.css || ''}</style></head><body>
<div class="top"><div class="kicker">${im.kicker}</div><h1>${title}</h1></div>
${im.body}
<div class="foot"><div class="brand"><img src="unique-mark.png">유니크 특허사무소 · 이준혁 변리사</div><div>${im.footRight || ''}</div></div>
</body></html>`;
  const base = path.join(OUT, im.file);
  fs.writeFileSync(`${base}.html`, html);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1200,800', '--virtual-time-budget=6000',
    `--screenshot=${base}.png`, 'file:///' + `${base}.html`.replace(/\\/g, '/')], { stdio: 'ignore' });
  execFileSync('python', ['-c', `from PIL import Image; Image.open(r'${base}.png').convert('RGB').save(r'${base}.jpg',quality=90,optimize=True)`]);
  fs.unlinkSync(`${base}.png`);
  console.log(`${base}.jpg`);
}
