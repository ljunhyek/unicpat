// 블로그 텍스트 초안 → 스마트에디터 붙여넣기용 HTML (관리자 '블로그 새글초안' 화면과 scripts/blog-paste.js가 함께 씀)
// 초안 규칙: [제목] 첫 줄, ▌소제목, > 인용, [표] 다음 줄부터 | 구분 행, [이미지: 이름], (괄호 안내) 줄은 노란 표시,
//            [글자](https://주소)는 링크 (예: ▶ [글 제목](https://blog.naver.com/unicpat/글번호))
// 붙여 넣으면 소제목 크기·굵게·인용구·표가 그대로 들어감 (2026-12-01 사용자 확인)

const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MARK = 'background:#fff3b0;color:#7a5a00;font-weight:bold;';
const LINK_STYLE = 'color:#1a5fb4;text-decoration:underline;';

// 한 줄 글자 → HTML. [글자](https://주소)와 맨 주소는 링크로 (http·https만)
function inline(t) {
  const parts = [];
  let last = 0;
  for (const m of t.matchAll(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>()]+)/g)) {
    parts.push(esc(t.slice(last, m.index)));
    const url = m[2] || m[3];
    parts.push(`<a href="${esc(url)}" target="_blank" style="${LINK_STYLE}">${esc(m[1] || url)}</a>`);
    last = m.index + m[0].length;
  }
  parts.push(esc(t.slice(last)));
  return parts.join('');
}

// 이미지 자리 이름: 파일이면 파일 이름만, 아니면 설명 그대로 (예: 'AI 프롬프트 ①')
function slotName(what) {
  const file = (what.match(/[^\s/\\]+\.(jpe?g|png|webp)/i) || [])[0];
  if (file) return file;
  const prompt = what.match(/AI 프롬프트\s*([①-⑩])/);
  return prompt ? `AI 프롬프트 ${prompt[1]}` : what.trim() || '이미지';
}

// text → { title, html, slots: [{ n, name, label }] }
function renderPaste(text) {
  const lines = String(text || '').replace(/\r/g, '').split('\n');
  let title = '';
  const out = [];
  const slots = [];

  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (t.startsWith('[제목]')) { title = t.replace('[제목]', '').trim(); continue; }
    if (!t) { out.push('<p><br></p>'); continue; }

    if (t === '[표]') {
      const rows = [];
      while (i + 1 < lines.length && lines[i + 1].trim().startsWith('|')) rows.push(lines[++i].trim());
      const cells = rows.map(r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
      const tr = cells.map((r, ri) => '<tr>' + r.map(c => ri === 0
        ? `<td style="border:1px solid #999;padding:8px;background:#eef1f6;text-align:center;"><b>${inline(c)}</b></td>`
        : `<td style="border:1px solid #999;padding:8px;">${inline(c)}</td>`).join('') + '</tr>').join('');
      out.push(`<table style="border-collapse:collapse;width:100%;">${tr}</table>`);
      continue;
    }

    const img = t.match(/^\[이미지:?\s*(.*)\]$/);
    if (img) {
      const name = slotName(img[1] || '');
      slots.push({ n: slots.length + 1, name, label: img[1] || '' });
      out.push(`<p><span style="${MARK}">📷 [여기에 이미지 ${slots.length}: ${esc(name)}]</span></p>`);
      continue;
    }
    if (/^\(.*\)$/.test(t)) {
      const note = t.slice(1, -1);
      out.push(`<p><span style="${MARK}">${note.startsWith('링크') ? '🔗 여기에 ' : '📍 '}${esc(note)}</span></p>`);
      continue;
    }
    if (t.startsWith('▌')) { out.push(`<p><span style="font-size:19px;"><b>${esc(t)}</b></span></p>`); continue; }
    if (t.startsWith('> ')) {
      const q = [t.slice(2)];
      while (i + 1 < lines.length && lines[i + 1].trim().startsWith('> ')) q.push(lines[++i].trim().slice(2));
      out.push(`<blockquote>${q.map(x => `<p>${inline(x)}</p>`).join('')}</blockquote>`);
      continue;
    }
    // 하위 제목(가. / 1) / ① / ✅ 📚)은 굵게
    if (/^([가-하]\.\s|\d\)\s|[①-⑩]\s|✅|📚)/.test(t)) { out.push(`<p><b>${inline(t)}</b></p>`); continue; }
    out.push(`<p>${inline(t)}</p>`);
  }
  return { title, html: out.join('\n'), slots };
}

// 붙여넣기 화면 공통 CSS·스크립트 (#content 안의 스타일은 복사되므로 최소한만)
const PASTE_CSS = `#paste-content{line-height:1.8;font-size:16px}
#paste-content p{margin:0}
#paste-content blockquote{border-left:4px solid #c9a646;margin:8px 0;padding:6px 14px;color:#333}`;

const COPY_JS = `function copyRich(id, msgId){const el=document.getElementById(id);const r=document.createRange();r.selectNodeContents(el);
const s=getSelection();s.removeAllRanges();s.addRange(r);let ok=false;try{ok=document.execCommand('copy')}catch(e){}
s.removeAllRanges();const m=document.getElementById(msgId||'copy-msg');if(m)m.textContent=ok?'복사했습니다 → 스마트에디터에 Ctrl+V':'복사가 안 되면 마우스로 선택해 Ctrl+C 하세요';}
function copyText(text, msgId){navigator.clipboard.writeText(text).then(()=>{const m=document.getElementById(msgId||'copy-msg');if(m)m.textContent='복사했습니다';});}`;

module.exports = { renderPaste, slotName, esc, PASTE_CSS, COPY_JS };
