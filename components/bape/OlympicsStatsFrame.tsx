import type { ReactNode } from "react"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { OlympicsStatsNav } from "@/components/bape/OlympicsStatsNav"

export function OlympicsStatsFrame({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <BapePageShell>
      <div className="mx-auto max-w-5xl">
        <header className="mb-4 border-b border-border sm:mb-6">
          <h1 className="mb-3 pt-1 text-3xl font-bold tracking-tight text-foreground sm:mb-5 sm:pt-3 sm:text-5xl">{title}</h1>
          <OlympicsStatsNav />
        </header>
        {children}
      </div>
    </BapePageShell>
  )
}
