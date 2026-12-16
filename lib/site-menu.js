// 사이트 공통 메뉴 (머리말·모바일 메뉴·꼬리말·서브페이지 상단 탭이 함께 씀)
// koOnly: 영어 화면에서는 숨김
module.exports = [
    {
        key: 'about', ko: '유니크 소개', en: 'About Unique', tag: 'About Unic', banner: '/images/redesign/about.webp',
        items: [
            { ko: '대표 변리사 인사', en: 'Greeting', href: '/about' },
            { ko: '구성원', en: 'Our Team', href: '/about#team', anchor: true },
            { ko: '일하는 원칙', en: 'How We Work', href: '/about#principles', anchor: true },
            { ko: '걸어온 길', en: 'Our Journey', href: '/about#history', anchor: true }
        ]
    },
    {
        key: 'service', ko: '서비스 안내', en: 'Services', tag: 'IP Services', banner: '/images/redesign/services.webp',
        items: [
            { ko: '특허/실용신안 출원', en: 'Patent / Utility Model', href: '/patent' },
            { ko: '상표 출원/등록', en: 'Trademark', href: '/trademark' },
            { ko: '디자인 출원/등록', en: 'Design', href: '/design' },
            { ko: '창업·스타트업 서비스', en: 'Startups', href: '/startup' },
            { ko: 'IP 분쟁 대응', en: 'IP Disputes', href: '/dispute-transfer' },
            { ko: '등록 사례', href: '/cases', koOnly: true },
            { ko: '상황별 안내', href: '/situations', koOnly: true },
            { ko: '비용 안내', en: 'Fees', href: '/price' },
            { ko: '인천 지역 상담', en: 'Incheon', href: '/incheon', koOnly: true }
        ]
    },
    {
        key: 'column', ko: '유니크 칼럼', en: 'Unique Column', tag: 'IP Insights', banner: '/images/redesign/column.webp',
        items: [
            { ko: '전체 칼럼', en: 'All Columns', href: '/column' },
            { ko: '지식재산 전략', en: 'IP Strategy', href: '/column/strategy' },
            { ko: '특허 출원', en: 'Patent Application', href: '/column/patent' },
            { ko: '상표/디자인 출원', en: 'Trademark / Design', href: '/column/trademark' }
        ]
    },
    {
        key: 'newsletter', ko: '뉴스레터', en: 'Newsletter', tag: 'Newsletter', banner: '/images/redesign/newsletter.webp', koOnly: true,
        items: [
            { ko: '발행 목록', href: '/newsletter' },
            { ko: '구독 신청', href: '/newsletter#subscribe', anchor: true }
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
        key: 'contact', ko: '상담·위치 안내', en: 'Contact', tag: 'Contact', banner: '/images/redesign/contact.webp',
        items: [
            { ko: '상담 신청', en: 'Consultation', href: '/contact' },
            { ko: '찾아오시는 길', en: 'Location', href: '/location' }
        ]
    }
];
