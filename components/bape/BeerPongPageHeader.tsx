import Image from "next/image"

import { BeerPongSectionNav } from "@/components/bape/BeerPongSectionNav"

import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"
import { cn } from "@/lib/utils"

export function BeerPongPageHeader({ mobileOnly = false }: { mobileOnly?: boolean }) {
  const Title = mobileOnly ? "p" : "h1"

  return (
    <header className={cn(
      "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 gap-y-2 border-b border-border px-1 pb-2 sm:gap-x-3 sm:gap-y-4 sm:pb-4",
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
      <BeerPongSectionNav />
    </header>
  )
}
