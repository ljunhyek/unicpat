// 등록 사례 · 고객 후기 (메인 화면과 /cases 페이지가 함께 씀)
// slug 가 있으면 '자세히 보기'가 /cases/:slug 상세 글(lib/case-details.js)로 이어집니다.
// hideOnHome: true 면 메인 화면에는 나오지 않고 /cases 에만 나옵니다.
// regNo(등록번호)·period(걸린 기간)는 비워 두면 화면에 나오지 않습니다. 확인되면 채워 넣으세요.
// 내용은 사이트의 특허·상표 페이지와 블로그에 이미 실린 사례에서 가져왔습니다.
const B = n => 'https://blog.naver.com/unicpat/' + n;

const CASES = [
    {
        kind: '특허', field: '소프트웨어 · 무인매장',
        title: '전자공학을 몰라도, 무인매장 아이디어를 특허로',
        problem: 'SW 개발자 출신이라 하드웨어·전자공학 지식이 부족해 무인매장 아이디어를 특허 문서로 풀어내기 어려움',
        solve: '성인 인증, 냉동·냉장 무인 판매, 셀프 결제, 키오스크 아이디어를 각각 기술 구성으로 정리해 따로 출원',
        result: '특허 3건 · 실용신안 1건 등록',
        regNo: '', period: '2019~2021년 출원, 2020~2023년 등록', slug: 'unmanned-store', link: '/patent'
    },
    {
        kind: '특허', field: '환경 분석 · 측정장치',
        title: '출원 1건으로 특허와 실용신안을 함께',
        problem: '미세플라스틱 측정용 장치가 구조는 단순해 장치 자체로는 특허가 어려워 보임',
        solve: '관 크기별 정밀도 실험값을 명세서에 담고, 거절된 장치 청구항은 분할해 실용신안으로 변경',
        result: '분석방법은 특허, 분리장치는 실용신안으로 모두 등록',
        regNo: '', period: '2023년 10월 출원', slug: 'microplastic-patent-utility', link: B('223869299848')
    },
    {
        kind: '특허', field: '건축 · 방화문',
        title: '불길이 세 번 꺾이는 방화문, 9개월 만에 특허',
        problem: '불이 나면 열풍이 문을 밀어 문틀과 문짝 사이 틈으로 불길이 번짐',
        solve: '문틀과 문짝이 갈고리처럼 맞물려 세 개의 화염 통로를 만드는 구조를 청구항의 핵심으로 작성',
        result: '출원 9개월 만에 특허 등록',
        regNo: '', period: '2020년 3월 출원, 12월 등록', slug: 'fire-door-hook-patent', link: '/patent'
    },
    {
        kind: '특허', field: '기능성 식품 · 대학 연구',
        title: '밥 지을 때 넣는 티백, 대학 연구를 특허로',
        problem: '몸에 좋은 재료를 섞었다는 것만으로는 조성물 특허를 받기 어려움',
        solve: '항산화·노화 지연 실험 결과를 명세서 중심에 두고, 조성물과 밥짓기용 티백을 함께 청구',
        result: '특허 등록',
        regNo: '', period: '2020년 4월 출원, 2022년 7월 등록', slug: 'rice-teabag-composition-patent', link: '/patent'
    },
    {
        kind: '상표', field: '건강기능식품',
        title: '‘천수삼’ 브랜드를 여섯 개 상표로 지키다',
        problem: '인삼·홍삼 건강기능식품 브랜드를 출시하면서 이름과 확장 제품명까지 지켜야 했음',
        solve: '‘천수삼’, ‘천수삼플러스’, 회사명을 붙인 이름을 묶어 지정상품을 구체적으로 적어 함께 출원',
        result: '6건 모두 상표 등록',
        regNo: '', period: '2023년 12월 출원, 2025년 등록', slug: 'cheonsusam-trademark', link: B('223865569147')
    },
    {
        kind: '상표', field: '농산물 · 지역 브랜드',
        title: '지역 이름이 들어간 농산물 브랜드, 이렇게 등록했다',
        problem: '지역 이름 + 상품 이름만으로는 상표 등록이 어려움',
        solve: '산지의 모습을 담은 표현을 더해 하나의 브랜드로 만들고, 오이 상품과 판매 서비스를 함께 지정',
        result: '‘이슬 먹은 배방 노지 오이’ 상표 등록, 10년 넘게 유지',
        regNo: '', period: '2013년 11월 출원, 2014년 7월 등록', slug: 'baebang-cucumber-trademark', link: '/trademark'
    },
    {
        kind: '상표', field: '반려동물 장례 서비스',
        title: '반려동물과의 마지막 인사, ‘배웅’을 서비스표로',
        problem: '장례 서비스 이름을 지키고 싶지만 서비스도 상표가 되는지 막막함',
        solve: '장례·화장·유골함 관리부터 넓혀 갈 서비스까지 서비스업으로 빠짐없이 지정',
        result: '‘배웅’ 상표 등록',
        regNo: '', period: '2024년 11월 출원, 2025년 12월 등록', slug: 'baeung-pet-funeral-trademark', link: '/trademark'
    },
    {
        kind: '디자인', field: '생활용품 · 와인 액세서리',
        title: '와인 방울을 잡아 주는 링, 모양 그대로 디자인권으로',
        problem: '와인을 따르고 나면 병 입구에 남은 방울이 병을 타고 흘러내림',
        solve: '병목에 감아 자석으로 고정하고 안쪽 스웨이드가 방울을 흡수하는 제품의 형상과 모양을 도면으로 정리해 출원',
        result: '디자인 등록',
        regNo: '', period: '2023년 2월 출원, 같은 해 12월 등록', slug: 'wine-drip-ring-design', link: B('224502321604')
    },
    {
        kind: '디자인', field: '생활 가전 · 손난로',
        title: '둘로 나뉘고 하트가 되는 손난로, 3개월 만에 디자인 등록',
        problem: '나뉘고 돌아가며 모양이 바뀌는 제품이라 도면 한 벌로는 특징을 다 보여 주기 어려움',
        solve: '기본 모습은 일곱 방향 도면, 하트·분리된 모습은 참고 도면으로 함께 제출',
        result: '디자인 등록',
        regNo: '', period: '2025년 9월 출원, 12월 등록', slug: 'hand-warmer-powerbank-design', link: B('224502321604')
    },
    {
        kind: '디자인', field: '반려동물 용품 · 칫솔',
        title: '반려동물 입에 맞춘 칫솔모, 모양으로 지키다',
        problem: '흔한 칫솔이라 디자인 등록이 될지 확신하기 어려움',
        solve: '앞뒤로 폭과 길이가 다른 칫솔모 모양을 핵심으로 삼고, 칫솔모 확대 도면을 따로 준비',
        result: '디자인 등록',
        regNo: '', period: '2024년 1월 출원, 12월 등록', slug: 'pet-toothbrush-design', link: B('224242538008')
    },
    {
        kind: '실용신안·디자인', field: '통신 설비 · 설치 부품',
        title: '작은 설치 부품, 실용신안과 디자인으로 이중 보호',
        problem: '구조가 단순한 현장 설치 부품이라 따라 만들기 쉬움',
        solve: '벽에 고정하는 구조는 실용신안으로, 분배기를 잡는 클램프 모양은 디자인으로 나눠 출원',
        result: '실용신안 · 디자인 모두 등록',
        regNo: '', period: '2025년 7월·8월 등록', slug: 'telecom-clamp-utility-design', link: B('223867306108')
    },
    {
        kind: '특허', field: '수질 분석 · 특허 분쟁',
        title: '10년 뒤 나타난 경쟁사, 잘 쓴 특허 한 건이 지켜냈다',
        problem: '등록 10여 년 뒤 경쟁사가 비슷한 제품을 내고 무효심판으로 맞섬',
        solve: '출원 때 명세서에 적어 둔 반응 조건과 실시예로 무효 주장을 반박',
        result: '심판·특허법원 모두 승소, 합의금 4억 원',
        regNo: '', period: '2011년 등록, 2024년 판결', slug: 'toc-sensor-patent-dispute', link: B('223835115023')
    },
    {
        kind: '특허', field: '건설 인허가 · 소프트웨어',
        title: '수개월 걸리던 인허가 서류, 소프트웨어 특허로',
        problem: '방대한 소스 코드와 데이터베이스뿐이라 무엇을 특허로 할지 막막함',
        solve: '대표와 함께 핵심 알고리즘을 순서도로 뽑고, 거절이유의 선행 특허와 차이를 설명',
        result: '특허 2건 등록',
        regNo: '', period: '2017~2018년 출원, 2018년 6월 등록', slug: 'construction-permit-software', link: B('221513317397')
    },
    {
        kind: '특허', field: '발명 · 창업',
        title: '두 번 “불가능”하다던 발명, 등록까지',
        problem: '다른 곳에서 두 번이나 특허로는 불가능한 발명이라는 말을 들음',
        solve: '등록 가능성을 다시 검토하고, 차별점을 살려 함께 명세서를 만듦',
        result: '특허 등록 후 사업 시작',
        hideOnHome: true, regNo: '', period: '', link: '/patent'
    },
    {
        kind: '사업화', field: '특허 현금화',
        title: '대표자 명의 특허를 법인 자산으로',
        problem: '대표자 개인 명의로 등록한 특허 6건을 회사 자산으로 쓰지 못함',
        solve: '특허 감정평가를 거쳐 법인으로 이전하는 절차를 진행',
        result: '등록특허 4건 감정평가 후 법인 이전, 대표자에게 정당하게 대금 지급',
        hideOnHome: true, regNo: '', period: '', link: B('223832757004')
    }
];

const REVIEWS = [
    { quote: '다른 곳에서 두 번이나 특허로는 불가능한 발명품이라는 말을 들었던 저에게 이준혁 변리사님은 가능성이 있어 보인다며 함께 만들어 보자 해 주셨어요. 덕분에 발명 특허도 등록하고 사업도 시작하게 되었어요.', who: '포기했던 발명의 부활 · 특허 고객' },
    { quote: 'SW 개발자 출신이고 전자공학 지식이 부족한 저에게 무인매장용 다양한 아이디어를 특허화하는 데 유니크 특허사무소에 의뢰하여 특허 등록을 완료하였습니다.', who: 'SW 개발자 출신 대표 · 특허 고객' }
];

module.exports = { CASES, REVIEWS };
