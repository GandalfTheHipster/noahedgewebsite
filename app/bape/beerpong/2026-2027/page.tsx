import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { BapePageShell, BapePanel } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"

export default function BeerPong2027SeasonPage() {
  const { title: championSeason, champion } = BEERPONG_2025_26_ARCHIVE

  return (
    <BapePageShell>
      <div className="flex flex-col gap-5 sm:gap-8">
        <BeerPongPageHeader />
        <BapePanel className="grid overflow-hidden rounded-xl sm:grid-cols-[minmax(0,1fr)_minmax(16rem,0.72fr)]">
          <section aria-labelledby="season-heading" className="px-5 py-7 sm:px-8 sm:py-10 lg:p-10">
            <h2 id="season-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              2027 Season
            </h2>
            <p className="mt-2 text-lg text-muted-foreground sm:text-xl">
              Returns <time dateTime="2027-02-06" className="font-semibold text-foreground">6 February 2027</time>
            </p>
          </section>
          <section
            aria-labelledby="current-champion-heading"
            className="flex flex-col justify-center border-t border-amber-900/15 bg-[#f6f1e8] px-5 py-5 text-stone-900 dark:border-amber-100/15 dark:bg-[#24211c] dark:text-stone-100 sm:border-l sm:border-t-0 sm:px-6 lg:px-8"
          >
            <h2 id="current-champion-heading" className="text-xs font-semibold uppercase tracking-wider text-[#775b2f] dark:text-[#d6bd8e]">
              Current Champion
            </h2>
            <Link
              href="/bape/beerpong/2025-2026"
              className="group mt-3 flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-4"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-amber-900/15 bg-white/60 dark:border-amber-100/15 dark:bg-white/10 sm:size-14">
                <Image src={champion.logo} alt="" width={40} height={40} className="size-8 object-contain sm:size-10" />
              </div>
              <div className="min-w-0">
                <p className="text-lg font-semibold leading-tight tracking-tight group-hover:underline sm:text-xl">{champion.name}</p>
                <p className="mt-0.5 text-sm text-[#775b2f] dark:text-[#d6bd8e]">{championSeason}</p>
              </div>
              <ArrowRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-[#775b2f] dark:text-[#d6bd8e] motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
            </Link>
          </section>
        </BapePanel>
      </div>
    </BapePageShell>
  )
}
