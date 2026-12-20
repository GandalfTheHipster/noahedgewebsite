import { BEERPONG_2025_26_STANDINGS } from "@/lib/data/beerpong/beerpong"
import { TeamProfileButton } from "@/components/entity/TeamProfileButton"
import {
  BEERPONG_2025_26_PLAYOFFS,
  type BeerPongBracketMatch,
} from "@/lib/data/beerpong/playoffs"
import { cn } from "@/lib/utils"

type SeededTeam = { seed: number; logo: string }
type BracketStanding = { code: string; logo: string; rank?: number }

function PlayoffTeamRow({
  code,
  team,
  placeholder,
  score,
  winner,
  champion,
  featured,
}: {
  code: string | null
  team?: SeededTeam
  placeholder?: string
  score: number | null
  winner: boolean
  champion?: boolean
  featured?: boolean
}) {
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
        {code && team ? (
          <>
            <span className="w-5 shrink-0 text-center text-xs font-semibold tabular-nums text-muted-foreground">
              <span className="sr-only">Seed </span>{team.seed}
            </span>
            <div className="min-w-0 flex-1 xl:flex-initial">
              <TeamProfileButton
                logo={team.logo}
                code={code}
                compact
                showMeta={false}
                labelMode="full"
                className={cn(
                  "min-h-8 w-full text-sm max-xl:[&_img]:size-6",
                  featured && "xl:justify-center xl:[&_img]:size-20 xl:[&>span]:hidden",
                  winner && "text-foreground [&_span]:text-foreground",
                )}
              />
            </div>
          </>
        ) : (
          <span className={cn("flex min-h-8 items-center px-2 text-sm font-medium text-muted-foreground", featured && "xl:min-h-20")}>
            {code ?? placeholder ?? "TBD"}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2 xl:contents">
        {winner && (
          <span className={"text-xs font-semibold text-foreground xl:hidden"}>
            {champion ? "Champion" : "Winner"}
          </span>
        )}
        <span className={cn("min-w-5 pr-1 text-base font-bold tabular-nums xl:pr-0 xl:text-xl", featured && "xl:text-center xl:text-4xl xl:leading-none")}>{score}</span>
      </div>
    </div>
  )
}

function MatchCard({ match, teams }: { match: BeerPongBracketMatch; teams: Map<string, SeededTeam> }) {
  const isFinal = match.round === "grand-final"
  const wonA = match.winner !== null && match.winner === match.teamA
  const wonB = match.winner !== null && match.winner === match.teamB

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
          team={match.teamA === null ? undefined : teams.get(match.teamA)}
          placeholder={match.placeholderA}
          score={match.scoreA}
          winner={wonA}
          featured={isFinal}
          champion={isFinal && wonA}
        />
        <PlayoffTeamRow
          code={match.teamB}
          team={match.teamB === null ? undefined : teams.get(match.teamB)}
          placeholder={match.placeholderB}
          score={match.scoreB}
          winner={wonB}
          featured={isFinal}
          champion={isFinal && wonB}
        />
      </div>
    </article>
  )
}

function RoundColumn({
  title,
  matches,
  teams,
  className,
}: {
  title: string
  matches: BeerPongBracketMatch[]
  teams: Map<string, SeededTeam>
  className?: string
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5 xl:gap-3", className)}>
      <p className="px-1 text-sm font-semibold tracking-tight text-muted-foreground">
        {title}
      </p>
      <div className="grid gap-1.5 sm:grid-cols-2 xl:grid-cols-1 xl:gap-3">{matches.map((match) => <MatchCard key={match.id} match={match} teams={teams} />)}</div>
    </div>
  )
}

export function BeerPongPlayoffBracket({
  matches = BEERPONG_2025_26_PLAYOFFS,
  standings = BEERPONG_2025_26_STANDINGS,
}: {
  matches?: BeerPongBracketMatch[]
  standings?: BracketStanding[]
}) {
  const teams = new Map(standings.map((team, index) => [team.code, { seed: team.rank ?? index + 1, logo: team.logo }]))
  const quarterFinals = matches.filter(
    (match) => match.round === "quarter-final",
  )
  const semiFinals = matches.filter(
    (match) => match.round === "semi-final",
  )
  const grandFinal = matches.filter(
    (match) => match.round === "grand-final",
  )

  return (
    <section className="min-w-0 xl:overflow-hidden xl:rounded-[1.5rem] xl:border xl:bg-card xl:p-5 xl:shadow-sm">
      <div className="grid items-start gap-3 xl:grid-cols-3 xl:gap-5">
        <RoundColumn title="Quarter Finals" matches={quarterFinals} teams={teams} />
        <RoundColumn title="Semi Finals" matches={semiFinals} teams={teams} />
        <RoundColumn title="Grand Final" matches={grandFinal} teams={teams} className="sm:max-xl:[&>div]:grid-cols-1 xl:self-stretch xl:[&>div]:flex-1" />
      </div>
    </section>
  )
}
