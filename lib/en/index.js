// 영어 화면용 번역 데이터 (상황별 안내 · 등록 사례 · 사례 상세)
// - 한국어 원본은 lib/situation-guides/*.js, lib/cases.js, lib/case-details.js 이고, 이 폴더의 같은 이름 파일이 영어판이다.
// - 한국어 글을 고치거나 새로 쓰면 영어 파일에도 같은 slug로 넣어야 영어 주소(/en/...)가 열린다. 없으면 한국어 주소로 보낸다.
// - 영어 화면에서는 네이버 블로그 링크(원문 보기·관련 블로그 글)를 보여 주지 않는다 (사용자 결정 2026-12-16).
// 상황별 안내: lib/en/situation-guides/<단계>.js (slug → 영어 글), 사례 카드·후기: cases.js, 사례 상세: case-details.js
const SG = Object.assign({}, ...['before', 'exam', 'after', 'dispute', 'money'].map(id => safe(() => require('./situation-guides/' + id), {})));
const CS = safe(() => require('./cases'), { cases: [], reviews: [] });
const CD = safe(() => require('./case-details'), {});

function safe(fn, fallback) { try { return fn(); } catch (e) { return fallback; } }

const GROUPS_EN = {
    before: { name: 'Before Filing', lead: 'Before you disclose anything, decide what to protect and with which right.' },
    exam: { name: 'During Examination', lead: 'After filing, respond to the examiner and, if needed, speed up the examination.' },
    after: { name: 'After Registration', lead: 'Registration is not the end. It is when you start using your right.' },
    dispute: { name: 'Disputes', lead: 'When you have received, or should have sent, a warning letter, check these points before you reply.' },
    money: { name: 'Funding & Startups', lead: 'How to use your patents to raise funding for your business.' }
};

const groupsEn = groups => groups.map(g => ({ ...g, ...(GROUPS_EN[g.id] || {}) }));

// 상황별 안내 글 하나 → 영어 (번역이 없으면 null)
function guideEn(g) {
    const e = SG[g.slug];
    if (!e) return null;
    return { ...g, ...e, groupName: (GROUPS_EN[g.group] || {}).name || g.groupName, blogUrl: null, blogTitle: null, related: [] };
}
const hasGuideEn = slug => !!SG[slug];

// 사례 카드 하나 → 영어 (블로그로 가는 링크는 뺌)
function caseEn(c) {
    const e = CS.cases.find(x => x.key === (c.slug || c.title));
    const link = c.link && /^https?:/.test(c.link) ? null : c.link;
    if (!e) return { ...c, kindKo: c.kind, link };
    const { key, ...rest } = e;
    return { ...c, ...rest, kindKo: c.kind, link };
}
const reviewsEn = reviews => reviews.map((r, i) => ({ ...r, ...(CS.reviews[i] || {}) }));

// 사례 상세 → 영어 (번역이 없으면 null)
function detailEn(slug, d) {
    const e = CD[slug];
    if (!e) return null;
    return { ...d, ...e, related: [] };
}

// 사이트맵: 영어판이 있는 상황별 안내·사례 글 주소인지
function hasEnArticle(path) {
    const m = path.match(/^\/(situations|cases)\/([a-z0-9-]+)$/);
    return !!m && !!(m[1] === 'situations' ? SG[m[2]] : CD[m[2]]);
}

module.exports = { hasEnArticle, GROUPS_EN, groupsEn, guideEn, hasGuideEn, caseEn, reviewsEn, detailEn };
