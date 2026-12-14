// server.js
const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');

// .env 파일 로드
dotenv.config();

// 라우터 가져오기
const pageRoutes = require('./routes/pages');
const adminRoutes = require('./routes/admin');
const cronRoutes = require('./routes/cron');
const webhookRoutes = require('./routes/webhooks');
const { recordPageView } = require('./lib/analytics');
const { addCacheTag, dangerouslyDeleteByTag, waitUntil } = require('@vercel/functions');
const { hasEnPage, enPath, localizeLinks } = require('./lib/i18n');

const app = express();
const PORT = process.env.PORT || 3000;

// EJS를 뷰 엔진으로 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
// 머리말·꼬리말·서브페이지 상단이 함께 쓰는 메뉴
app.locals.siteMenu = require('./lib/site-menu');

// 대표 주소: www.unicpat.com (unicpat.com으로 들어오면 같은 경로로 이동 — 검색엔진이 한 사이트로 인식하도록)
const SITE_URL = (process.env.SITE_URL || 'https://www.unicpat.com').replace(/\/$/, '');
app.use((req, res, next) => {
    if (req.hostname === 'unicpat.com') return res.redirect(301, `${SITE_URL}${req.originalUrl}`);

    // 언어: /en/... 주소는 영어, 그 밖은 한국어 (lib/i18n.js)
    // 영어 주소는 /en을 떼고 같은 라우트로 처리. 영어 번역이 없는 페이지는 한국어 주소로 보냄
    const qAt = req.url.indexOf('?');
    const query = qAt >= 0 ? req.url.slice(qAt) : '';
    const enMatch = req.path.match(/^\/en(\/.*)?$/);
    let lang = 'ko';
    if (enMatch) {
        const koPath = (enMatch[1] || '/').replace(/(.)\/$/, '$1');
        if (!hasEnPage(koPath)) return res.redirect(302, koPath + query);
        req.url = koPath + query;
        lang = 'en';
        // 영어 화면의 사이트 안 링크를 영어 주소로
        const render = res.render.bind(res);
        res.render = (view, opts, cb) => {
            if (typeof opts === 'function') { cb = opts; opts = {}; }
            render(view, opts, (err, html) => {
                if (err) return cb ? cb(err) : next(err);
                html = localizeLinks(html);
                cb ? cb(null, html) : res.send(html);
            });
        };
    }
    const pagePath = req.path.replace(/(.)\/$/, '$1');
    res.locals.lang = lang;
    res.locals.pagePath = pagePath;
    res.locals.canonicalUrl = SITE_URL + (lang === 'en' ? enPath(pagePath) : pagePath);
    // 한국어·영어 주소 짝 (hreflang 표시와 언어 전환 버튼). 칼럼 글에 영어 글이 없으면 글 페이지에서 en을 지움
    res.locals.langUrls = { ko: pagePath, en: hasEnPage(pagePath) ? enPath(pagePath) : null };
    res.locals.siteUrl = SITE_URL;
    // 구글 서치콘솔 / 네이버 서치어드바이저 'HTML 태그' 소유 확인 값 (Vercel 환경 변수에 넣으면 모든 페이지에 표시)
    res.locals.googleVerification = process.env.GOOGLE_SITE_VERIFICATION || '';
    res.locals.naverVerification = process.env.NAVER_SITE_VERIFICATION || '';
    next();
});

// 공개 페이지 HTML을 Vercel CDN에 보관 → 같은 페이지를 다시 요청해도 서버 함수가 다시 만들지 않음
// (Fast Origin Transfer·함수 실행 횟수 절약. 로봇이 같은 페이지를 반복해 가져가도 CDN에서 나감)
// - 관리자 화면에서 무엇이든 저장하면(아래 purgePages) 보관분을 지우므로 바로 반영됨
// - 그 밖의 변경(직접 DB 수정 등)은 늦어도 PAGE_CACHE_SECONDS 뒤 반영
// - 정상(200)·없는 페이지(404) 응답만 보관. 라우트가 직접 Cache-Control을 정했거나 쿠키를 심는 응답은 그대로 둠
// - 방문 통계는 페이지 대신 /js/pv.js → /api/pv 로 기록 (lib/analytics.js)
const PAGE_CACHE_SECONDS = 3600;
const PAGE_CACHE = `public, max-age=0, s-maxage=${PAGE_CACHE_SECONDS}, stale-while-revalidate=86400`;
const PAGE_CACHE_TAG = 'pages';
const NO_PAGE_CACHE_RE = /^\/(admin|api|unsubscribe|set-lang|nl)(\/|$)/;
// 보관한 페이지에 'pages' 꼬리표를 붙임 (관리자 저장 때 한꺼번에 지우기 위함). 실패해도 페이지는 그대로 보냄
// (응답 머리글을 쓰는 중에 부르면 오류가 나므로 요청 처음에 붙임. 꼬리표는 CDN에 보관되는 응답에만 의미가 있음)
function tagPageCache(res) {
    try {
        Promise.resolve(addCacheTag(PAGE_CACHE_TAG)).catch(err => console.error('Page cache tag error:', err && err.message));
        res.setHeader('X-Page-Tag', 'ok');
    } catch (err) {
        console.error('Page cache tag error:', err && err.message);
        res.setHeader('X-Page-Tag', 'failed: ' + String(err && err.message).replace(/[^\x20-\x7e]/g, '').slice(0, 120));
    }
}
app.use((req, res, next) => {
    if ((req.method !== 'GET' && req.method !== 'HEAD') || NO_PAGE_CACHE_RE.test(req.originalUrl)) return next();
    tagPageCache(res);
    const writeHead = res.writeHead;
    res.writeHead = function (...args) {
        const status = typeof args[0] === 'number' ? args[0] : res.statusCode;
        if ((status === 200 || status === 404) && !res.getHeader('Cache-Control') && !res.getHeader('Set-Cookie')) {
            res.setHeader('Cache-Control', PAGE_CACHE);
        }
        return writeHead.apply(this, args);
    };
    next();
});

// 관리자 화면·예약 작업에서 내용을 바꾸면(GET 이외 요청 성공, 예약 작업 실행) CDN에 보관한 페이지를 지움
function purgePages(req, res, next) {
    res.on('finish', () => {
        const changed = req.baseUrl === '/api/cron' || req.method !== 'GET';
        if (changed && res.statusCode < 400) {
            try {
                waitUntil(Promise.resolve(dangerouslyDeleteByTag(PAGE_CACHE_TAG)).catch(err => console.error('Page cache purge error:', err && err.message)));
            } catch (err) {
                console.error('Page cache purge error:', err && err.message);
            }
        }
    });
    next();
}

// 정적 파일 (CSS, JS, 이미지)을 제공하기 위한 미들웨어
// redirect: false — public/newsletter 폴더가 있어도 /newsletter 주소가 /newsletter/ 로 돌지 않고 바로 페이지로 가도록
// Cache-Control — Vercel CDN이 파일을 30일 보관(s-maxage)해서, 같은 이미지를 요청마다 서버 함수에서 다시 내보내지 않음
//   (Fast Origin Transfer·함수 실행 횟수 절약). public 파일은 배포할 때만 바뀌고, 새로 배포하면 CDN 보관분도 새로 받음.
//   브라우저 보관은 하루(max-age) — 이미지를 같은 이름으로 바꿔도 방문자에게 늦어도 하루 뒤 반영
const STATIC_CACHE = 'public, max-age=86400, s-maxage=2592000, stale-while-revalidate=86400';
app.use(express.static(path.join(__dirname, 'public'), {
    redirect: false,
    setHeaders: (res) => res.setHeader('Cache-Control', STATIC_CACHE)
}));

// 외부 서비스 웹훅 — 서명 확인에 본문 원본이 필요하므로 본문 파싱 미들웨어보다 먼저 연결
app.use('/api/webhooks', webhookRoutes);

// URL-encoded 본문을 파싱하기 위한 미들웨어
app.use(express.urlencoded({ extended: true, limit: '4mb' })); // 뉴스레터 HTML 업로드
app.use(express.json({ limit: '4mb' }));

// Signed cookie 미들웨어
app.use(cookieParser(process.env.COOKIE_SECRET || 'default-cookie-secret'));


// 예약 작업 (Vercel Cron) — 방문 통계에 잡히지 않도록 먼저 연결
app.use('/api/cron', purgePages, cronRoutes);

// 방문 통계 기록 (페이지의 /js/pv.js가 호출. 관리자 페이지 '방문 통계' 탭에서 확인)
app.post('/api/pv', recordPageView);

// 페이지 라우트 사용
app.use('/', pageRoutes);
// 관리자 라우트 사용
app.use('/admin', purgePages, adminRoutes);

// 404 에러 처리
// /wp-login.php, /.env 같은 해킹 시도·없는 파일 요청에는 짧은 글자만 보냄 (페이지 전체를 보내지 않아 전송량 절약)
const FILE_LIKE_RE = /\.[a-z0-9]{1,5}$|^\/(\.|wp-|cgi-bin)/i;
app.use((req, res) => {
    if (FILE_LIKE_RE.test(req.path)) return res.status(404).type('text').send('Not Found');
    res.status(404).render('404', { title: '페이지를 찾을 수 없습니다' });
});


app.listen(PORT, () => {
    console.log(`서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
    console.log(`관리자 페이지: http://localhost:${PORT}/admin`);
});