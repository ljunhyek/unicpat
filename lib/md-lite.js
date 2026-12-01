// 아주 작은 마크다운 → HTML 변환 (관리자 '순위 분석' 결과 표시용)
// 지원: # 제목, - 목록(들여쓰기 1단), | 표 |, **굵게**, [글자](https://주소), 빈 줄 = 문단. 그 밖의 HTML은 모두 글자로 표시(이스케이프)
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function inline(t) {
  return esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\[((?:[^[\]]|\[[^[\]]*\])+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}

function mdToHtml(md) {
  const lines = String(md || '').replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    const h = l.match(/^(#{1,4})\s+(.*)$/);
    if (h) { const n = Math.min(h[1].length + 1, 5); out.push(`<h${n}>${inline(h[2])}</h${n}>`); i++; continue; }
    if (/^\s*\|/.test(l)) {
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = rows.filter(r => !/^\s*\|[\s|:-]+\|\s*$/.test(r)).map(r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
      out.push('<div class="md-table"><table>' + cells.map((r, ri) => '<tr>' + r.map(c => ri === 0 ? `<th>${inline(c)}</th>` : `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</table></div>');
      continue;
    }
    if (/^\s*[-·•]\s+/.test(l)) {
      const items = [];
      while (i < lines.length && /^\s*[-·•]\s+/.test(lines[i])) {
        const sub = /^\s{2,}/.test(lines[i]);
        items.push(`<li${sub ? ' class="sub"' : ''}>${inline(lines[i].replace(/^\s*[-·•]\s+/, ''))}</li>`);
        i++;
      }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|\s*\||\s*[-·•]\s+)/.test(lines[i])) para.push(inline(lines[i++]));
    out.push(`<p>${para.join('<br>')}</p>`);
  }
  return out.join('\n');
}

module.exports = { mdToHtml };
