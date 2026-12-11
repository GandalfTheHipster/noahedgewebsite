import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BEERPONG_CHAMPION_BANNER_CLASS, BeerPongChampionBannerContent, BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { buttonVariants } from "@/components/ui/button"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"
import { cn } from "@/lib/utils"

const seasonHref = "/bape/beerpong/2025-2026"

export default function BeerPongHistoryPage() {
  const { season, photo } = BEERPONG_2025_26_ARCHIVE

  return (
    <BapePageShell>
      <div className="flex flex-col gap-4 sm:gap-8">
        <BeerPongPageHeader />
        <article className="w-full max-w-md overflow-hidden rounded-[1.5rem] border border-amber-400/25 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="p-4 pb-0">
            <Link
              href={seasonHref}
              aria-label={`View the ${season} season`}
              className="group relative grid min-h-52 items-end justify-items-start p-3 overflow-hidden rounded-2xl border border-amber-400/25 bg-muted/30"
            >
              <Image
                src={photo}
                alt=""
                fill
                sizes="(max-width: 480px) 100vw, 416px"
                className="object-cover opacity-90 transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-background/35 to-transparent" />
              <div className={`relative shadow-lg ${BEERPONG_CHAMPION_BANNER_CLASS}`}>
                <BeerPongChampionBannerContent showSeason={false} />
              </div>
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 p-5">
            <h2 className="text-2xl font-semibold tracking-tight">{season.replace("–", "/")} Season</h2>
            <Link href={seasonHref} className={cn(buttonVariants({ variant: "outline" }), "shrink-0")}>
              View season
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </BapePageShell>
  )
}
