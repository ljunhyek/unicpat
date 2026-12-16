// 상황별 안내 글 (홈페이지에서 직접 보여 주는 글, 한국어만)
// - /situations/:slug 로 열리고, 상황별 안내 카드(views/situations.ejs)의 guide 값과 연결된다.
// - 네이버 블로그 글을 검색이 잘 되도록 다시 쓴 글이다. 블로그 원문은 그대로 둔다 (사용자 결정 2026-12-16).
// - body 규칙: ▌소제목 → h2, ①~⑩ 줄 → h3, ✔·- 줄 → 목록, 1) 줄 → 번호 목록, > → 인용, [표] 다음 | 행 → 표(첫 행 머리글),
//   {{조문·판례}} → 파란 굵게, !!꼭 기억할 말!! → 주황 굵게, [글자](주소) → 링크. 첫 !!…!! 문단은 첫머리 강조 문단이 된다.
// - 자주 묻는 질문은 faqs에 따로 둔다 (본문 아래 접이식 + 검색엔진용 FAQPage 구조화 데이터).
// - 글마다: slug(주소), title, description(검색 설명), date, blogUrl·blogTitle(원래 네이버 블로그 글 — 글 위·아래에 링크),
//   card{q,a}(상황별 안내 화면의 카드), body, faqs, recommend(상담 권유 대상), services(관련 서비스 페이지), related(블로그 글, 선택)

// 단계별 파일(lib/situation-guides/*.js)에 글이 있고, 상황별 안내 화면의 순서도 이 순서를 따른다.
const GROUPS = [
    { id: 'before', name: '출원 전', lead: '공개하기 전, 무엇을 어떤 권리로 지킬지 정하는 단계입니다.' },
    { id: 'exam', name: '심사 중', lead: '출원 뒤 심사관의 의견에 대응하고, 필요하면 심사를 앞당깁니다.' },
    { id: 'after', name: '등록 후', lead: '등록은 끝이 아니라 권리를 쓰기 시작하는 때입니다.' },
    { id: 'dispute', name: '분쟁', lead: '경고장을 받았거나 보냈어야 할 때, 바로 답하기 전에 확인할 것들입니다.' },
    { id: 'money', name: '자금·창업', lead: '특허를 사업 자금과 지원사업에 연결하는 방법입니다.' }
];
const GUIDES = GROUPS.flatMap(gr => require('./situation-guides/' + gr.id).map(g => ({ ...g, group: gr.id, groupName: gr.name })));

const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// 한 줄 안의 링크·강조 (먼저 글자를 이스케이프한 뒤 표시를 바꿈)
function inline(t) {
    let h = esc(t);
    h = h.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (m, txt, url) => {
        const internal = url.startsWith('https://www.unicpat.com');
        return `<a href="${internal ? url.replace('https://www.unicpat.com', '') || '/' : url}"${internal ? '' : ' target="_blank" rel="noopener"'}>${txt}</a>`;
    });
    h = h.replace(/\{\{(.+?)\}\}/g, '<strong class="sg-law">$1</strong>');
    h = h.replace(/!!(.+?)!!/g, '<strong>$1</strong>');
    return h;
}

// body 글 → HTML
function renderBody(text) {
    const lines = String(text).replace(/\r/g, '').split('\n');
    const out = [];
    let para = [];
    let leadDone = false;
    const flush = () => {
        if (!para.length) return;
        const html = para.map(inline).join('<br>');
        const lead = !leadDone && para[0].startsWith('!!');
        leadDone = true;
        out.push(lead ? `<p class="lead">${html}</p>` : `<p>${html}</p>`);
        para = [];
    };
    for (let i = 0; i < lines.length; i++) {
        const t = lines[i].trim();
        if (!t) { flush(); continue; }
        const take = re => { const items = [t]; while (i + 1 < lines.length && re.test(lines[i + 1].trim())) items.push(lines[++i].trim()); return items; };
        if (t.startsWith('▌')) { flush(); out.push(`<h2>${inline(t.slice(1).trim())}</h2>`); continue; }
        if (/^[①-⑩]\s/.test(t)) { flush(); out.push(`<h3>${inline(t)}</h3>`); continue; }
        if (t === '[표]') {
            flush();
            const rows = [];
            while (i + 1 < lines.length && lines[i + 1].trim().startsWith('|')) rows.push(lines[++i].trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
            const [head, ...rest] = rows;
            const one = head.length === 1;
            out.push(`<div class="sg-table"><table${one ? ' class="sg-quote"' : ''}><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead>`
                + `<tbody>${rest.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
            continue;
        }
        if (t.startsWith('> ')) { flush(); out.push(`<blockquote>${take(/^> /).map(x => inline(x.slice(2))).join('<br>')}</blockquote>`); continue; }
        if (t.startsWith('✔ ')) { flush(); out.push(`<ul class="sg-check">${take(/^✔ /).map(x => `<li>${inline(x.slice(2))}</li>`).join('')}</ul>`); continue; }
        if (t.startsWith('- ')) { flush(); out.push(`<ul>${take(/^- /).map(x => `<li>${inline(x.slice(2))}</li>`).join('')}</ul>`); continue; }
        if (/^\d\)\s/.test(t)) { flush(); out.push(`<ol>${take(/^\d\)\s/).map(x => `<li>${inline(x.replace(/^\d\)\s/, ''))}</li>`).join('')}</ol>`); continue; }
        if (t.startsWith('→ ')) { flush(); out.push(`<p class="sg-arrow">${inline(t)}</p>`); continue; }
        para.push(t);
    }
    flush();
    return out.join('\n');
}

const bySlug = slug => GUIDES.find(g => g.slug === slug);

module.exports = { GROUPS, GUIDES, bySlug, renderBody };
