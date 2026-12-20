import type { Metadata } from "next"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongLeagueTable } from "@/components/bape/BeerPongLeagueTable"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BeerPongPlayoffBracket } from "@/components/bape/BeerPongPlayoffBracket"
import { BeerPongScheduleBanner } from "@/components/bape/BeerPongScheduleBanner"
import { BeerPongScheduleNav } from "@/components/bape/BeerPongScheduleNav"
import { get2027PlayoffBracket, playoffs2027 } from "@/lib/data/beerpong/playoffs-2027"
import { BEERPONG_2027_STANDINGS } from "@/lib/data/beerpong/standings-2027"

export const metadata: Metadata = {
  title: "2027 Playoffs | Bape Beer Pong League",
  description: "The 2027 playoff bracket and current Bape Beer Pong League standings.",
}

export default function BeerPong2027PlayoffsPage() {
  const isPreview = BEERPONG_2027_STANDINGS.every(({ mp }) => mp === 0)
  const seeds = isPreview
    ? BEERPONG_2027_STANDINGS.map((team, index) => ({ ...team, rank: index + 1 }))
    : BEERPONG_2027_STANDINGS
  const matches = get2027PlayoffBracket(seeds, isPreview ? {} : undefined)

  return (
    <BapePageShell>
      <div className="space-y-6 sm:space-y-8">
        <BeerPongPageHeader titleAs="p" />
        <BeerPongScheduleBanner title="2027 Playoffs" date={playoffs2027.date} />

        <BeerPongScheduleNav currentHref={playoffs2027.href} />

        <section aria-labelledby="playoff-bracket" className="space-y-3">
          <h2 id="playoff-bracket" className="text-2xl font-bold tracking-tight">Playoff bracket</h2>
          <BeerPongPlayoffBracket matches={matches} standings={seeds} />
        </section>

        <section aria-labelledby="playoff-standings" className="space-y-3">
          <h2 id="playoff-standings" className="text-2xl font-bold tracking-tight">Current standings</h2>
          <BeerPongLeagueTable standings={BEERPONG_2027_STANDINGS} />
        </section>
      </div>
    </BapePageShell>
  )
}
