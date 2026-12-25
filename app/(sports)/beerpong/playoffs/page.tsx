import type { Metadata } from "next"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BeerPongScheduleBanner } from "@/components/bape/BeerPongScheduleBanner"
import { BeerPongScheduleNav } from "@/components/bape/BeerPongScheduleNav"

import { playoffs2027 } from "@/lib/data/beerpong/playoffs-2027"
import { PlayoffStandings } from "./playoff-standings"

export const metadata: Metadata = {
  title: "2027 Playoffs | Bape Beer Pong League",
  description: "The 2027 playoff bracket and current Bape Beer Pong League standings.",
}

export default function BeerPong2027PlayoffsPage() {
  return (
    <BapePageShell>
      <div className="space-y-6 sm:space-y-8">
        <BeerPongPageHeader titleAs="p" mobileScheduleNav={<BeerPongScheduleNav currentHref={playoffs2027.href} />} />
        <BeerPongScheduleBanner title="2027 Playoffs" date={playoffs2027.date} />

        <div className="hidden sm:block"><BeerPongScheduleNav currentHref={playoffs2027.href} /></div>

        <PlayoffStandings />
      </div>
    </BapePageShell>
  )
}
