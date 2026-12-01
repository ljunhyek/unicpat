-- 관리자 '순위 분석' (Supabase 대시보드 → SQL Editor에서 한 번 실행, 여러 번 실행해도 안전)
-- 흐름: 관리자가 웹에서 키워드·우리 순위·상위 글 주소로 '분석 요청' → Claude Code가 scripts/rank-request.js로 분석해 결과를 올림 → '분석 완료'
-- 선행: supabase/blog_drafts.sql (토큰 확인 함수 blog_draft_check 를 같이 씀)

create table if not exists public.rank_analyses (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'requested' check (status in ('requested', 'done')),
  keyword text not null,
  our_rank int,                      -- 화면에서 본 유니크 글 순위 (목록 밖이면 비움)
  our_url text,                      -- 유니크 글 주소
  top_urls text not null,            -- 상위 글 주소, 한 줄에 하나 (순위 순서)
  terms text,                        -- 함께 셀 낱말 (쉼표)
  notes text,                        -- 메모 (확인한 날짜, 통합검색/블로그 탭 등)
  result_md text,                    -- 분석 결과 (마크다운)
  analyzed_at timestamptz
);
create index if not exists rank_analyses_status_idx on public.rank_analyses (status, created_at desc);

alter table public.rank_analyses enable row level security;
drop policy if exists "rank_analyses admin" on public.rank_analyses;
create policy "rank_analyses admin" on public.rank_analyses for all to authenticated using (true) with check (true);

-- Claude Code(로컬, 기본 키): 분석할 요청 목록
create or replace function public.rank_analysis_queue(p_token text) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  perform public.blog_draft_check(p_token);
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', id, 'created_at', created_at, 'keyword', keyword, 'our_rank', our_rank, 'our_url', our_url,
      'top_urls', top_urls, 'terms', terms, 'notes', notes) order by created_at)
    from public.rank_analyses where status = 'requested'
  ), '[]'::jsonb);
end $$;

-- Claude Code: 분석 결과 저장 → '분석 완료'
create or replace function public.rank_analysis_submit(p_token text, p_id bigint, p_result text) returns bigint
language plpgsql security definer set search_path = public as $$
begin
  perform public.blog_draft_check(p_token);
  update public.rank_analyses
     set result_md = p_result, status = 'done', analyzed_at = now(), updated_at = now()
   where id = p_id;
  if not found then raise exception 'rank analysis % not found', p_id; end if;
  return p_id;
end $$;

grant execute on function public.rank_analysis_queue(text) to anon, authenticated;
grant execute on function public.rank_analysis_submit(text, bigint, text) to anon, authenticated;
