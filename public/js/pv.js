// 방문 통계: 페이지가 실제로 열리면 서버(/api/pv)에 한 번 알림
// (페이지 HTML은 CDN에서 바로 나가서 서버가 방문을 볼 수 없기 때문. 관리자 화면 '방문 통계' 탭에서 확인)
(function () {
    function send() {
        var q = new URLSearchParams();
        q.set('p', location.pathname);
        if (document.referrer) q.set('r', document.referrer.slice(0, 500));
        var utm = new URLSearchParams(location.search).get('utm_source');
        if (utm) q.set('u', utm);
        var url = '/api/pv?' + q.toString();
        try {
            if (navigator.sendBeacon && navigator.sendBeacon(url)) return;
        } catch (e) { /* 아래 fetch로 */ }
        if (window.fetch) fetch(url, { method: 'POST', keepalive: true, credentials: 'same-origin' }).catch(function () {});
    }
    // 브라우저가 미리 불러만 둔 페이지(prerender)는 실제로 열릴 때 기록
    if (document.prerendering) document.addEventListener('prerenderingchange', send, { once: true });
    else send();
})();
