import Link from "next/link"
import { CupAnimation } from "@/components/sports-animations"
import Image from "next/image"

import { BeerPongSectionNav } from "@/components/bape/BeerPongSectionNav"

import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"
import { cn } from "@/lib/utils"

export const BEERPONG_CHAMPION_BANNER_CLASS =
  "w-full max-w-28 rounded-b-md border border-t-2 border-[#a68b59]/55 bg-[#f5f0e6] px-1.5 py-1.5 text-center text-stone-900 dark:bg-[#1c1917] dark:text-stone-100 sm:p-2"

export function BeerPongPageHeader({ isHome = false }: { isHome?: boolean }) {
  return (
    <header className={cn(
      "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2 border-b border-border px-1 pb-2 sm:gap-x-6 sm:gap-y-4 sm:pb-4",
      isHome && "max-sm:grid-cols-1 max-sm:justify-items-center max-sm:gap-y-3",
    )}>
      <h1 className={cn(
        "flex w-fit max-w-full items-center gap-2 text-[clamp(1.875rem,8.5vw,2.25rem)] font-bold leading-tight tracking-tight sm:text-3xl sm:font-semibold lg:text-4xl",
        isHome && "max-sm:text-center",
      )}>
        <span className="min-w-0 text-balance">Bape Beer Pong League</span>
        <span className={isHome ? "hidden sm:contents" : "contents"}>
          <CupAnimation besideTitle />
        </span>
      </h1>
      <div className={cn(
        "col-start-2 row-start-1 flex items-center gap-3 sm:row-span-2",
        isHome && "max-sm:col-start-1 max-sm:row-start-2",
      )}>
        <aside aria-label="Past champions" className={cn(
          "w-[clamp(4.5rem,24vw,7rem)] self-start",
          isHome && "max-sm:hidden",
        )}>
          <Link
            href="/bape/beerpong/2025-2026"
            className={`block hover:border-[#a68b59] ${BEERPONG_CHAMPION_BANNER_CLASS}`}
          >
            <BeerPongChampionBannerContent />
          </Link>
        </aside>
        <Image
          src={BEERPONG_LEAGUE_LOGO}
          alt="Bape Beer Pong League logo"
          width={280}
          height={280}
          priority
          className={cn(
            "size-[4.5rem] object-contain",
            isHome ? "max-sm:size-[clamp(11rem,52vw,14rem)]" : "hidden sm:block",
          )}
        />
      </div>
      <BeerPongSectionNav />
    </header>
  )
}

export function BeerPongChampionBannerContent({ showSeason = true }: { showSeason?: boolean }) {
  const { season, champion } = BEERPONG_2025_26_ARCHIVE

  return (
    <>
      <Image src={champion.logo} alt="" width={32} height={32} className="mx-auto mb-0.5 size-6 object-contain sm:mb-1 sm:size-8" />
      <p className="break-words text-[10px] font-medium leading-tight sm:text-xs">{champion.name}</p>
      <p className="font-serif text-[clamp(0.6875rem,3.1vw,1rem)] leading-tight text-[#775b2f] dark:text-[#d6bd8e]">Champions</p>
      {showSeason && (
        <p className="text-[10px] tabular-nums sm:text-xs text-stone-600 dark:text-stone-400">{season}</p>
      )}
    </>
  )
}
