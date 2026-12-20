import Image from "next/image"

import { BapePageTitle } from "@/components/bape/BapePageChrome"
import { BeerPongSectionNav } from "@/components/bape/BeerPongSectionNav"
import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"

export function BeerPongPageHeader({
  seasonTitle,
  titleAs,
}: {
  seasonTitle?: string
  titleAs?: "h1" | "p"
}) {
  return (
    <header className="flex flex-col gap-4 border-b border-border pb-2.5 sm:gap-5 sm:pb-3">
      <BapePageTitle as={titleAs}>
        <span className="inline-flex items-center gap-2 font-extrabold sm:gap-3">
          {seasonTitle ? <span>{seasonTitle}</span> : (
            <>
              <span className="sr-only">Bape Beer Pong League</span>
              <span aria-hidden="true" className="whitespace-nowrap">
                <span className="min-[320px]:hidden">BBPL</span>
                <span className="hidden min-[320px]:inline">
                  <span className="hidden min-[380px]:inline">Bape </span>
                  Beer Pong
                  <span className="hidden min-[520px]:inline"> League</span>
                </span>
              </span>
            </>
          )}
          <Image
            src={BEERPONG_LEAGUE_LOGO}
            alt=""
            width={56}
            height={56}
            className="size-[0.95em] shrink-0 object-contain"
          />
        </span>
      </BapePageTitle>
      <BeerPongSectionNav />
    </header>
  )
}
