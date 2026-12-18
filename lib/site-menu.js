// 사이트 공통 메뉴 (머리말·모바일 메뉴·꼬리말·서브페이지 상단 탭이 함께 씀)
// external: 바깥 사이트(새 창으로 열림) · koOnly: 영어 화면에서는 숨김 · anchor: 같은 페이지 안의 위치(현재 메뉴 판단에서 제외)
// 영어 화면: 정부지원사업·뉴스레터·인천 상담·블로그 가기는 숨김 (koOnly)
// 2026-12-16 메뉴 개편: 소개 → 업무 분야 → 상황별 안내 → 등록 사례 → 칼럼·소식 → 정부지원사업 → 비용·상담
module.exports = [
    {
        key: 'about', ko: '유니크 소개', en: 'About Unic', tag: 'About Unic', banner: '/images/redesign/about.webp',
        items: [
            { ko: '대표 변리사 인사', en: 'Greeting', href: '/about' },
            { ko: '구성원', en: 'Our Team', href: '/about#team', anchor: true },
            { ko: '일하는 원칙', en: 'How We Work', href: '/about#principles', anchor: true },
            { ko: '걸어온 길', en: 'Our Journey', href: '/about#history', anchor: true },
            { ko: '찾아오시는 길', en: 'Location', href: '/location' }
        ]
    },
    {
        key: 'service', ko: '업무 분야', en: 'Services', tag: 'IP Services', banner: '/images/redesign/services.webp',
        items: [
            { ko: '특허/실용신안 출원', en: 'Patent / Utility Model', href: '/patent', hidden: true }, // 메뉴엔 안 보임(페이지는 유지)
            { ko: '상표 출원/등록', en: 'Trademark', href: '/trademark', hidden: true },
            { ko: '디자인 출원/등록', en: 'Design', href: '/design', hidden: true },
            { ko: '창업·스타트업 서비스', en: 'Startups', href: '/startup' },
            { ko: 'IP 분쟁 대응', en: 'IP Disputes', href: '/dispute-transfer' },
            { ko: '인천 지역 상담', en: 'Incheon', href: '/incheon', koOnly: true }
        ]
    },
    {
        key: 'situations', ko: '상황별 안내', en: 'Your Situation', tag: 'Your Situation', banner: '/images/redesign/column.webp',
        items: [
            { ko: '전체 보기', en: 'All Situations', href: '/situations' },
            { ko: '출원 전', en: 'Before Filing', href: '/situations#before', anchor: true },
            { ko: '심사 중', en: 'During Examination', href: '/situations#exam', anchor: true },
            { ko: '등록 후', en: 'After Registration', href: '/situations#after', anchor: true },
            { ko: '분쟁', en: 'Disputes', href: '/situations#dispute', anchor: true },
            { ko: '자금·창업', en: 'Funding', href: '/situations#money', anchor: true }
        ]
    },
    {
        key: 'cases', ko: '등록 사례', en: 'Cases', tag: 'Cases', banner: '/images/redesign/contact.webp',
        items: [
            { ko: '등록 사례', en: 'Registered Cases', href: '/cases' },
            { ko: '고객 후기', en: 'Client Reviews', href: '/cases#reviews', anchor: true }
        ]
    },
    {
        key: 'column', ko: '칼럼·소식', en: 'Columns', tag: 'IP Insights', banner: '/images/redesign/column.webp',
        items: [
            { ko: '전체 칼럼', en: 'All Columns', href: '/column' },
            { ko: '지식재산 전략', en: 'IP Strategy', href: '/column/strategy' },
            { ko: '특허 출원', en: 'Patent Application', href: '/column/patent' },
            { ko: '상표/디자인 출원', en: 'Trademark / Design', href: '/column/trademark' },
            { ko: '뉴스레터', href: '/newsletter', koOnly: true },
            { ko: '유니크 블로그 가기', href: 'https://blog.naver.com/unicpat', external: true, koOnly: true }
        ]
    },
    {
        key: 'gov', ko: '정부지원사업', en: 'Gov. Support', tag: 'Gov. Support', banner: '/images/redesign/gov.webp', koOnly: true,
        items: [
            { ko: '신청 가능한 사업', href: '/gov-support' },
            { ko: '기관별 지원사업', href: '/gov-support#programs', anchor: true },
            { ko: '국가 R&D 특허 컨설팅', href: '/gov-support#rnd', anchor: true }
        ]
    },
    {
        key: 'contact', ko: '비용·상담', en: 'Fees & Contact', tag: 'Contact', banner: '/images/redesign/contact.webp',
        items: [
            { ko: '비용 안내', en: 'Fees', href: '/price' },
            { ko: '상담 신청', en: 'Consultation', href: '/contact' }
        ]
    }
];
