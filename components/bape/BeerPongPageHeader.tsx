import Link from "next/link"
import Image from "next/image"

import { BeerPongSectionNav } from "@/components/bape/BeerPongSectionNav"

import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"
import { cn } from "@/lib/utils"

export const BEERPONG_CHAMPION_BANNER_CLASS =
  "w-full max-w-28 rounded-b-md border border-t-2 border-[#a68b59]/55 bg-[#f5f0e6] px-1.5 py-1.5 text-center text-stone-900 dark:bg-[#1c1917] dark:text-stone-100 sm:p-2"

export function BeerPongPageHeader({
  mobileOnly = false,
  showChampionBanner = true,
}: {
  mobileOnly?: boolean
  showChampionBanner?: boolean
}) {
  const Title = mobileOnly ? "p" : "h1"

  return (
    <header className={cn(
      "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 gap-y-2 border-b border-border px-1 pb-2 sm:gap-x-3 sm:gap-y-4 sm:pb-4",
      showChampionBanner && !mobileOnly && "sm:grid-cols-[auto_minmax(0,1fr)_auto]",
      mobileOnly && "sm:hidden",
    )}>
      <Image
        src={BEERPONG_LEAGUE_LOGO}
        alt=""
        width={280}
        height={280}
        sizes="(min-width: 640px) 72px, 48px"
        priority
        className="col-start-1 row-start-1 size-12 object-contain sm:size-[4.5rem]"
      />
      <Title className="col-start-2 row-start-1 min-w-0 text-left text-[clamp(1.5rem,6.5vw,2rem)] font-bold leading-tight tracking-tight sm:text-3xl sm:font-semibold lg:text-4xl">
        <span className="sr-only min-[360px]:not-sr-only">Bape Beer Pong League</span>
        <span aria-hidden="true" className="min-[360px]:hidden">BBPL</span>
      </Title>
      <div className="col-span-full flex items-center justify-between gap-2 sm:contents">
        <BeerPongSectionNav />
        {showChampionBanner && !mobileOnly && (
          <aside aria-label="Past champions" className="w-[4.5rem] shrink-0 self-start sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:w-28">
            <Link
              href="/bape/beerpong/2025-2026"
              className={`block hover:border-[#a68b59] ${BEERPONG_CHAMPION_BANNER_CLASS}`}
            >
              <BeerPongChampionBannerContent />
            </Link>
          </aside>
        )}
      </div>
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
