import { TeamProfileButton } from "@/components/entity/TeamProfileButton"
import type { BeerPongFixture } from "@/lib/data/beerpong/BeerPongFixture"
import { cn } from "@/lib/utils"

type CompletedFixture = BeerPongFixture & {
  scoreA: number
  scoreB: number
}

function isCompletedFixture(
  fixture: BeerPongFixture,
): fixture is CompletedFixture {
  return fixture.status === "completed" && fixture.scoreA !== null && fixture.scoreB !== null
}

function ResultScore({ score, winner }: { score: number; winner: boolean }) {
  return (
    <span className={cn(
      "min-w-3 text-center tabular-nums",
      winner ? "font-bold text-emerald-700 dark:text-emerald-300" : "font-medium text-foreground",
    )}>
      {winner && <span className="sr-only">Winner, </span>}
      {score}
    </span>
  )
}

function ResultMatch({ fixture }: { fixture: CompletedFixture }) {
  const { teamA, teamB, scoreA, scoreB } = fixture
  const teamClassName = "min-h-10 [&_img]:size-6 [&_.truncate]:whitespace-normal [&_.truncate]:text-xs"

  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-2 py-0.5 sm:px-3">
      <TeamProfileButton
        code={teamA}
        compact
        align="right"
        labelMode="short"
        showMeta={false}
        className={teamClassName}
      />
      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <ResultScore score={scoreA} winner={scoreA > scoreB} />
        <span aria-hidden="true">–</span>
        <ResultScore score={scoreB} winner={scoreB > scoreA} />
      </div>
      <TeamProfileButton
        code={teamB}
        compact
        labelMode="short"
        showMeta={false}
        className={teamClassName}
      />
    </li>
  )
}

export function BeerPongSeasonResults({
  fixtures,
}: {
  fixtures: BeerPongFixture[]
}) {
  const rounds = fixtures
    .filter(isCompletedFixture)
    .reduce<CompletedFixture[][]>((groups, fixture) => {
      const roundIndex = fixture.round - 1
      const currentRound = groups[roundIndex] ?? []
      currentRound.push(fixture)
      groups[roundIndex] = currentRound
      return groups
    }, [])
    .filter(Boolean)
    .map((round) => [...round].sort((a, b) => a.game - b.game))

  return (
    <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
      {rounds.map((round) => {
        const roundNumber = round[0].round

        return (
          <section key={roundNumber} className="grid min-w-0 content-start gap-2">
            <h3 className="px-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Round {roundNumber}
            </h3>
            <ul className="divide-y overflow-hidden rounded-xl border border-border/75 bg-background">
              {round.map((fixture) => (
                <ResultMatch
                  key={`${fixture.round}-${fixture.game}-${fixture.teamA}-${fixture.teamB}`}
                  fixture={fixture}
                />
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
