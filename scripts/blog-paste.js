// 블로그 텍스트 초안 → 스마트에디터 붙여넣기용 HTML 파일 (로컬 확인용. 웹에서는 관리자 '블로그 새글초안' 화면이 같은 변환을 씀)
// 사용: node scripts/blog-paste.js 초안/블로그_YYYY-MM-DD_주제.txt
// 결과: 같은 폴더에 <이름>_붙여넣기.html (브라우저로 열어 [본문 복사] → 스마트에디터에 Ctrl+V)
const fs = require('fs');
const path = require('path');
const { renderPaste, esc, PASTE_CSS, COPY_JS } = require('../lib/blog-paste');

const src = path.resolve(process.argv[2]);
const { title, html, slots } = renderPaste(fs.readFileSync(src, 'utf8'));
const dir = path.dirname(src);
const raw = fs.readFileSync(src, 'utf8');

// 이미지 미리보기: 초안의 [이미지: 경로] 중 실제 파일이 있는 것
const paths = [...raw.matchAll(/^\[이미지:?\s*(.*)\]$/gm)].map(m => (m[1].match(/[^\s]+\.(jpe?g|png)/i) || [])[0]);
const imgList = slots.map((s, i) => `<li><b>${s.n}.</b> ${esc(s.name)}${paths[i] && fs.existsSync(path.join(dir, paths[i]))
  ? `<br><img src="${paths[i].split('/').map(encodeURIComponent).join('/')}">` : ' <span class="todo">(AI로 만들 이미지 — 프롬프트 파일 참고)</span>'}</li>`).join('');

const page = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>${esc(title)} — 붙여넣기용</title>
<style>
body{margin:0;background:#f3f4f6;font-family:'Malgun Gothic',sans-serif;color:#222}
.bar{position:sticky;top:0;background:#14213d;color:#fff;padding:12px 20px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;z-index:9}
.bar button{font-size:15px;padding:8px 16px;border:0;border-radius:6px;background:#f0cf6b;color:#14213d;font-weight:bold;cursor:pointer}
.bar span{font-size:14px;color:#d9cfa8}
.wrap{max-width:820px;margin:20px auto;padding:0 16px}
.box{background:#fff;border-radius:10px;padding:24px 28px;margin-bottom:18px;box-shadow:0 1px 4px rgba(0,0,0,.08)}
h2{font-size:16px;color:#14213d;margin:0 0 12px}
#paste-title{font-size:22px;font-weight:bold}
${PASTE_CSS}
ol{padding-left:0;list-style:none}li{margin-bottom:16px}li img{max-width:360px;margin-top:6px;border:1px solid #ddd}
.todo{color:#b8892a}
</style></head><body>
<div class="bar"><button onclick="copyText(document.getElementById('paste-title').innerText)">① 제목 복사</button><button onclick="copyRich('paste-content')">② 본문 복사</button><span id="copy-msg">스마트에디터에서 제목 칸·본문 칸에 각각 Ctrl+V</span></div>
<div class="wrap">
<div class="box"><h2>제목</h2><div id="paste-title">${esc(title)}</div></div>
<div class="box"><h2>본문</h2><div id="paste-content">${html}</div></div>
<div class="box"><h2>이미지 순서 (${slots.length}장)</h2><ol>${imgList}</ol></div>
</div>
<script>${COPY_JS}</script></body></html>`;

const dest = src.replace(/\.txt$/, '_붙여넣기.html');
fs.writeFileSync(dest, page);
console.log(dest, `(이미지 ${slots.length}장)`);
