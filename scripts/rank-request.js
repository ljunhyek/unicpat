// 관리자 '순위 분석' ↔ Claude Code 연결 (supabase/rank_analyses.sql, .env의 BLOG_DRAFT_TOKEN 필요)
//
//   node scripts/rank-request.js queue
//       분석 요청 목록을 받아, 요청마다 scripts/rank-analyze.js로 비교 자료를 만듦
//       → 초안/순위분석/요청_<id>.txt (요청 내용) + 초안/순위분석/<날짜>_<키워드>.md (비교표) + 본문 텍스트 폴더
//   node scripts/rank-request.js submit <id> <결과.md>
//       Claude가 쓴 분석 결과(마크다운)를 올리고 '분석 완료'로. 비교표(.md)를 결과 끝에 붙이려면 --append <비교표.md>
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
try { process.loadEnvFile(path.join(ROOT, '.env')); } catch (e) { /* 환경변수로 직접 줄 수도 있음 */ }
const { createAnonClient } = require('../lib/supabase');

const TOKEN = process.env.BLOG_DRAFT_TOKEN;
const OUT = path.join(ROOT, '초안', '순위분석');

async function queue(sb) {
  const { data, error } = await sb.rpc('rank_analysis_queue', { p_token: TOKEN });
  if (error) throw error;
  if (!data.length) return console.log('처리할 순위 분석 요청이 없습니다.');
  fs.mkdirSync(OUT, { recursive: true });
  for (const r of data) {
    const urls = r.top_urls.split('\n').filter(Boolean);
    const info = [`id: ${r.id}`, `요청일: ${r.created_at}`, `키워드: ${r.keyword}`, `우리 글 순위: ${r.our_rank || '목록 밖'}`,
      `우리 글 주소: ${r.our_url || '(상위 목록에서 찾음)'}`, `함께 셀 낱말: ${r.terms || '-'}`, `메모: ${r.notes || '-'}`, '상위 글:', ...urls.map((u, i) => `  ${i + 1}. ${u}`)];
    fs.writeFileSync(path.join(OUT, `요청_${r.id}.txt`), info.join('\n'));
    const args = [path.join(__dirname, 'rank-analyze.js'), r.keyword, '--urls', urls.join(',')];
    if (r.our_url) args.push('--ours', r.our_url);
    if (r.our_rank) args.push('--rank', String(r.our_rank));
    if (r.terms) args.push('--terms', r.terms.split(/[,，]/).map(s => s.trim()).filter(Boolean).join(','));
    console.log(`\n#${r.id} "${r.keyword}" (우리 글 ${r.our_rank ? r.our_rank + '위' : '목록 밖'}) → 초안/순위분석/요청_${r.id}.txt`);
    try {
      const out = execFileSync(process.execPath, args, { cwd: ROOT, encoding: 'utf8' });
      console.log(out.split('\n').filter(l => /^저장:/.test(l)).join('\n'));
    } catch (err) {
      console.log(`  비교 자료 만들기 실패: ${(err.stderr || err.message || '').toString().trim()}`);
    }
  }
}

async function submit(sb, id, file, appendFile) {
  let md = fs.readFileSync(path.resolve(file), 'utf8').trim();
  if (appendFile) md += '\n\n---\n\n' + fs.readFileSync(path.resolve(appendFile), 'utf8').replace(/^# .*\n/, '## 비교 자료\n').trim();
  const { error } = await sb.rpc('rank_analysis_submit', { p_token: TOKEN, p_id: Number(id), p_result: md });
  if (error) throw error;
  const site = (process.env.SITE_URL || 'https://www.unicpat.com').replace(/\/$/, '');
  console.log(`저장했습니다: #${id} → 분석 완료\n확인: ${site}/admin/rank-analysis/${id}`);
}

(async () => {
  if (!TOKEN) throw new Error('.env에 BLOG_DRAFT_TOKEN이 없습니다 (다른 PC면 .env를 복사해 오세요).');
  const sb = createAnonClient();
  const [cmd, a, b] = process.argv.slice(2);
  const ai = process.argv.indexOf('--append');
  if (cmd === 'queue') return queue(sb);
  if (cmd === 'submit' && a && b) return submit(sb, a, b, ai > 0 ? process.argv[ai + 1] : null);
  console.log('사용: node scripts/rank-request.js queue | submit <id> <결과.md> [--append <비교표.md>]');
})().catch(e => { console.error(e.message || e); process.exit(1); });
