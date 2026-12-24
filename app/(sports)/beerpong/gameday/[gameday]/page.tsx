import { Clock3 } from "lucide-react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BeerPongScheduleBanner } from "@/components/bape/BeerPongScheduleBanner"
import { BeerPongScheduleNav } from "@/components/bape/BeerPongScheduleNav"
import { BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"
import { formatGamedayTime, gamedayHours, gamedays2027 } from "@/lib/data/beerpong/gameday-2027"

import { FixtureCard } from "./fixture-card"
import { FixtureList } from "./fixture-list"
import { Scoreboard } from "./scoreboard"

type GamedayPageProps = { params: Promise<{ gameday: string }> }

export function generateStaticParams() {
  return gamedays2027.map(({ slug }) => ({ gameday: slug }))
}

function getGameday(slug: string) {
  return gamedays2027.find((day) => day.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: GamedayPageProps): Promise<Metadata> {
  const { label } = getGameday((await params).gameday)
  return {
    title: `${label} · 2027 | Bape Beer Pong League`,
    description: `${label} fixtures, scores and game stats for the 2027 Bape Beer Pong League.`,
  }
}

const teams = new Map(BEERPONG_TEAMS.map((team) => [team.code, team]))

export default async function BeerPongGamedayPage({ params }: GamedayPageProps) {
  const gameday = getGameday((await params).gameday)
  const fixtureTeamCodes = new Set(gameday.fixtures.flatMap(({ teamA, teamB }) => [teamA, teamB]))
  const teamFilters = [...fixtureTeamCodes]
    .map((code) => {
      const team = teams.get(code)
      return { code, name: team?.name ?? code, logo: team?.logo, color: team?.color }
    })
    .sort((a, b) => a.name.localeCompare(b.name))

  return (
    <BapePageShell>
      <div className="space-y-6 sm:space-y-8">
        <BeerPongPageHeader titleAs="p" />

        <BeerPongScheduleBanner title={gameday.label} date={gameday.date}>
          <span className="flex items-center gap-2">
            <Clock3 aria-hidden="true" className="size-4 shrink-0" />
            <span><time dateTime={gamedayHours.start}>{formatGamedayTime(gamedayHours.start)}</time>{"–"}<time dateTime={gamedayHours.end}>{formatGamedayTime(gamedayHours.end)}</time></span>
          </span>
        </BeerPongScheduleBanner>

        <BeerPongScheduleNav currentHref={gameday.href} />

        <section aria-labelledby="gameday-fixtures" className="space-y-4">
          <h2 id="gameday-fixtures" className="text-2xl font-bold tracking-tight">Fixtures</h2>
          <Scoreboard key={gameday.slug} round={gameday.slug.split("-")[1]}>
            <FixtureList
              teams={teamFilters}
              fixtures={gameday.fixtures.map((fixture) => ({
                game: fixture.game,
                teamA: fixture.teamA,
                teamB: fixture.teamB,
                card: (
                  <FixtureCard
                    fixture={fixture}
                    teams={[teams.get(fixture.teamA), teams.get(fixture.teamB)]}
                    gameday={{ label: gameday.label, date: gameday.date }}
                  />
                ),
              }))}
            />
          </Scoreboard>
        </section>
      </div>
    </BapePageShell>
  )
}
