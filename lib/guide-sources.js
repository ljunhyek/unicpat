// 상황별 안내 글의 근거 법령·판례·공식 자료 (글 아래 '근거 법령·공식 자료' 칸 + 검색엔진용 citation)
// - 본문에 나온 조문·판례와 본문 내용에 직접 해당하는 조문만 넣는다. 조문 제목은 국가법령정보센터에서 확인함 (2026-12-17).
// - 법령 주소는 국가법령정보센터 한글주소(/법령/법이름/제N조), 판례는 /판례/(사건번호) 형식.
// - 대법원 97후1610 판결은 국가법령정보센터에 없어 넣지 않음.
const LAW = 'https://www.law.go.kr';
const lawEn = { '특허법': 'Patent Act', '상표법': 'Trademark Act', '디자인보호법': 'Design Protection Act', '발명진흥법': 'Invention Promotion Act', '중소기업기본법': 'Framework Act on Small and Medium Enterprises' };

// 조문: law('특허법', '제30조', '공지 등이 되지 아니한 발명으로 보는 경우')
function law(name, art, heading) {
    const artEn = art.replace(/^제(\d+)조(?:의(\d+))?$/, (m, n, s) => `Article ${n}${s ? '-' + s : ''}`);
    return {
        ko: `${name} ${art}(${heading})`,
        en: `${lawEn[name]} ${artEn} (Korean)`,
        url: encodeURI(`${LAW}/법령/${name}/${art}`),
        type: 'Legislation'
    };
}
// 판례: caseLaw('대법원 2009. 9. 10. 선고 2007후3356 판결', '2007후3356', 'Supreme Court Decision 2007Hu3356 (Sep 10, 2009)')
function caseLaw(ko, no, en) {
    return { ko, en: `${en} (Korean)`, url: encodeURI(`${LAW}/판례/(${no})`), type: 'CreativeWork' };
}
const site = (ko, en, url) => ({ ko, en, url, type: 'WebSite' });

const SOURCES = {
    'patent-search-kipris': [
        site('키프리스(KIPRIS) 특허정보검색서비스 — 한국특허정보원', 'KIPRIS patent information search (Korea Institute of Patent Information)', 'https://www.kipris.or.kr/'),
        law('특허법', '제29조', '특허요건')
    ],
    'design-registration-before-launch': [
        law('디자인보호법', '제2조', '정의'),
        law('디자인보호법', '제43조', '비밀디자인')
    ],
    'patent-grace-period': [
        law('특허법', '제30조', '공지 등이 되지 아니한 발명으로 보는 경우')
    ],
    'design-novelty-exception': [
        law('디자인보호법', '제36조', '신규성 상실의 예외')
    ],
    'provisional-patent-application': [
        law('특허법', '제42조의2', '특허출원일 등')
    ],
    'inventive-step-rejection': [
        law('특허법', '제29조', '특허요건'),
        caseLaw('대법원 2007. 9. 6. 선고 2005후3284 판결', '2005후3284', 'Supreme Court Decision 2005Hu3284 (Sep 6, 2007)')
    ],
    'fast-track-examination': [
        law('특허법', '제61조', '우선심사'),
        law('상표법', '제53조', '심사의 순위 및 우선심사')
    ],
    'domestic-priority-improvement': [
        law('특허법', '제55조', '특허출원 등을 기초로 한 우선권 주장')
    ],
    'check-claims-before-patent-fee': [
        law('특허법', '제79조', '특허료'),
        law('특허법', '제87조', '특허권의 설정등록 및 등록공고'),
        law('특허법', '제29조', '특허요건'),
        law('특허법', '제97조', '특허발명의 보호범위')
    ],
    'missed-patent-annual-fee': [
        law('특허법', '제81조', '특허료의 추가납부 등'),
        law('특허법', '제81조의3', '특허료의 추가납부 또는 보전에 의한 특허출원과 특허권의 회복 등')
    ],
    'patent-claim-scope': [
        law('특허법', '제97조', '특허발명의 보호범위')
    ],
    'trademark-warning-letter': [
        law('상표법', '제99조', '선사용에 따른 상표를 계속 사용할 권리'),
        caseLaw('대법원 1997. 2. 14. 선고 96도1424 판결', '96도1424', 'Supreme Court Decision 96Do1424 (Feb 14, 1997)')
    ],
    'employee-filed-company-invention': [
        law('특허법', '제33조', '특허를 받을 수 있는 자'),
        law('특허법', '제133조', '특허의 무효심판'),
        law('발명진흥법', '제10조', '직무발명'),
        law('발명진흥법', '제13조', '직무발명의 권리승계')
    ],
    'indirect-patent-infringement': [
        law('특허법', '제97조', '특허발명의 보호범위'),
        law('특허법', '제127조', '침해로 보는 행위'),
        caseLaw('대법원 2009. 9. 10. 선고 2007후3356 판결', '2007후3356', 'Supreme Court Decision 2007Hu3356 (Sep 10, 2009)'),
        caseLaw('대법원 2001. 1. 30. 선고 98후2580 판결', '98후2580', 'Supreme Court Decision 98Hu2580 (Jan 30, 2001)'),
        caseLaw('대법원 2002. 11. 8. 선고 2000다27602 판결', '2000다27602', 'Supreme Court Decision 2000Da27602 (Nov 8, 2002)')
    ],
    'kibo-patent-financing': [
        site('기술보증기금 누리집', 'Korea Technology Finance Corporation (KIBO), official site', 'https://www.kibo.or.kr/')
    ],
    'incheon-filing-cost-support': [
        law('중소기업기본법', '제2조', '중소기업자의 범위')
    ],
    'bm-patent-app-platform': [
        law('특허법', '제2조', '정의'),
        law('특허법', '제29조', '특허요건'),
        law('특허법', '제42조', '특허출원')
    ],
    'employee-invention-policy': [
        law('발명진흥법', '제2조', '정의'),
        law('발명진흥법', '제10조', '직무발명'),
        law('발명진흥법', '제12조', '직무발명 완성사의 신고'),
        law('발명진흥법', '제13조', '직무발명의 권리승계'),
        law('발명진흥법', '제15조', '보상'),
        law('특허법', '제33조', '특허를 받을 수 있는 자'),
        law('특허법', '제100조', '전용실시권'),
        law('특허법', '제101조', '전용실시권의 설정등록'),
        caseLaw('대법원 2017. 1. 25. 선고 2014다220347 판결', '2014다220347', 'Supreme Court Decision 2014Da220347 (Jan 25, 2017)')
    ],
    'trademark-invalidation-import': [
        law('상표법', '제34조', '상표등록의 요건'),
        law('상표법', '제117조', '상표등록의 무효심판'),
        caseLaw('대법원 2013. 5. 9. 선고 2011후3896 판결', '2011후3896', 'Supreme Court Decision 2011Hu3896 (May 9, 2013)')
    ],
    'trademark-non-use-cancellation': [
        law('상표법', '제119조', '상표등록의 취소심판'),
        caseLaw('대법원 1995. 12. 26. 선고 95후651 판결', '95후651', 'Supreme Court Decision 95Hu651 (Dec 26, 1995)')
    ]
};

const sourcesFor = slug => SOURCES[slug] || [];

module.exports = { SOURCES, sourcesFor };
