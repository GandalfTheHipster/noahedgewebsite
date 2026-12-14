import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { BapePageShell, BapePanel } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { buttonVariants } from "@/components/ui/button"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"

export default function BeerPong2026SeasonPage() {
  const { season, champion } = BEERPONG_2025_26_ARCHIVE

  return (
    <BapePageShell>
      <div className="flex flex-col gap-5 sm:gap-8">
        <BeerPongPageHeader showChampionBanner={false} />
        <BapePanel className="grid overflow-hidden rounded-xl sm:grid-cols-[minmax(0,1fr)_minmax(16rem,0.72fr)]">
          <section aria-labelledby="season-heading" className="px-5 py-7 sm:px-8 sm:py-10 lg:p-10">
            <h2 id="season-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              2027 Season
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">Information coming soon.</p>
            <Link
              href="/bape/beerpong/history"
              className={buttonVariants({ variant: "outline", className: "mt-5 gap-2 sm:mt-7" })}
            >
              View history
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </section>
          <Link
            href="/bape/beerpong/2025-2026"
            className="group flex items-center gap-3 border-t border-amber-900/15 bg-[#f6f1e8] px-5 py-5 text-stone-900 transition-colors hover:bg-[#eee5d6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring dark:border-amber-100/15 dark:bg-[#24211c] dark:text-stone-100 dark:hover:bg-[#302a22] sm:gap-4 sm:border-l sm:border-t-0 sm:px-6 lg:px-8"
          >
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-amber-900/15 bg-white/60 dark:border-amber-100/15 dark:bg-white/10 sm:size-14">
              <Image src={champion.logo} alt="" width={40} height={40} className="size-8 object-contain sm:size-10" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#775b2f] dark:text-[#d6bd8e]">{season} Champions</p>
              <p className="mt-0.5 text-lg font-semibold leading-tight tracking-tight sm:text-xl">{champion.name}</p>
            </div>
            <ArrowRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-[#775b2f] dark:text-[#d6bd8e] motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
          </Link>
        </BapePanel>
      </div>
    </BapePageShell>
  )
}
