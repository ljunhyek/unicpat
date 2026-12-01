// 블로그 도표 이미지 공통 배치 (scripts/thumb/blogimg.js의 spec에서 사용)
//   const L = require('../../../scripts/thumb/layouts');
//   { file, kicker, title, footRight, ...L.cards([...]) }
// 각 함수는 { css, body }를 돌려줌. 1200x800, 제목 아래 약 190px부터, 바닥 띠 위 약 720px까지 사용.
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const br = t => esc(t).replace(/\n/g, '<br>');

// 카드 n개 가로 배치: [{ tag, title, big, desc, hl }] + 아래 한 줄 note
function cards(items, note, { top = 200, minH = 330 } = {}) {
  const css = `.cards{position:absolute;left:60px;right:60px;top:${top}px;display:flex;gap:22px}
.cards .card{flex:1;padding:34px 22px;text-align:center;min-height:${minH}px}
.cards .tag{display:inline-block;font-size:18px;font-weight:700;padding:5px 14px;border-radius:999px;background:#14213d;color:#f0cf6b}
.cards .t{margin-top:18px;font-size:32px;font-weight:900;color:#14213d;line-height:1.25}
.cards .big{margin-top:10px;font-size:38px;font-weight:900;color:#b8892a}
.cards .d{margin-top:14px;font-size:21px;color:#4a5568;line-height:1.5}
.cards .hl{box-shadow:0 0 0 4px #f0cf6b,0 10px 30px rgba(0,0,0,.35)}
.note{position:absolute;left:60px;right:60px;top:${top + minH + 50}px;text-align:center;font-size:23px;color:#e8dcb5;border:1px solid rgba(201,166,70,.6);border-radius:999px;padding:14px 20px}`;
  const body = `<div class="cards">${items.map(i => `<div class="card${i.hl ? ' hl' : ''}">${i.tag ? `<span class="tag">${esc(i.tag)}</span>` : ''}<div class="t">${br(i.title)}</div>${i.big ? `<div class="big">${br(i.big)}</div>` : ''}${i.desc ? `<div class="d">${br(i.desc)}</div>` : ''}</div>`).join('')}</div>${note ? `<div class="note">${esc(note)}</div>` : ''}`;
  return { css, body };
}

// 체크리스트: [{ q, k }] (k = 오른쪽 작은 꼬리표)
function checklist(items, { top = 190 } = {}) {
  const gap = items.length > 5 ? 12 : 16, pad = items.length > 5 ? 15 : 20;
  const css = `.list{position:absolute;left:140px;right:140px;top:${top}px;display:flex;flex-direction:column;gap:${gap}px}
.list .card{display:flex;align-items:center;gap:22px;padding:${pad}px 26px}
.chk{flex:none;width:44px;height:44px;border-radius:10px;background:#14213d;color:#f0cf6b;font-size:26px;font-weight:900;display:flex;align-items:center;justify-content:center}
.q{flex:1;font-size:25px;font-weight:700}
.k{flex:none;font-size:19px;font-weight:700;color:#b8892a;background:#f3ead0;padding:5px 14px;border-radius:999px}`;
  const body = `<div class="list">${items.map(i => `<div class="card"><div class="chk">✓</div><div class="q">${esc(i.q)}</div>${i.k ? `<div class="k">${esc(i.k)}</div>` : ''}</div>`).join('')}</div>`;
  return { css, body };
}

// 단계 흐름: [{ t, d, hot }] + 아래 상자 boxes: [{ text, kind: 'gold'|'line'|'warn' }]
function flow(steps, boxes = [], { top = 200, minH = 260 } = {}) {
  const css = `.flow{position:absolute;left:44px;right:44px;top:${top}px;display:flex;align-items:stretch;gap:6px}
.st{flex:1;padding:26px 10px;text-align:center;min-height:${minH}px}
.st .n{font-size:18px;font-weight:900;color:#b8892a}.st .t{margin-top:8px;font-size:25px;font-weight:900;line-height:1.3}
.st .d{margin-top:12px;font-size:18px;color:#4a5568;line-height:1.5}
.st.hot{background:linear-gradient(180deg,#fff7dd,#f3e2a6)}
.ar{display:flex;align-items:center;color:#f0cf6b;font-size:36px;font-weight:900}
.boxes{position:absolute;left:44px;right:44px;top:${top + minH + 50}px;display:flex;gap:18px}
.boxes div{flex:1;border-radius:14px;padding:18px 22px;font-size:21px;line-height:1.5}
.boxes .gold{background:linear-gradient(90deg,#c9a646,#f0cf6b);color:#14213d;font-weight:700}
.boxes .line{background:rgba(255,255,255,.08);border:2px solid #c9a646}
.boxes .warn{background:rgba(192,57,43,.18);border:2px solid #e07a6a}`;
  const body = `<div class="flow">${steps.map((s, i) => `<div class="st card${s.hot ? ' hot' : ''}"><div class="n">${i + 1}</div><div class="t">${br(s.t)}</div>${s.d ? `<div class="d">${br(s.d)}</div>` : ''}</div>`).join('<div class="ar">›</div>')}</div>${boxes.length ? `<div class="boxes">${boxes.map(b => `<div class="${b.kind || 'line'}">${br(b.text)}</div>`).join('')}</div>` : ''}`;
  return { css, body };
}

// 비교표: head = ['', 'A', 'B'], rows = [['항목', 'a', 'b'], ...]
function compare(head, rows, note, { top = 190 } = {}) {
  const css = `table.cmp{position:absolute;left:60px;top:${top}px;width:1080px;border-collapse:separate;border-spacing:0 12px}
.cmp th{font-size:26px;font-weight:900;padding:16px;border-radius:14px}
.cmp th.a{background:#55657f}.cmp th.b{background:linear-gradient(90deg,#c9a646,#f0cf6b);color:#14213d}.cmp th.c{background:#1d3358;color:#f0cf6b}
.cmp td{background:#fbf8f0;color:#14213d;font-size:22px;font-weight:500;padding:20px 16px;text-align:center;line-height:1.4}
.cmp td.k{background:#1d3358;color:#f0cf6b;font-weight:900;width:190px;border-radius:12px 0 0 12px}
.cmp td:last-child{border-radius:0 12px 12px 0}
.cmp td+td{border-left:2px solid #e5dcc3}
.note{position:absolute;left:60px;right:60px;bottom:100px;text-align:center;font-size:22px;color:#e8dcb5}`;
  const cls = ['a', 'b', 'c'];
  const body = `<table class="cmp"><tr><th></th>${head.slice(1).map((h, i) => `<th class="${cls[i] || 'a'}">${br(h)}</th>`).join('')}</tr>${rows.map(r => `<tr><td class="k">${br(r[0])}</td>${r.slice(1).map(c => `<td>${br(c)}</td>`).join('')}</tr>`).join('')}</table>${note ? `<div class="note">${esc(note)}</div>` : ''}`;
  return { css, body };
}

module.exports = { cards, checklist, flow, compare };
