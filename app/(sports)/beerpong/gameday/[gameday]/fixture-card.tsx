import { ChevronRight } from "lucide-react"
import DirectImage from "@/components/ui/DirectImage"

import { formatGamedayTime, getGamedayFixtureKey, regularSeasonStarter, type gamedays2027 } from "@/lib/data/beerpong/gameday-2027"

import { FixtureDialog } from "@/components/bape/BeerPongFixtureDialog"
import { ReadOnlyFixtureStats } from "./fixture-stats"
import { GameMatchup, LiveTracker } from "./live-tracker"
import { PublicScore } from "./scoreboard"

type Fixture = (typeof gamedays2027)[number]["fixtures"][number]
type Team = { name: string; logo: string; color: string }
type MatchupTeam = { code: string; name: string; logo?: string; color?: string }

function FixtureTeam({ code, team }: { code: string; team?: Team }) {
  return (
    <span className="flex min-w-0 flex-col items-center gap-1.5 text-center text-xs font-semibold leading-tight sm:gap-2.5 sm:text-sm">
      {team && <DirectImage src={team.logo} alt="" width={56} height={56} className="size-11 object-contain sm:size-14" />}
      <span className="text-balance">{team?.name ?? code}</span>
    </span>
  )
}

function FixtureScore({ fixture, inDialog = false }: { fixture: Fixture; inDialog?: boolean }) {
  const completed = fixture.status === "completed"
  const score = (
    <span className={`flex items-center justify-center gap-1.5 ${inDialog ? "min-h-12" : "h-11 sm:h-14"}`}>
      {completed && <span className={`min-w-6 text-center font-bold tabular-nums ${inDialog ? "text-2xl sm:text-3xl" : "text-lg"}`}>{fixture.scoreA}</span>}
      <span className="text-xs font-medium text-muted-foreground">{completed ? "–" : "vs"}</span>
      {completed && <span className={`min-w-6 text-center font-bold tabular-nums ${inDialog ? "text-2xl sm:text-3xl" : "text-lg"}`}>{fixture.scoreB}</span>}
    </span>
  )

  return completed ? score : <PublicScore game={fixture.game} inDialog={inDialog}>{score}</PublicScore>
}

export function FixtureCard({ fixture, teams, preview = false }: {
  fixture: Fixture
  teams: [Team | undefined, Team | undefined]
  preview?: boolean
}) {
  const { game, time, table, status } = fixture
  const final = status === "completed"
  const resultLabel = final ? "Final" : null
  const timeAndTable = <><time dateTime={time}>{formatGamedayTime(time)}</time> · Table {table}</>

  const matchupTeams: [MatchupTeam, MatchupTeam] = [
    { ...teams[0], code: fixture.teamA, name: teams[0]?.name ?? fixture.teamA },
    { ...teams[1], code: fixture.teamB, name: teams[1]?.name ?? fixture.teamB },
  ]
  const matchup = (
    <GameMatchup teams={matchupTeams} score={<FixtureScore fixture={fixture} inDialog />} />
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
          <span className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2 px-3 py-2.5 sm:min-h-32 sm:px-4 sm:py-4">
            <FixtureTeam code={fixture.teamA} team={teams[0]} />
            <FixtureScore fixture={fixture} />
            <FixtureTeam code={fixture.teamB} team={teams[1]} />
          </span>
        </>
      }
    >
      {!final && !preview ? (
        <LiveTracker
          fixture={getGamedayFixtureKey(fixture)}
          game={game}
          teams={matchupTeams}
          starter={regularSeasonStarter}
          matchup={matchup}
        />
      ) : (
        <>
          {matchup}
          <ReadOnlyFixtureStats fixture={fixture} teams={teams} />
        </>
      )}
    </FixtureDialog>
  )
}
