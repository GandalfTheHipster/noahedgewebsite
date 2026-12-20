import { TeamProfileButton } from "@/components/entity/TeamProfileButton"
import { getCompletedBeerPongRounds, type BeerPongFixture, type CompletedBeerPongFixture } from "@/lib/data/beerpong/BeerPongFixture"
import { cn } from "@/lib/utils"

function ResultScore({ score, winner }: { score: number; winner: boolean }) {
  return (
    <span className={cn(
      "min-w-3 text-center tabular-nums",
      winner ? "font-bold text-foreground" : "font-medium text-foreground",
    )}>
      {winner && <span className="sr-only">Winner, </span>}
      {score}
    </span>
  )
}

type SeasonTeam = { code: string; logo: string }

function ResultMatch({ fixture, teams }: { fixture: CompletedBeerPongFixture; teams: SeasonTeam[] }) {
  const { teamA, teamB, scoreA, scoreB } = fixture
  const teamClassName = "min-h-10 [&_img]:size-6 [&_.truncate]:whitespace-normal [&_.truncate]:text-xs"

  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-2 py-0.5 sm:px-3">
      <TeamProfileButton
        code={teamA}
        logo={teams.find((team) => team.code === teamA)?.logo}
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
        logo={teams.find((team) => team.code === teamB)?.logo}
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
  teams,
}: {
  teams: SeasonTeam[]
  fixtures: BeerPongFixture[]
}) {
  const rounds = getCompletedBeerPongRounds(fixtures)

  return (
    <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
      {rounds.map(({ round, matches }) => {
        return (
          <section key={round} className="grid min-w-0 content-start gap-2">
            <h3 className="px-1 text-sm font-semibold tracking-tight text-muted-foreground">
              Round {round}
            </h3>
            <ul className="divide-y overflow-hidden rounded-xl border border-border/75 bg-background">
              {matches.map((fixture) => (
                <ResultMatch
                  key={`${fixture.round}-${fixture.game}-${fixture.teamA}-${fixture.teamB}`}
                  fixture={fixture}
                  teams={teams}
                />
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
