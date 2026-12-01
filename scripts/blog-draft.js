// 관리자 '블로그 새글초안' ↔ Claude Code 연결 (supabase/blog_drafts.sql, .env의 BLOG_DRAFT_TOKEN 필요)
//
//   node scripts/blog-draft.js queue
//       작성 요청·수정 요청 목록. 요청마다 초안/블로그요청_<id>/ 에 요청.txt(주제·방향·메모·수정요청·이전 본문)와 붙임 파일 저장
//   node scripts/blog-draft.js submit <id|new> <초안.txt> [--topic "주제"]
//       제목·본문·이미지·AI 프롬프트를 올려 '검토대기'로. new면 새 초안으로 만듦
//       본문의 [이미지: 경로.jpg]는 초안 파일 기준 경로의 이미지를 올리고,
//       [이미지: … AI 프롬프트 ①]은 같은 이미지 폴더의 AI_이미지_프롬프트.txt에서 ① 부분을 찾아 올림
//       --dry 를 붙이면 올리지 않고 무엇을 올릴지만 보여 줌
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
try { process.loadEnvFile(path.join(ROOT, '.env')); } catch (e) { /* 환경변수로 직접 줄 수도 있음 */ }
const { createAnonClient } = require('../lib/supabase');
const { slotName } = require('../lib/blog-paste');

const TOKEN = process.env.BLOG_DRAFT_TOKEN;
const DRAFT_DIR = path.join(ROOT, '초안');
const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

async function queue(sb) {
  const { data, error } = await sb.rpc('blog_draft_queue', { p_token: TOKEN });
  if (error) throw error;
  if (!data.length) return console.log('처리할 요청이 없습니다.');
  for (const d of data) {
    const dir = path.join(DRAFT_DIR, `블로그요청_${d.id}`);
    fs.mkdirSync(dir, { recursive: true });
    const info = [`id: ${d.id}`, `상태: ${d.status === 'revise' ? '수정 요청' : '작성 요청'}`, `요청일: ${d.created_at}`,
      `주제: ${d.topic}`, `원하는 글 방향: ${d.direction || '-'}`, `참고 메모: ${d.notes || '-'}`];
    if (d.status === 'revise') info.push(`\n수정 요청:\n${d.feedback}`, `\n이전 제목: ${d.title}`, `이전 본문:\n${d.body}`);
    fs.writeFileSync(path.join(dir, '요청.txt'), info.join('\n'));
    for (const f of d.files) {
      const m = String(f.data || '').match(/^data:[^;,]*;base64,(.+)$/s);
      if (m) fs.writeFileSync(path.join(dir, path.basename(f.name)), Buffer.from(m[1], 'base64'));
    }
    console.log(`#${d.id} [${d.status === 'revise' ? '수정 요청' : '작성 요청'}] ${d.topic}`);
    console.log(`   → ${path.relative(ROOT, dir)}/요청.txt${d.files.length ? ` + 붙임 ${d.files.length}개: ${d.files.map(f => f.name).join(', ')}` : ''}`);
  }
}

// AI_이미지_프롬프트.txt: '────' 줄로 나뉜 [머리줄(① …), 프롬프트] 쌍
function readPrompts(file) {
  if (!fs.existsSync(file)) return {};
  const parts = fs.readFileSync(file, 'utf8').replace(/\r/g, '').split(/^─+$/m).map(s => s.trim());
  const out = {};
  for (let i = 0; i < parts.length - 1; i++) {
    const head = parts[i].match(/^([①-⑩])/);
    if (head) out[head[1]] = parts[i + 1];
  }
  return out;
}

async function submit(sb, idArg, txtFile, topic) {
  const src = path.resolve(txtFile);
  const dir = path.dirname(src);
  const lines = fs.readFileSync(src, 'utf8').replace(/\r/g, '').split('\n');
  const titleLine = lines.findIndex(l => l.trim().startsWith('[제목]'));
  if (titleLine < 0) throw new Error('초안 첫 줄에 [제목] 이 없습니다.');
  const title = lines[titleLine].replace('[제목]', '').trim();
  lines.splice(titleLine, 1);

  const assets = [];
  let promptFile = null;
  const imgDirs = new Set();
  for (const l of lines) {
    const p = (l.trim().match(/^\[이미지:?\s*(.*)\]$/) || [])[1];
    const f = p && (p.match(/[^\s]+\.(jpe?g|png|webp)/i) || [])[0];
    if (f) imgDirs.add(path.dirname(path.join(dir, f)));
  }
  for (const d of imgDirs) if (fs.existsSync(path.join(d, 'AI_이미지_프롬프트.txt'))) promptFile = path.join(d, 'AI_이미지_프롬프트.txt');
  const prompts = promptFile ? readPrompts(promptFile) : {};

  const body = lines.map(l => {
    const m = l.trim().match(/^\[이미지:?\s*(.*)\]$/);
    if (!m) return l;
    const name = slotName(m[1]);
    const file = (m[1].match(/[^\s]+\.(jpe?g|png|webp)/i) || [])[0];
    const seq = assets.length;
    if (file) {
      const full = path.join(dir, file);
      if (!fs.existsSync(full)) throw new Error(`이미지 파일이 없습니다: ${file}`);
      const mime = MIME[path.extname(full).toLowerCase()];
      assets.push({ kind: 'image', seq, name, mime, data: `data:${mime};base64,${fs.readFileSync(full).toString('base64')}` });
    } else {
      const no = (name.match(/[①-⑩]/) || [])[0];
      if (no && !prompts[no]) throw new Error(`AI 프롬프트 ${no} 를 찾지 못했습니다 (${promptFile || 'AI_이미지_프롬프트.txt 없음'})`);
      if (no) assets.push({ kind: 'prompt', seq, name, prompt: prompts[no] });
    }
    return `[이미지: ${name}]`;
  }).join('\n').trim();

  if (process.argv.includes('--dry')) {
    console.log(`[미리보기] 제목: ${title}
본문 ${body.length}자`);
    assets.forEach(x => console.log(`  ${x.seq + 1}. ${x.kind} ${x.name} ${x.data ? Math.round(x.data.length / 1024) + 'KB' : (x.prompt || '').slice(0, 40) + '…'}`));
    return;
  }
  const { data: id, error } = await sb.rpc('blog_draft_submit', {
    p_token: TOKEN, p_id: idArg === 'new' ? null : Number(idArg), p_topic: topic || title, p_title: title, p_body: body, p_assets: assets
  });
  if (error) throw error;
  const site = (process.env.SITE_URL || 'https://www.unicpat.com').replace(/\/$/, '');
  console.log(`저장했습니다: #${id} '${title}' (이미지 ${assets.filter(a => a.kind === 'image').length}장, 프롬프트 ${assets.filter(a => a.kind === 'prompt').length}개) → 검토대기`);
  console.log(`확인: ${site}/admin/blog-drafts/${id}`);
}

(async () => {
  if (!TOKEN) throw new Error('.env에 BLOG_DRAFT_TOKEN이 없습니다 (다른 PC면 .env를 복사해 오세요).');
  const sb = createAnonClient();
  const [cmd, a, b] = process.argv.slice(2);
  const topicIdx = process.argv.indexOf('--topic');
  if (cmd === 'queue') return queue(sb);
  if (cmd === 'submit' && a && b) return submit(sb, a, b, topicIdx > 0 ? process.argv[topicIdx + 1] : null);
  console.log('사용: node scripts/blog-draft.js queue | submit <id|new> <초안.txt> [--topic "주제"]');
})().catch(e => { console.error(e.message || e); process.exit(1); });
