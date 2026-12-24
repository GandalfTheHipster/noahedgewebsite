import { ChevronRight } from "lucide-react"
import Image from "next/image"

import { TeamLink } from "@/components/entity/TeamLink"
import { BEERPONG_2025_26_STANDINGS } from "@/lib/data/beerpong/beerpong"
import { formatGamedayTime, type gamedays2027 } from "@/lib/data/beerpong/gameday-2027"
import { SeasonTeamRecord } from "../../season-standings"

import { FixtureDialog } from "./fixture-dialog"
import { FixtureShots, FixtureStats } from "./fixture-stats"
import { AdminScoreTrigger, LiveTracker } from "./live-tracker"
import { PublicScore } from "./scoreboard"

type Fixture = (typeof gamedays2027)[number]["fixtures"][number]
type Team = { name: string; logo: string; color: string }

const gamedaySeeds = new Map(BEERPONG_2025_26_STANDINGS.map(({ code }, index) => [code, index + 1]))

function FixtureTeam({ code, team, inDialog, shootsFirst }: {
  code: string
  team?: Team
  inDialog: boolean
  shootsFirst: boolean
}) {
  const className = "flex flex-col items-center gap-2.5 text-center text-sm font-semibold leading-tight"
  const content = (
    <>
      {team && <Image src={team.logo} alt="" width={56} height={56} className="size-14 object-contain" />}
      <span className="text-balance">
        {team?.name ?? code}
        {shootsFirst && (
          <>
            <span aria-hidden="true">*</span>
            <span className="sr-only"> (first shot)</span>
          </>
        )}
      </span>
    </>
  )

  return (
    <span className="flex min-w-0 flex-col items-center gap-1.5 text-center">
      {inDialog && team ? (
        <TeamLink code={code} className={className}>{content}</TeamLink>
      ) : (
        <span className={className}>{content}</span>
      )}
      {inDialog && <SeasonTeamRecord code={code} />}
    </span>
  )
}

function Matchup({ fixture, teams, inDialog = false }: {
  fixture: Fixture
  teams: [Team | undefined, Team | undefined]
  inDialog?: boolean
}) {
  const { teamA, teamB, scoreA, scoreB } = fixture
  const seedA = gamedaySeeds.get(teamA)
  const seedB = gamedaySeeds.get(teamB)
  const firstTeam = inDialog && seedA !== undefined && seedB !== undefined
    ? seedA < seedB ? teamA : teamB
    : undefined

  const score = (
    <PublicScore game={fixture.game}>
      <span className="flex h-14 items-center justify-center gap-1.5">
        <span className="min-w-6 text-center text-lg font-bold tabular-nums">{scoreA}</span>
        <span className="text-xs font-medium text-muted-foreground">
          {fixture.status === "completed" ? "–" : "vs"}
        </span>
        <span className="min-w-6 text-center text-lg font-bold tabular-nums">{scoreB}</span>
      </span>
    </PublicScore>
  )

  return (
    <span className="grid min-h-32 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2 px-3 py-4 sm:px-4">
      <FixtureTeam code={teamA} team={teams[0]} inDialog={inDialog} shootsFirst={firstTeam === teamA} />
      {inDialog && fixture.status !== "completed" ? <AdminScoreTrigger>{score}</AdminScoreTrigger> : score}
      <FixtureTeam code={teamB} team={teams[1]} inDialog={inDialog} shootsFirst={firstTeam === teamB} />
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
    <div className="space-y-3 border-t bg-muted/20 px-4 py-4 sm:px-6">
      <FixtureShots fixture={fixture} teams={teams} />
      <FixtureStats fixture={fixture} teams={teams} />
    </div>
  )

  return (
    <FixtureDialog
      title={`Game ${game}${resultLabel ? ` · ${resultLabel}` : ""}`}
      description={timeAndTable}
      card={
        <>
          <span className="flex items-center justify-between gap-3 border-b bg-muted/30 px-4 py-2.5 text-xs">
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
          fixture={`${fixture.round}-${game}`}
          game={game}
          teams={[
            { code: fixture.teamA, name: teams[0]?.name ?? fixture.teamA, logo: teams[0]?.logo, color: teams[0]?.color },
            { code: fixture.teamB, name: teams[1]?.name ?? fixture.teamB, logo: teams[1]?.logo, color: teams[1]?.color },
          ]}
          starter={(gamedaySeeds.get(fixture.teamA) ?? Infinity) < (gamedaySeeds.get(fixture.teamB) ?? Infinity) ? 0 : 1}
          matchup={<Matchup fixture={fixture} teams={teams} inDialog />}
        >
          {gameDetails}
        </LiveTracker>
      ) : (
        <>
          <Matchup fixture={fixture} teams={teams} inDialog />
          {gameDetails}
        </>
      )}
    </FixtureDialog>
  )
}
