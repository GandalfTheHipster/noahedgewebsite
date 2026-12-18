import type { ReactNode } from "react"

import { BapePageShell, BapePageTitle, pageHeader } from "@/components/bape/BapePageChrome"
import { OlympicsStatsNav } from "@/components/bape/OlympicsStatsNav"

export function OlympicsStatsFrame({
  children,
}: {
  children: ReactNode
}) {
  return (
    <BapePageShell>
      <div className="flex flex-col gap-5 sm:gap-8">
        <header className={pageHeader}>
          <BapePageTitle>Bape Olympics Stats Hub</BapePageTitle>
          <OlympicsStatsNav />
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </BapePageShell>
  )
}
