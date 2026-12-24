begin;

create function public.beerpong_live_undo_shot(
  p_fixture text,
  p_team text,
  p_digest text,
  p_revision integer
)
returns jsonb
language plpgsql
security invoker
set search_path = ''
as $$
declare
  game beerpong_private.games%rowtype;
begin
  select * into game from beerpong_private.games
    where fixture = p_fixture
    for update;

  if not found or not exists (
    select 1 from beerpong_private.sessions
    where fixture = p_fixture and team = p_team and digest = p_digest and expires_at > now()
  ) then
    return jsonb_build_object('status', 401);
  end if;

  -- The API checks shot ownership for this revision before calling this service-only function.
  if game.revision is distinct from p_revision or cardinality(game.shots) = 0 then
    return jsonb_build_object('status', 409);
  end if;

  update beerpong_private.games
    set shots = shots[1:cardinality(shots) - 1], revision = revision + 1
    where fixture = p_fixture returning * into game;

  return jsonb_build_object('status', 200, 'score', jsonb_build_object('revision', game.revision, 'shots', game.shots));
end;
$$;

revoke all on function public.beerpong_live_undo_shot(text, text, text, integer) from public, anon, authenticated;
grant execute on function public.beerpong_live_undo_shot(text, text, text, integer) to service_role;

commit;
