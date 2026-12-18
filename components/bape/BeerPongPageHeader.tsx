import { BapePageTitle, pageHeader } from "@/components/bape/BapePageChrome"
import { BeerPongSectionNav } from "@/components/bape/BeerPongSectionNav"

export function BeerPongPageHeader({ seasonTitle }: { seasonTitle?: string }) {
  return (
    <header className={pageHeader}>
      <BapePageTitle>
        {seasonTitle ?? (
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
      </BapePageTitle>
      <BeerPongSectionNav />
    </header>
  )
}
