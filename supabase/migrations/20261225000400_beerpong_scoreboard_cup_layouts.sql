begin;

drop function public.beerpong_live_scoreboard(integer);

create function public.beerpong_live_scoreboard(p_round integer)
returns table (
  fixture text,
  revision integer,
  shots text[],
  "cupPositions" integer[],
  shuffles text[]
)
language sql
stable
security invoker
set search_path = ''
as $$
  select g.fixture, g.revision, g.shots, g.cup_positions, g.shuffles
  from beerpong_private.games g
  where p_round in (1, 2) and split_part(g.fixture, '-', 1) = p_round::text;
$$;

revoke all on function public.beerpong_live_scoreboard(integer) from public, anon, authenticated;
grant execute on function public.beerpong_live_scoreboard(integer) to service_role;

commit;
