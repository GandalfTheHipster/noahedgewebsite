import { BEERPONG_2025_26_STANDINGS } from "@/lib/data/beerpong/beerpong"
import { TeamProfileButton } from "@/components/entity/TeamProfileButton"
import {
  BEERPONG_2025_26_PLAYOFFS,
  type BeerPongPlayoffMatch,
} from "@/lib/data/beerpong/playoffs"
import { cn } from "@/lib/utils"

const teamsByCode = Object.fromEntries(
  BEERPONG_2025_26_STANDINGS.map((team, index) => [team.code, { seed: index + 1, logo: team.logo }]),
)

function PlayoffTeamRow({
  code,
  score,
  winner,
  champion,
  featured,
}: {
  code: string
  score: number
  winner: boolean
  champion?: boolean
  featured?: boolean
}) {
  const team = teamsByCode[code]
  if (!team) return null
  const { seed, logo } = team

  return (
    <div
      className={cn(
        "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-2 py-1 xl:gap-3 xl:rounded-xl xl:border xl:px-2.5 xl:py-2",
        featured && "xl:grid-cols-[minmax(0,1fr)_4rem] xl:gap-4 xl:px-4 xl:py-3",
        champion
          ? "border-foreground/30 bg-muted text-foreground"
          : winner
          ? "border-foreground/30 bg-muted text-foreground"
          : "bg-background text-foreground",
      )}
    >
      <div className="flex min-w-0 items-center gap-1.5 xl:gap-2.5">
        <span className="w-5 shrink-0 text-center text-xs font-semibold tabular-nums text-muted-foreground">
          <span className="sr-only">Seed </span>{seed}
        </span>
        <div className="min-w-0 flex-1 xl:flex-initial">
          <TeamProfileButton
            logo={logo}
            code={code}
            compact
            showMeta={false}
            labelMode="full"
            className={cn(
              "min-h-8 w-full text-sm max-xl:[&_img]:size-6",
              featured && "xl:justify-center xl:[&_img]:size-20 xl:[&>span]:hidden",
              champion
                ? "text-foreground [&_span]:text-foreground"
                : winner && "text-foreground [&_span]:text-foreground",
            )}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 xl:contents">
        {winner && (
          <span className={"text-xs font-semibold text-foreground xl:hidden"}>
            {champion ? "Champion" : "Winner"}
          </span>
        )}
        <span className={cn("pr-1 text-base font-bold tabular-nums xl:pr-0 xl:text-xl", featured && "xl:text-center xl:text-4xl xl:leading-none")}>{score}</span>
      </div>
    </div>
  )
}

function MatchCard({ match }: { match: BeerPongPlayoffMatch }) {
  const isFinal = match.round === "grand-final"

  return (
    <article
      aria-label={match.label}
      className={cn(
        "overflow-hidden rounded-lg border bg-card xl:rounded-2xl xl:p-3 xl:shadow-sm",
        isFinal && "border-foreground/25 bg-muted/40 xl:flex xl:flex-col",
      )}
    >
      <div className={cn("grid divide-y xl:gap-2 xl:divide-y-0", isFinal && "xl:flex-1 xl:grid-rows-2")}>
        <PlayoffTeamRow
          code={match.teamA}
          score={match.scoreA}
          winner={match.winner === match.teamA}
          featured={isFinal}
          champion={isFinal && match.winner === match.teamA}
        />
        <PlayoffTeamRow
          code={match.teamB}
          score={match.scoreB}
          winner={match.winner === match.teamB}
          featured={isFinal}
          champion={isFinal && match.winner === match.teamB}
        />
      </div>
    </article>
  )
}

function RoundColumn({
  title,
  matches,
  className,
}: {
  title: string
  matches: BeerPongPlayoffMatch[]
  className?: string
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5 xl:gap-3", className)}>
      <p className="px-1 text-sm font-semibold tracking-tight text-muted-foreground">
        {title}
      </p>
      <div className="grid gap-1.5 sm:grid-cols-2 xl:grid-cols-1 xl:gap-3">{matches.map((match) => <MatchCard key={match.id} match={match} />)}</div>
    </div>
  )
}

export function BeerPongPlayoffBracket() {
  const quarterFinals = BEERPONG_2025_26_PLAYOFFS.filter(
    (match) => match.round === "quarter-final",
  )
  const semiFinals = BEERPONG_2025_26_PLAYOFFS.filter(
    (match) => match.round === "semi-final",
  )
  const grandFinal = BEERPONG_2025_26_PLAYOFFS.filter(
    (match) => match.round === "grand-final",
  )

  return (
    <section className="min-w-0 xl:overflow-hidden xl:rounded-[1.5rem] xl:border xl:bg-card xl:p-5 xl:shadow-sm">
      <div className="grid items-start gap-3 xl:grid-cols-3 xl:gap-5">
        <RoundColumn title="Quarter Finals" matches={quarterFinals} />
        <RoundColumn title="Semi Finals" matches={semiFinals} />
        <RoundColumn title="Grand Final" matches={grandFinal} className="sm:max-xl:[&>div]:grid-cols-1 xl:self-stretch xl:[&>div]:flex-1" />
      </div>
    </section>
  )
}
