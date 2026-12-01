-- 관리자 '블로그 새글초안' (Supabase 대시보드 → SQL Editor에서 한 번 실행, 여러 번 실행해도 안전)
-- 흐름: 관리자가 웹에서 주제·방향·참고자료로 '작성 요청' → Claude Code가 글·이미지를 써서 '검토대기'
--       → 관리자가 웹에서 검토·붙여넣기 → '검토완료' (또는 '수정 요청' → Claude Code가 다시 씀)

create table if not exists public.blog_drafts (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'requested' check (status in ('requested', 'review', 'revise', 'done')),
  topic text not null,               -- 주제
  direction text,                    -- 원하는 글 방향
  notes text,                        -- 참고 메모 (링크, 사례 등)
  feedback text,                     -- 수정 요청 내용
  title text,                        -- Claude가 쓴 제목
  body text,                         -- Claude가 쓴 본문 (붙여넣기 규칙의 텍스트: ▌소제목, [표], [이미지: 이름])
  written_at timestamptz,
  done_at timestamptz
);
create index if not exists blog_drafts_status_idx on public.blog_drafts (status, created_at desc);

-- 붙임 파일(관리자) · 본문 이미지(Claude) · AI 이미지 프롬프트(Claude)
create table if not exists public.blog_draft_assets (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  draft_id bigint not null references public.blog_drafts (id) on delete cascade,
  kind text not null check (kind in ('attachment', 'image', 'prompt')),
  seq int not null default 0,
  name text not null,                -- 파일 이름, 또는 'AI 프롬프트 ①'
  mime text,
  data text,                         -- data URI (붙임 파일·이미지)
  prompt text                        -- AI 이미지 프롬프트 글
);
create index if not exists blog_draft_assets_draft_idx on public.blog_draft_assets (draft_id, kind, seq);

-- 관리자(로그인 사용자)만 조회·처리
do $$
declare t text;
begin
  foreach t in array array['blog_drafts', 'blog_draft_assets'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "%s admin" on public.%I', t, t);
    execute format('create policy "%s admin" on public.%I for all to authenticated using (true) with check (true)', t, t);
  end loop;
end $$;

-- Claude Code(로컬, 기본 키)는 아래 두 함수로만 읽고 씀. 로컬 .env의 BLOG_DRAFT_TOKEN 값의 sha256과 비교
-- (토큰 원문은 저장소에 없음. 토큰을 바꾸려면 새 토큰의 sha256 값으로 아래 해시를 바꿔 다시 실행)
create or replace function public.blog_draft_check(p_token text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_token is null or encode(sha256(convert_to(p_token, 'UTF8')), 'hex')
     <> 'a7d09c10cfd39038da2bcc71ff03c61227b19333bacf97b02b1e0e60bbcfdb0f' then
    raise exception 'blog draft token invalid';
  end if;
end $$;
revoke all on function public.blog_draft_check(text) from public, anon, authenticated;

-- 쓸 일: '작성 요청'·'수정 요청' 글과 붙임 파일
create or replace function public.blog_draft_queue(p_token text) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform public.blog_draft_check(p_token);
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', d.id, 'status', d.status, 'created_at', d.created_at,
      'topic', d.topic, 'direction', d.direction, 'notes', d.notes, 'feedback', d.feedback,
      'title', d.title, 'body', d.body,
      'files', (select coalesce(jsonb_agg(jsonb_build_object('name', a.name, 'mime', a.mime, 'data', a.data) order by a.seq), '[]'::jsonb)
                from public.blog_draft_assets a where a.draft_id = d.id and a.kind = 'attachment')
    ) order by d.created_at)
    from public.blog_drafts d where d.status in ('requested', 'revise')
  ), '[]'::jsonb);
end $$;

-- 글 저장: 제목·본문·이미지·프롬프트를 넣고 '검토대기'로. p_id가 없으면 새 글로 만듦
create or replace function public.blog_draft_submit(p_token text, p_id bigint, p_topic text, p_title text, p_body text, p_assets jsonb)
returns bigint
language plpgsql security definer set search_path = public as $$
declare v_id bigint := p_id;
begin
  perform public.blog_draft_check(p_token);
  if v_id is null then
    insert into public.blog_drafts (topic) values (coalesce(nullif(p_topic, ''), p_title)) returning id into v_id;
  elsif not exists (select 1 from public.blog_drafts where id = v_id) then
    raise exception 'blog draft % not found', v_id;
  end if;
  update public.blog_drafts
     set title = p_title, body = p_body, status = 'review', written_at = now(), updated_at = now()
   where id = v_id;
  delete from public.blog_draft_assets where draft_id = v_id and kind in ('image', 'prompt');
  insert into public.blog_draft_assets (draft_id, kind, seq, name, mime, data, prompt)
  select v_id, a ->> 'kind', coalesce((a ->> 'seq')::int, 0), a ->> 'name', a ->> 'mime', a ->> 'data', a ->> 'prompt'
    from jsonb_array_elements(coalesce(p_assets, '[]'::jsonb)) a
   where a ->> 'kind' in ('image', 'prompt');
  return v_id;
end $$;

grant execute on function public.blog_draft_queue(text) to anon, authenticated;
grant execute on function public.blog_draft_submit(text, bigint, text, text, text, jsonb) to anon, authenticated;
