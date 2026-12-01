// 검색 순위 분석: 키워드 상위 글과 유니크 글을 비교하는 자료 만들기 (Claude Code가 이 자료로 원인 분석을 씀)
// 순위와 상위 글 주소는 사람이 네이버 화면에서 확인해 넣는다.
// (네이버 검색 API의 정확도순은 실제 블로그 탭 순위와 크게 달라서 쓰지 않음 — 2026-12-01 확인: 화면 2위·15위 글이 API로는 76위·100위 밖)
//
//   node scripts/rank-analyze.js "특허 우선심사" --urls 1위주소,2위주소,... --ours 우리글주소 --rank 15
//   --terms 가출원,임시명세서,국내우선권   함께 셀 낱말 (유니크 글이 여러 주제를 다룰 때 주제별 구간도 나눔)
//   --top 5                                  주신 주소 중 앞에서 몇 개를 비교할지 (기본 5)
//   --rank N                                 우리 글의 화면 순위 (주신 목록 안에 있으면 저절로 정해짐)
//
// 결과: 초안/순위분석/<날짜>_<키워드>.md (비교표·상세) + 같은 이름 폴더에 글마다 본문 텍스트와 data.json
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
try { process.loadEnvFile(path.join(ROOT, '.env')); } catch (e) { /* 환경변수로 직접 줄 수도 있음 */ }
const { fetchPostText, naverIds } = require('../lib/naver-post');

const args = process.argv.slice(2);
const keyword = args[0];
const opt = name => { const i = args.indexOf(name); return i > 0 ? args[i + 1] : null; };
const TOP = Number(opt('--top')) || 5;
const OUT_DIR = path.join(ROOT, '초안', '순위분석');
const kstDay = () => new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
const BLOG_ID = 'unicpat';
const isOurs = url => (naverIds(url) || {}).blogId === BLOG_ID;
const count = (s, w) => w ? s.split(w).length - 1 : 0;
const MARK = /^\[(이미지|동영상|표|링크)\]$/;
const MONEY = /\d[\d,.]*\s*(만\s?원|천\s?원|원)/g;
const PERIOD = /\d[\d,.]*\s*(개월|주일|주|일|년)(\s?(이내|안에|후|전|까지))?/g;

// 키워드 + 함께 셀 낱말 → 셀 대상 목록 (띄어 쓴 것·붙여 쓴 것·핵심 낱말)
function termList(kw, extra) {
  const joined = kw.replace(/\s+/g, '');
  const core = kw.split(/\s+/).filter(t => t.length >= 2).sort((a, b) => b.length - a.length)[0] || joined;
  const list = [kw];
  if (joined !== kw) list.push(joined);
  if (core !== kw && core !== joined) list.push(core);
  for (const t of extra) if (!list.includes(t)) list.push(t);
  return { list, core, topics: [core, ...extra] };
}

function measure(title, text, tags, kw, terms) {
  const lines = text.split('\n');
  const isBody = l => !MARK.test(l);
  const clean = l => l.replace(/^(## |> )/, '').replace(/\|/g, ' ');
  const body = lines.filter(isBody).map(clean).join('\n');
  const noSpace = s => s.replace(/\s/g, '').length;

  // 소제목(## )으로 구간 나누기
  const sections = [];
  let cur = { head: '(도입)', text: '' };
  for (const l of lines) {
    if (l.startsWith('## ')) { sections.push(cur); cur = { head: l.slice(3).slice(0, 70), text: '' }; continue; }
    if (isBody(l)) cur.text += clean(l) + '\n';
  }
  sections.push(cur);
  // 주제별 구간: 소제목에 주제 낱말이 있는 구간 (주제 소제목이 없는 글은 나누지 않음)
  //  - 그 아래 번호 없는 작은 소제목은 같은 주제로 이어 붙이고, 주제가 없는 번호 소제목(4. 비교 등)·정리·비교가 나오면 끊음
  //  - 글자는 공백 포함 / 공백 제외 둘 다
  const topicChars = {};
  let topic = null;
  for (const s of sections) {
    const hit = terms.topics.find(t => s.head.includes(t));
    if (hit) topic = hit;
    else if (/^\d+\.\s|^(정리|마무리|결론)|함께 읽으면|상담|비교/.test(s.head)) topic = null;
    if (topic) {
      const c = topicChars[topic] || (topicChars[topic] = { withSpace: 0, noSpace: 0 });
      c.withSpace += s.text.replace(/\n/g, '').length;
      c.noSpace += noSpace(s.text);
    }
  }
  const sectionInfo = sections.filter(s => noSpace(s.text)).map(s => ({
    head: s.head, chars: noSpace(s.text),
    money: [...s.text.matchAll(MONEY)].map(m => m[0]), period: [...s.text.matchAll(PERIOD)].map(m => m[0])
  }));

  return {
    chars: body.replace(/\n/g, '').length,
    charsNoSpace: noSpace(body),
    images: lines.filter(l => l === '[이미지]').length,
    videos: lines.filter(l => l === '[동영상]').length,
    tables: lines.filter(l => l === '[표]').length,
    headings: lines.filter(l => l.startsWith('## ')).length,
    tags: tags.length,
    titleCounts: Object.fromEntries(terms.list.map(t => [t, count(title, t)])),
    bodyCounts: Object.fromEntries(terms.list.map(t => [t, count(body, t)])),
    coreInTitle: title.includes(terms.core) || title.replace(/\s+/g, '').includes(keyword.replace(/\s+/g, '')),
    topicChars,
    money: (body.match(MONEY) || []).length,
    period: (body.match(PERIOD) || []).length,
    articles: (body.match(/제\s?\d+조(의\s?\d+)?/g) || []).length,
    contacts: {
      phone: (body.match(/0\d{1,2}[-.)\s]?\d{3,4}[-.\s]?\d{4}/g) || []).length,
      email: (body.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || []).length,
      address: (body.match(/(서울|인천|경기|부산|대구|대전|광주|울산|세종)[^\n]{0,20}(로|길)\s?\d+/g) || []).length
    },
    sections: sectionInfo,
    leftovers: lines.filter(l => /\[여기에|TODO|스마트에디터.*(첨부|버튼)|\(링크:/.test(l))
  };
}

const avg = (rows, f) => rows.length ? Math.round(rows.reduce((a, r) => a + f(r), 0) / rows.length * 10) / 10 : 0;

(async () => {
  if (!keyword || !opt('--urls')) return console.log('사용: node scripts/rank-analyze.js "키워드" --urls 1위주소,2위주소,... [--ours 우리글주소] [--rank 우리순위] [--terms 낱말1,낱말2] [--top 5]');
  const terms = termList(keyword, (opt('--terms') || '').split(',').map(s => s.trim()).filter(Boolean));

  const list = opt('--urls').split(',').map((u, i) => ({ rank: i + 1, url: u.trim(), title: '' }));
  let ourRank = Number(opt('--rank')) || null, ourUrl = opt('--ours');
  const oi = list.findIndex(x => isOurs(x.url));
  if (oi >= 0) { ourRank = oi + 1; ourUrl = ourUrl || list[oi].url; }

  const targets = list.slice(0, TOP);
  if (ourUrl && !targets.some(t => t.url === ourUrl)) targets.push({ rank: ourRank, url: ourUrl, title: '' });

  const day = kstDay();
  const slug = keyword.replace(/[\\/:*?"<>|\s]+/g, '_');
  const dir = path.join(OUT_DIR, `${day}_${slug}`);
  fs.mkdirSync(dir, { recursive: true });

  const rows = [];
  for (const t of targets) {
    try {
      const post = await fetchPostText(t.url);
      const title = post.title || t.title;
      const ids = naverIds(t.url);
      const file = `${t.rank || '밖'}위_${ids ? ids.blogId : 'other'}.txt`;
      fs.writeFileSync(path.join(dir, file), `# ${title}\n${t.url}\n태그: ${post.tags.join(', ') || '없음'}\n\n${post.text}`);
      rows.push({ ...t, title, ours: isOurs(t.url), source: post.source, file, m: measure(title, post.text, post.tags, keyword, terms) });
    } catch (err) {
      rows.push({ ...t, ours: isOurs(t.url), error: err.message });
    }
    await new Promise(r => setTimeout(r, 300));
  }

  const ok = rows.filter(r => !r.error);
  const others = ok.filter(r => !r.ours);
  const onTopic = others.filter(r => r.m.coreInTitle);
  const fmtCounts = o => Object.entries(o).map(([k, v]) => `"${k}" ${v}`).join(', ');
  const fmtAvg = rs => `${rs.length}개 — 글자 ${avg(rs, r => r.m.charsNoSpace)} · 사진 ${avg(rs, r => r.m.images)} · 동영상 ${avg(rs, r => r.m.videos)} · 태그 ${avg(rs, r => r.m.tags)} · 표 ${avg(rs, r => r.m.tables)} · 금액 ${avg(rs, r => r.m.money)} · 기간 ${avg(rs, r => r.m.period)}`;

  const md = [`# 검색 순위 분석 자료: "${keyword}" (${day})`, '',
    `- 유니크 블로그 순위: ${ourRank ? ourRank + '위' : '주신 목록 안에 없음'}`,
    '- 출처: 네이버 화면에서 직접 확인한 순위와 상위 글 주소',
    `- 셀 낱말: ${terms.list.join(', ')} (핵심 낱말: ${terms.core})`,
    `- 글자수는 공백 제외, 사진·표 표시와 소제목 기호는 빼고 셈. 본문 텍스트: ${path.relative(ROOT, dir)}/`, '',
    '| 순위 | 글 | 글자 | 사진 | 동영상 | 태그 | 표 | 소제목 | 금액 | 기간 | 조문 | 제목에 핵심 낱말 |',
    '|---|---|---|---|---|---|---|---|---|---|---|---|',
    ...rows.map(r => r.error ? `| ${r.rank || '-'} | ${r.ours ? '**유니크** ' : ''}${r.url} | 읽기 실패: ${r.error} ||||||||||` :
      `| ${r.rank || '밖'} | ${r.ours ? '**유니크** ' : ''}[${r.title.slice(0, 40)}](${r.url}) | ${r.m.charsNoSpace} | ${r.m.images} | ${r.m.videos} | ${r.m.tags} | ${r.m.tables} | ${r.m.headings} | ${r.m.money} | ${r.m.period} | ${r.m.articles} | ${r.m.coreInTitle ? 'O' : '✕ (주제가 다른 글일 수 있음)'} |`),
    '', '## 상위 글 평균 (유니크 글 빼고)', '',
    `- 전체: ${fmtAvg(others)}`,
    ...(onTopic.length !== others.length ? [`- 제목에 핵심 낱말이 있는 글만: ${fmtAvg(onTopic)}`] : []),
    '', '## 낱말 횟수', '',
    `| 순위 | 글 | 제목 | 본문 |`, '|---|---|---|---|',
    ...ok.map(r => `| ${r.rank || '밖'} | ${r.ours ? '**유니크**' : r.title.slice(0, 24)} | ${fmtCounts(r.m.titleCounts)} | ${fmtCounts(r.m.bodyCounts)} |`),
    '', '## 글별 상세', ''];
  for (const r of ok) {
    md.push(`### ${r.rank || '밖'}위 ${r.ours ? '(유니크) ' : ''}${r.title}`,
      `- 주소: ${r.url} (${r.source}) · 본문: ${r.file}`,
      `- 글자: 공백 포함 ${r.m.chars} / 공백 제외 ${r.m.charsNoSpace} · 사진 ${r.m.images} · 동영상 ${r.m.videos} · 태그 ${r.m.tags}`,
      ...(Object.keys(r.m.topicChars).length ? [`- 주제별 구간 글자 (공백 포함 / 제외): ${Object.entries(r.m.topicChars).map(([k, v]) => `${k} ${v.withSpace} / ${v.noSpace}`).join(' · ')}`] : []),
      `- 연락처: 전화 ${r.m.contacts.phone} · 메일 ${r.m.contacts.email} · 주소 ${r.m.contacts.address}`,
      `- 구간 (글자 / 금액 / 기간):`,
      ...r.m.sections.map(s => `  - ${s.head}: ${s.chars}자${s.money.length ? ` / 금액 ${s.money.join(', ')}` : ''}${s.period.length ? ` / 기간 ${[...new Set(s.period)].slice(0, 6).join(', ')}` : ''}`),
      ...(r.m.leftovers.length ? [`- ⚠ 남은 작업 메모: ${r.m.leftovers.join(' / ')}`] : []), '');
  }
  const mdFile = path.join(OUT_DIR, `${day}_${slug}.md`);
  fs.writeFileSync(mdFile, md.join('\n'));
  fs.writeFileSync(path.join(dir, 'data.json'), JSON.stringify({ keyword, terms, day, ourRank, rows }, null, 1));
  console.log(md.slice(0, 8 + rows.length + 5).join('\n'));
  console.log(`\n저장: ${path.relative(ROOT, mdFile)}`);
})().catch(e => { console.error(e.message || e); process.exit(1); });
