import Link from "next/link"
import { CupAnimation } from "@/components/sports-animations"
import Image from "next/image"

import { BeerPongSectionNav } from "@/components/bape/BeerPongSectionNav"

import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"

export const BEERPONG_LEAGUE_LOGO = "https://i.postimg.cc/ZR6kb86T/beerponglogo.png"

export const BEERPONG_CHAMPION_BANNER_CLASS =
  "w-full max-w-28 rounded-b-md border border-t-2 border-[#a68b59]/55 bg-[#f5f0e6] px-1.5 py-1.5 text-center text-stone-900 dark:bg-[#1c1917] dark:text-stone-100 sm:p-2"

export function BeerPongPageHeader() {
  return (
    <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2 border-b border-border px-1 pb-2 sm:gap-x-6 sm:gap-y-4 sm:pb-4">
      <h1 className="flex w-fit max-w-full items-center gap-2 text-[clamp(1.875rem,8.5vw,2.25rem)] font-bold leading-tight tracking-tight sm:text-3xl sm:font-semibold lg:text-4xl">
        <span className="min-w-0 text-balance">Bape Beer Pong League</span>
        <CupAnimation besideTitle />
      </h1>
      <div className="col-start-2 row-start-1 flex items-center gap-3 sm:row-span-2">
        <aside aria-label="Past champions" className="w-[clamp(4.5rem,24vw,7rem)] self-start">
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
          className="hidden size-[4.5rem] object-contain sm:block"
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
