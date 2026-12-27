"use client"

import { useSearchParams } from "next/navigation"
import { Suspense, useEffect, useState, type ReactNode } from "react"

import { Tabs } from "@/components/ui/tabs"
import { seasonArchiveTabs } from "./archive-tabs"

function ArchiveTabFromUrl({ onSelect }: { onSelect: (tab: string) => void }) {
  const tab = useSearchParams().get("tab")

  useEffect(() => {
    onSelect(seasonArchiveTabs.find(({ value }) => value === tab)?.value ?? "overview")
  }, [tab, onSelect])

  return null
}

export function SeasonArchiveTabs({ children }: { children: ReactNode }) {
  const [selectedTab, setSelectedTab] = useState("overview")

  return (
    <Tabs value={selectedTab} onValueChange={setSelectedTab} className="gap-5">
      <Suspense fallback={null}>
        <ArchiveTabFromUrl onSelect={setSelectedTab} />
      </Suspense>
      {children}
    </Tabs>
  )
}
