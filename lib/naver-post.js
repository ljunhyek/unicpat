// 블로그 글 본문 가져오기 + 구조 텍스트로 바꾸기 (검색 순위 분석 scripts/rank-analyze.js에서 사용)
// 네이버 블로그는 PostView 페이지의 스마트에디터 구성요소(문단·소제목·표·이미지·인용)를 살려서 읽고,
// 그 밖의 블로그(티스토리 등)는 본문 태그만 대략 뽑음(정확도 낮음).
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36';

const dec = s => s.replace(/&nbsp;|&#160;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&apos;/g, "'")
  .replace(/&lsquo;/g, '‘').replace(/&rsquo;/g, '’').replace(/&ldquo;/g, '“').replace(/&rdquo;/g, '”')
  .replace(/&middot;/g, '·').replace(/&ndash;/g, '–').replace(/&mdash;/g, '—')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/​/g, '');
const inline = s => dec(s.replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, ''));

// 네이버 블로그 주소 → { blogId, logNo }
function naverIds(url) {
  const u = String(url || '');
  let m = u.match(/blog\.naver\.com\/([A-Za-z0-9_-]+)\/(\d+)/);
  if (m) return { blogId: m[1], logNo: m[2] };
  m = u.match(/blogId=([A-Za-z0-9_-]+).*?logNo=(\d+)/) || u.match(/logNo=(\d+).*?blogId=([A-Za-z0-9_-]+)/);
  if (m) return /^\d+$/.test(m[1]) ? { blogId: m[2], logNo: m[1] } : { blogId: m[1], logNo: m[2] };
  return null;
}

// 스마트에디터 HTML → 구조 텍스트 ('# 제목', '## 소제목', '[표]', '[이미지]', '> 인용')
function seToText(html) {
  const paras = c => [...c.matchAll(/<p class="se-text-paragraph[^"]*"[^>]*>([\s\S]*?)<\/p>/g)].map(m => {
    const fs = (m[1].match(/se-fs-fs(\d+)/) || [])[1];
    const t = inline(m[1]).trim();
    return { t, big: fs && +fs >= 19 };
  }).filter(p => p.t);
  const out = [];
  let title = '';
  for (const part of html.split(/<div class="se-component se-/).slice(1)) {
    const type = part.match(/^[a-zA-Z]+/)[0];
    if (type === 'documentTitle') { title = paras(part).map(p => p.t).join(' '); continue; }
    if (type === 'text') { for (const p of paras(part)) out.push(p.big ? `## ${p.t}` : p.t); continue; }
    if (type === 'sectionTitle') { out.push('## ' + paras(part).map(p => p.t).join(' ')); continue; }
    if (type === 'quotation') { out.push(...paras(part).map(p => '> ' + p.t)); continue; }
    if (type === 'table') {
      const rows = [...part.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)]
        .map(r => '| ' + [...r[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(c => paras(c[1]).map(p => p.t).join(' / ')).join(' | ') + ' |');
      out.push('[표]', ...rows);
      continue;
    }
    if (/^image/.test(type)) { out.push('[이미지]'); continue; }
    if (/^(video|oembed|media)/.test(type) || /youtube|tv.naver|serviceName":"video/.test(part.slice(0, 400))) { out.push('[동영상]'); continue; }
    if (type === 'oglink') { out.push('[링크]'); continue; }
  }
  return { title, text: out.join('\n') };
}

// 다른 블로그: <article>이나 본문 영역의 글자만
function genericToText(html) {
  const title = inline((html.match(/<meta property="og:title" content="([^"]*)"/) || html.match(/<title>([\s\S]*?)<\/title>/) || [, ''])[1]).trim();
  const body = (html.match(/<article[\s\S]*?<\/article>/) || html.match(/<div[^>]+class="[^"]*(entry-content|tt_article_useless_p_margin|contents_style|article-view)[^"]*"[\s\S]*?<\/div>\s*<\/div>/) || [html])[0]
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '')
    .replace(/<img[^>]*>/g, '\n[이미지]\n').replace(/<\/(p|div|h\d|li|tr)>/g, '\n').replace(/<h[1-4][^>]*>/g, '\n## ');
  const text = inline(body).split('\n').map(s => s.trim()).filter(Boolean).join('\n');
  return { title, text };
}

async function fetchPostText(url) {
  const ids = naverIds(url);
  const target = ids ? `https://blog.naver.com/PostView.naver?blogId=${ids.blogId}&logNo=${ids.logNo}` : url;
  const res = await fetch(target, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`본문을 가져오지 못했습니다 (HTTP ${res.status}) ${url}`);
  const html = await res.text();
  // 네이버 태그(글쓰기 화면의 태그 칸): aQueuePost.push({logNo : '…', tagNames : '태그1,태그2'})
  const tagNames = ids ? ((html.match(/tagNamess*:s*'([^']*)'/) || [])[1] || '') : '';
  const tags = tagNames ? dec(tagNames).split(',').map(t => t.trim()).filter(Boolean) : [];
  if (ids && html.includes('se-component')) return { ...seToText(html), tags, source: 'naver' };
  return { ...genericToText(html), tags, source: ids ? 'naver-old' : 'other' };
}

module.exports = { fetchPostText, naverIds, seToText };
