import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"

import { seasonArchiveTabs } from "../2025-2026/archive-tabs"

export const metadata: Metadata = {
  title: "History | Bape Beer Pong League",
}

const seasonHref = "/bape/beerpong/2025-2026"

export default function BeerPongHistoryPage() {
  const { title } = BEERPONG_2025_26_ARCHIVE

  return (
    <BapePageShell>
      <div className="flex flex-col gap-8">
        <BeerPongPageHeader />

        <section aria-labelledby="past-seasons" className="rounded-xl border bg-card p-4 sm:p-6">
          <h2 id="past-seasons" className="border-b pb-4 text-2xl font-bold leading-tight tracking-tight">
            Past Seasons
          </h2>
          <ul className="grid gap-x-6 gap-y-7 pt-6">
            <li className="flex items-start gap-3">
              <Image src={BEERPONG_LEAGUE_LOGO} alt="" width={56} height={56} className="size-12 shrink-0 object-contain sm:size-14" />
              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-tight tracking-tight">{title}</h3>
                <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm font-medium text-foreground underline-offset-4">
                  {seasonArchiveTabs.map(({ value, label }) => (
                    <li key={value}>
                      <Link href={value === "overview" ? seasonHref : `${seasonHref}?tab=${value}`} className="hover:underline">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
        </section>
      </div>
    </BapePageShell>
  )
}
