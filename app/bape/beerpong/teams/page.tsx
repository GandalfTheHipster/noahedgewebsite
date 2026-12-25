import type { Metadata } from "next"
import Image from "next/image"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"

export const metadata: Metadata = {
  title: "Teams | Bape Beer Pong League",
}

export default function BeerPongTeamsPage() {
  const teams = [...BEERPONG_TEAMS].sort((a, b) => a.name.localeCompare(b.name))

  return (
    <BapePageShell>
      <div className="flex flex-col gap-8">
        <BeerPongPageHeader />

        <section aria-labelledby="all-teams" className="rounded-xl border bg-card p-4 sm:p-6">
          <h2 id="all-teams" className="border-b pb-4 text-2xl font-bold leading-tight tracking-tight">
            All Teams
          </h2>
          <ul className="grid gap-x-6 gap-y-7 pt-6 sm:grid-cols-2 lg:grid-cols-3">
            {teams.map((team) => {
              const profile = `/bape/beerpong/teams/${team.code.toLowerCase()}`

              return (
                <li key={team.code} className="flex items-center gap-3">
                  <Image src={team.logo} alt="" width={56} height={56} className="size-12 shrink-0 object-contain sm:size-14" />
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold leading-tight tracking-tight">{team.name}</h3>
                    <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm font-medium text-foreground underline-offset-4">
                      {[
                        { label: "Profile", href: profile },
                        { label: "Stats", href: `${profile}#stats` },
                        { label: "Schedule", href: `${profile}#schedule` },
                      ].map(({ label, href }) => (
                        <li key={label}>
                          <a href={href} aria-label={`${team.name} ${label}`} className="hover:underline">
                            {label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </BapePageShell>
  )
}
