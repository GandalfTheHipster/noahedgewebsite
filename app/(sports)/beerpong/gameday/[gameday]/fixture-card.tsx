import { ChevronRight } from "lucide-react"
import DirectImage from "@/components/ui/DirectImage"

import { TeamLink } from "@/components/entity/TeamLink"
import { formatGamedayTime, getGamedayFixtureKey, regularSeasonStarter, type gamedays2027 } from "@/lib/data/beerpong/gameday-2027"
import { SeasonTeamRecord } from "../../season-standings"

import { FixtureDialog } from "@/components/bape/BeerPongFixtureDialog"
import { FixtureStats } from "./fixture-stats"
import { AdminScoreTrigger, LiveTracker, MatchupShots } from "./live-tracker"
import { PublicScore } from "./scoreboard"

type Fixture = (typeof gamedays2027)[number]["fixtures"][number]
type Team = { name: string; logo: string; color: string }

function FixtureTeam({ code, team, inDialog, game, side, shots }: {
  code: string
  team?: Team
  inDialog: boolean
  game: number
  side: 0 | 1
  shots?: NonNullable<Fixture["statsA"]>["shotSequence"]
}) {
  const className = `flex flex-col items-center text-center font-semibold leading-tight ${inDialog ? "gap-1.5 text-sm" : "gap-1.5 text-xs sm:gap-2.5 sm:text-sm"}`
  const content = (
    <>
      {team && (
        <DirectImage src={team.logo} alt="" width={56} height={56} className={inDialog ? "size-12 object-contain" : "size-11 object-contain sm:size-14"} />
      )}
      <span className="text-balance">{team?.name ?? code}</span>
    </>
  )

  const identity = team && inDialog
    ? <TeamLink code={code} className={className}>{content}</TeamLink>
    : <span className={className}>{content}</span>

  if (inDialog) {
    return (
      <span className="flex min-w-0 flex-col items-center gap-1 py-2 text-center">
        {identity}
        <SeasonTeamRecord code={code} />
        <MatchupShots game={game} side={side} name={team?.name ?? code} shots={shots} />
      </span>
    )
  }

  return <span className="flex min-w-0 flex-col items-center gap-1.5 text-center">{identity}</span>
}

function Matchup({ fixture, teams, inDialog = false }: {
  fixture: Fixture
  teams: [Team | undefined, Team | undefined]
  inDialog?: boolean
}) {
  const { teamA, teamB, scoreA, scoreB } = fixture
  const completed = fixture.status === "completed"
  const fixtureScore = (
    <span className={`flex items-center justify-center gap-1.5 ${inDialog ? "h-14" : "h-11 sm:h-14"}`}>
      {completed && <span className="min-w-6 text-center text-lg font-bold tabular-nums">{scoreA}</span>}
      <span className="text-xs font-medium text-muted-foreground">{completed ? "–" : "vs"}</span>
      {completed && <span className="min-w-6 text-center text-lg font-bold tabular-nums">{scoreB}</span>}
    </span>
  )
  const score = completed ? fixtureScore : <PublicScore game={fixture.game}>{fixtureScore}</PublicScore>

  return (
    <span className={`grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-2 px-3 sm:px-4 ${inDialog ? "min-h-32 items-stretch py-4" : "items-start py-2.5 sm:min-h-32 sm:py-4"}`}>
      <FixtureTeam code={teamA} team={teams[0]} inDialog={inDialog} game={fixture.game} side={0} shots={fixture.statsA?.shotSequence} />
      {inDialog ? (
        <span className="self-center">
          {fixture.status !== "completed" ? <AdminScoreTrigger>{score}</AdminScoreTrigger> : score}
        </span>
      ) : score}
      <FixtureTeam code={teamB} team={teams[1]} inDialog={inDialog} game={fixture.game} side={1} shots={fixture.statsB?.shotSequence} />
    </span>
  )
}

export function FixtureCard({ fixture, teams }: {
  fixture: Fixture
  teams: [Team | undefined, Team | undefined]
}) {
  const { game, time, table, status } = fixture
  const final = status === "completed"
  const resultLabel = final ? "Final" : null
  const timeAndTable = <><time dateTime={time}>{formatGamedayTime(time)}</time> · Table {table}</>

  const gameDetails = (
    <div className="border-t bg-muted/20 px-4 py-3 sm:px-6">
      <FixtureStats fixture={fixture} teams={teams} />
    </div>
  )

  return (
    <FixtureDialog
      title={`Game ${game}${resultLabel ? ` · ${resultLabel}` : ""}`}
      description={timeAndTable}
      card={
        <>
          <span className="flex items-center justify-between gap-3 border-b bg-muted/30 px-3 py-1.5 text-xs sm:px-4 sm:py-2.5">
            <span className="font-semibold">Game {game}{resultLabel && ` · ${resultLabel}`}</span>
            <span className="flex items-center gap-2 font-medium text-muted-foreground">
              <span>{timeAndTable}</span>
              <ChevronRight aria-hidden="true" className="size-4" />
            </span>
          </span>
          <Matchup fixture={fixture} teams={teams} />
        </>
      }
    >
      {!final ? (
        <LiveTracker
          fixture={getGamedayFixtureKey(fixture)}
          game={game}
          teams={[
            { code: fixture.teamA, name: teams[0]?.name ?? fixture.teamA, logo: teams[0]?.logo, color: teams[0]?.color },
            { code: fixture.teamB, name: teams[1]?.name ?? fixture.teamB, logo: teams[1]?.logo, color: teams[1]?.color },
          ]}
          starter={regularSeasonStarter}
          matchup={<Matchup fixture={fixture} teams={teams} inDialog />}
        />
      ) : (
        <>
          <Matchup fixture={fixture} teams={teams} inDialog />
          {gameDetails}
        </>
      )}
    </FixtureDialog>
  )
}
