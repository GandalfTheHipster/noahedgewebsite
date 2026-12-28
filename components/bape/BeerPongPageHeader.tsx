import DirectImage from "@/components/ui/DirectImage"
import type { ReactNode } from "react"

import { BapePageTitle } from "@/components/bape/BapePageChrome"
import { BeerPongSectionNav } from "@/components/bape/BeerPongSectionNav"
import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"

export function BeerPongPageHeader({
  seasonTitle,
  titleAs,
  mobileScheduleNav,
}: {
  seasonTitle?: string
  titleAs?: "h1" | "p"
  mobileScheduleNav?: ReactNode
}) {
  return (
    <header className="flex flex-col gap-4 sm:gap-5">
      <BapePageTitle as={titleAs}>
        <span className="flex items-center justify-center gap-3 font-extrabold sm:justify-start sm:gap-4">
          <DirectImage
            src={BEERPONG_LEAGUE_LOGO}
            alt=""
            width={64}
            height={64}
            className="size-12 shrink-0 object-contain sm:size-14"
          />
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
        </span>
      </BapePageTitle>
      <BeerPongSectionNav mobileScheduleNav={mobileScheduleNav} />
    </header>
  )
}
