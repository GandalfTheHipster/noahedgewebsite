begin;

create schema beerpong_private;
revoke all on schema beerpong_private from public, anon, authenticated, service_role;

create table beerpong_private.games (
  fixture text primary key check (fixture ~ '^[12]-([1-9]|[12][0-9]|30)$'),
  team_a text not null check (team_a in ('DEM', 'TAP', 'HAR', 'TUR', 'KOB', 'PCK')),
  team_b text not null check (team_b in ('DEM', 'TAP', 'HAR', 'TUR', 'KOB', 'PCK') and team_b <> team_a),
  shots text[] not null default '{}' check (
    array_position(shots, null) is null
    and shots <@ array['made', 'missed', 'redemption-made', 'redemption-missed']
  ),
  revision integer not null default 0 check (revision >= cardinality(shots))
);

create table beerpong_private.sessions (
  digest text primary key check (digest ~ '^[a-f0-9]{64}$'),
  fixture text not null references beerpong_private.games (fixture),
  team text not null,
  expires_at timestamptz not null
);

create index beerpong_live_sessions_fixture_team_idx on beerpong_private.sessions (fixture, team, expires_at desc);

create table beerpong_private.passcode_attempts (
  scope text primary key,
  failures integer not null,
  expires_at timestamptz not null
);

create table beerpong_private.reset_backups (
  fixture text not null references beerpong_private.games (fixture),
  revision integer not null,
  team_a text not null,
  team_b text not null,
  shots text[] not null,
  reset_at timestamptz not null default now(),
  primary key (fixture, revision)
);

alter table beerpong_private.games enable row level security;
alter table beerpong_private.sessions enable row level security;
alter table beerpong_private.passcode_attempts enable row level security;
alter table beerpong_private.reset_backups enable row level security;
revoke all on all tables in schema beerpong_private from public, anon, authenticated, service_role;
grant usage on schema beerpong_private to service_role;
grant select, insert, update on beerpong_private.games, beerpong_private.passcode_attempts to service_role;
grant select, insert, delete on beerpong_private.sessions to service_role;
grant insert on beerpong_private.reset_backups to service_role;

create function public.beerpong_live_command(
  p_action text,
  p_fixture text,
  p_team_a text,
  p_team_b text,
  p_team text default null,
  p_digest text default null,
  p_valid boolean default false,
  p_revision integer default null,
  p_shot text default null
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
  if p_action is null or p_action not in ('unlock', 'read', 'save', 'reset')
    or p_fixture is null or p_fixture !~ '^[12]-([1-9]|[12][0-9]|30)$'
    or p_team_a is null or p_team_b is null or p_team_a = p_team_b
    or p_team_a not in ('DEM', 'TAP', 'HAR', 'TUR', 'KOB', 'PCK')
    or p_team_b not in ('DEM', 'TAP', 'HAR', 'TUR', 'KOB', 'PCK')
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
  elsif p_action in ('save', 'reset') then
    if p_action = 'save' and not exists (
      select 1 from beerpong_private.sessions
      where fixture = p_fixture and team = p_team and digest = p_digest and expires_at > now()
    ) then
      return jsonb_build_object('status', 401);
    end if;

    if game.revision is distinct from p_revision then
      return jsonb_build_object('status', 409);
    end if;

    if p_action = 'reset' then
      if cardinality(game.shots) = 0 then return jsonb_build_object('status', 409); end if;
      insert into beerpong_private.reset_backups (fixture, revision, team_a, team_b, shots)
        values (game.fixture, game.revision, game.team_a, game.team_b, game.shots);
      update beerpong_private.games set shots = '{}', revision = revision + 1
        where fixture = p_fixture returning * into game;
      delete from beerpong_private.sessions where fixture = p_fixture;
    else
      if p_shot is null or p_shot not in ('made', 'missed', 'redemption-made', 'redemption-missed') then
        return jsonb_build_object('status', 400);
      end if;
      update beerpong_private.games set shots = array_append(shots, p_shot), revision = revision + 1
        where fixture = p_fixture returning * into game;
    end if;
  end if;

  return jsonb_build_object('status', 200, 'score', jsonb_build_object('revision', game.revision, 'shots', game.shots));
end;
$$;

create function public.beerpong_live_scoreboard(p_round integer)
returns table (fixture text, revision integer, shots text[])
language sql
stable
security invoker
set search_path = ''
as $$
  select g.fixture, g.revision, g.shots
  from beerpong_private.games g
  where p_round in (1, 2) and split_part(g.fixture, '-', 1) = p_round::text;
$$;

revoke all on function public.beerpong_live_command(text, text, text, text, text, text, boolean, integer, text) from public, anon, authenticated;
revoke all on function public.beerpong_live_scoreboard(integer) from public, anon, authenticated;
grant execute on function public.beerpong_live_command(text, text, text, text, text, text, boolean, integer, text) to service_role;
grant execute on function public.beerpong_live_scoreboard(integer) to service_role;

commit;
