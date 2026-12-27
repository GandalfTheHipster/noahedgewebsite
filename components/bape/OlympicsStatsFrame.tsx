import type { ReactNode } from "react"

import { BapePageShell, BapePageTitle } from "@/components/bape/BapePageChrome"
import { OlympicsStatsNav } from "@/components/bape/OlympicsStatsNav"
import { TrophyAnimation } from "@/components/sports-animations"

export function OlympicsStatsFrame({
  children,
}: {
  children: ReactNode
}) {
  return (
    <BapePageShell>
      <div className="flex flex-col gap-5 sm:gap-8">
        <header className="flex flex-col gap-2.5 sm:gap-3">
          <BapePageTitle>
            <span className="flex items-center justify-center gap-2 sm:justify-start">
              <span>Bape Olympics Stats</span>
              <span className="grid size-7 shrink-0 place-items-center sm:hidden">
                <TrophyAnimation besideTitle />
              </span>
            </span>
          </BapePageTitle>
          <OlympicsStatsNav />
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </BapePageShell>
  )
}
