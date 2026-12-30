begin;

alter table beerpong_private.games
  add column shot_shooters integer[] not null default '{}',
  add column shuffle_choosers integer[] not null default '{}';

alter table beerpong_private.reset_backups
  add column shot_shooters integer[] not null default '{}',
  add column shuffle_choosers integer[] not null default '{}';

-- Earlier shots keep unknown player IDs.
update beerpong_private.games
set shot_shooters = array_fill(null::integer, array[cardinality(shots)]),
    shuffle_choosers = array_fill(null::integer, array[cardinality(shots)]),
    shooters = array[null::integer, null::integer],
    revision = revision + 1
where cardinality(shots) > 0 or shooters <> array[null::integer, null::integer];

update beerpong_private.reset_backups
set shot_shooters = array_fill(null::integer, array[cardinality(shots)]),
    shuffle_choosers = array_fill(null::integer, array[cardinality(shots)])
where cardinality(shots) > 0;

alter table beerpong_private.games
  add constraint beerpong_shot_attribution_length check (
    cardinality(shot_shooters) = cardinality(shots) and
    cardinality(shuffle_choosers) = cardinality(shots)
  );

drop function public.beerpong_live_command(text, text, text, text, text, text, boolean, integer, text, integer, text, integer);
drop function public.beerpong_live_scoreboard(integer);

create function public.beerpong_live_command(
  p_action text,
  p_fixture text,
  p_team_a text,
  p_team_b text,
  p_team text default null,
  p_digest text default null,
  p_valid boolean default false,
  p_revision integer default null,
  p_shot text default null,
  p_cup integer default null,
  p_shuffle text default null,
  p_shooter integer default null,
  p_shuffle_chooser integer default null
)
returns jsonb
language plpgsql
security invoker
set search_path = ''
as $$
declare
  game beerpong_private.games%rowtype;
  attempts beerpong_private.passcode_attempts%rowtype;
  attempt_scope text;
begin
  if p_action is null or p_action not in ('unlock', 'read', 'save', 'shooter', 'reset')
    or p_fixture is null or not (
      p_fixture ~ '^[12]-([1-9]|[12][0-9]|30)$'
      or (
        p_fixture ~ '^([12]-([1-9]|1[0-9]|2[0-8])|3-[1-5])-[A-Z]{3}-[A-Z]{3}$'
        and split_part(p_fixture, '-', 3) = p_team_a
        and split_part(p_fixture, '-', 4) = p_team_b
      )
    )
    or p_team_a is null or p_team_b is null or p_team_a = p_team_b
    or p_team_a not in ('DEM', 'TAP', 'HAR', 'TUR', 'KOB', 'PCK', 'BAC', 'WIL')
    or p_team_b not in ('DEM', 'TAP', 'HAR', 'TUR', 'KOB', 'PCK', 'BAC', 'WIL')
    or (p_action <> 'reset' and (
      p_team is null or p_team not in (p_team_a, p_team_b)
      or p_digest is null or p_digest !~ '^[a-f0-9]{64}$'
    ))
  then
    return jsonb_build_object('status', 400);
  end if;

  if p_action in ('unlock', 'reset') then
    attempt_scope := case when p_action = 'reset' then 'admin' else p_team end;
    perform pg_advisory_xact_lock(278132, hashtext(attempt_scope));
    select * into attempts from beerpong_private.passcode_attempts
      where scope = attempt_scope and expires_at > now();

    if attempts.failures >= 5 then
      return jsonb_build_object('status', 429);
    end if;

    if p_valid is distinct from true then
      insert into beerpong_private.passcode_attempts (scope, failures, expires_at)
        values (attempt_scope, coalesce(attempts.failures, 0) + 1, coalesce(attempts.expires_at, now() + interval '10 minutes'))
      on conflict (scope) do update set failures = excluded.failures, expires_at = excluded.expires_at;
      return jsonb_build_object('status', 403);
    end if;
  end if;

  if p_action = 'unlock' then
    insert into beerpong_private.games (fixture, team_a, team_b) values (p_fixture, p_team_a, p_team_b)
      on conflict (fixture) do nothing;
  end if;

  if p_action = 'read' then
    select g.* into game
    from beerpong_private.games g
    join beerpong_private.sessions s on s.fixture = g.fixture
    where g.fixture = p_fixture and g.team_a = p_team_a and g.team_b = p_team_b
      and s.team = p_team and s.digest = p_digest and s.expires_at > now();

    if not found then return jsonb_build_object('status', 401); end if;
  else
    select * into game from beerpong_private.games
      where fixture = p_fixture and team_a = p_team_a and team_b = p_team_b
      for update;

    if not found then return jsonb_build_object('status', 409); end if;
  end if;

  if p_action = 'unlock' then
    delete from beerpong_private.sessions
      where fixture = p_fixture and team = p_team and expires_at <= now();
    insert into beerpong_private.sessions (digest, fixture, team, expires_at)
      values (p_digest, p_fixture, p_team, now() + interval '12 hours');

    delete from beerpong_private.sessions s
    where s.digest in (
      select digest from beerpong_private.sessions
      where fixture = p_fixture and team = p_team
      order by expires_at desc, digest
      offset 5
    );
  elsif p_action in ('save', 'shooter', 'reset') then
    if p_action in ('save', 'shooter') and not exists (
      select 1 from beerpong_private.sessions
      where fixture = p_fixture and team = p_team and digest = p_digest and expires_at > now()
    ) then
      return jsonb_build_object('status', 401);
    end if;

    if game.revision is distinct from p_revision then
      return jsonb_build_object('status', 409);
    end if;

    if p_action = 'reset' then
      if cardinality(game.shots) = 0 and game.shooters = array[null::integer, null::integer] then
        return jsonb_build_object('status', 409);
      end if;
      insert into beerpong_private.reset_backups (fixture, revision, team_a, team_b, shots, cup_positions, shuffles, shooters, shot_shooters, shuffle_choosers)
        values (game.fixture, game.revision, game.team_a, game.team_b, game.shots, game.cup_positions,
          game.shuffles, game.shooters, game.shot_shooters, game.shuffle_choosers);
      update beerpong_private.games set shots = '{}', cup_positions = '{}', shuffles = '{}',
        shot_shooters = '{}', shuffle_choosers = '{}',
        shooters = array[null::integer, null::integer], revision = revision + 1
        where fixture = p_fixture returning * into game;
      delete from beerpong_private.sessions where fixture = p_fixture;
    elsif p_action = 'shooter' then
      if p_shooter is null or p_shooter < 1 then return jsonb_build_object('status', 400); end if;
      update beerpong_private.games set
        shooters[case when p_team = game.team_a then 1 else 2 end] = p_shooter,
        revision = revision + 1
        where fixture = p_fixture returning * into game;
    else
      if p_shooter is null or p_shooter < 1
        or (p_shuffle is null and p_shuffle_chooser is not null)
        or (p_shuffle is not null and (p_shuffle_chooser is null or p_shuffle_chooser < 1))
      then
        return jsonb_build_object('status', 400);
      end if;
      if p_shot is null or p_shot not in ('made', 'missed', 'redemption-made', 'redemption-missed') then
        return jsonb_build_object('status', 400);
      end if;
      if (p_shot in ('made', 'redemption-made') and (p_cup is null or p_cup not between 1 and 6))
        or (p_shot in ('missed', 'redemption-missed') and p_cup is not null)
      then
        return jsonb_build_object('status', 400);
      end if;
      if p_shuffle is not null and p_shuffle not in ('forward', 'backward', 'traffic-lights') then
        return jsonb_build_object('status', 400);
      end if;
      update beerpong_private.games set
        shots = array_append(shots, p_shot),
        shot_shooters = array_append(shot_shooters, p_shooter),
        shuffle_choosers = array_append(shuffle_choosers, p_shuffle_chooser),
        shooters[case when p_team = game.team_a then 1 else 2 end] = null,
        cup_positions = array_append(
          cup_positions || array_fill(null::integer, array[cardinality(shots) - cardinality(cup_positions)]),
          p_cup
        ),
        shuffles = array_append(
          shuffles || array_fill(null::text, array[cardinality(shots) - cardinality(shuffles)]),
          p_shuffle
        ),
        revision = revision + 1
        where fixture = p_fixture returning * into game;
    end if;
  end if;

  return jsonb_build_object('status', 200, 'score', jsonb_build_object(
    'revision', game.revision,
    'shots', game.shots,
    'cupPositions', game.cup_positions,
    'shuffles', game.shuffles,
    'shooters', game.shooters,
    'shotShooters', game.shot_shooters,
    'shuffleChoosers', game.shuffle_choosers
  ));
end;
$$;

create or replace function public.beerpong_live_undo_shot(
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
    set shots = shots[1:cardinality(shots) - 1],
        cup_positions = cup_positions[1:cardinality(shots) - 1],
        shuffles = shuffles[1:cardinality(shots) - 1],
        shot_shooters = shot_shooters[1:cardinality(shots) - 1],
        shuffle_choosers = shuffle_choosers[1:cardinality(shots) - 1],
        shooters = array[null::integer, null::integer],
        revision = revision + 1
    where fixture = p_fixture returning * into game;

  return jsonb_build_object('status', 200, 'score', jsonb_build_object(
    'revision', game.revision,
    'shots', game.shots,
    'cupPositions', game.cup_positions,
    'shuffles', game.shuffles,
    'shooters', game.shooters,
    'shotShooters', game.shot_shooters,
    'shuffleChoosers', game.shuffle_choosers
  ));
end;
$$;

create function public.beerpong_live_scoreboard(p_round integer)
returns table (
  fixture text,
  revision integer,
  shots text[],
  "cupPositions" integer[],
  shuffles text[],
  shooters integer[],
  "shotShooters" integer[],
  "shuffleChoosers" integer[]
)
language sql
stable
security invoker
set search_path = ''
as $$
  select g.fixture, g.revision, g.shots, g.cup_positions, g.shuffles, g.shooters, g.shot_shooters, g.shuffle_choosers
  from beerpong_private.games g
  where p_round in (1, 2, 3) and split_part(g.fixture, '-', 1) = p_round::text;
$$;

revoke all on function public.beerpong_live_command(text, text, text, text, text, text, boolean, integer, text, integer, text, integer, integer) from public, anon, authenticated;
grant execute on function public.beerpong_live_command(text, text, text, text, text, text, boolean, integer, text, integer, text, integer, integer) to service_role;

revoke all on function public.beerpong_live_scoreboard(integer) from public, anon, authenticated;
grant execute on function public.beerpong_live_scoreboard(integer) to service_role;

commit;
