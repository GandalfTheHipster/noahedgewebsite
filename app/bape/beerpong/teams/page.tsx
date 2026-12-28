import type { Metadata } from "next"
import DirectImage from "@/components/ui/DirectImage"
import Link from "next/link"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BEERPONG_2027_TEAMS } from "@/lib/data/beerpong/beerpong"

export const metadata: Metadata = {
  title: "Teams | Bape Beer Pong League",
}

export default function BeerPongTeamsPage() {
  const teams = [...BEERPONG_2027_TEAMS].sort((a, b) => a.name.localeCompare(b.name))

  return (
    <BapePageShell>
      <div className="flex flex-col gap-8">
        <BeerPongPageHeader />

        <ul aria-label="Active Beer Pong teams" className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 lg:grid-cols-3">
          {teams.map((team) => {
            const profile = `/bape/beerpong/teams/${team.code.toLowerCase()}`

            return (
              <li key={team.code} className="min-w-0 text-center sm:text-left">
                <Link
                  href={profile}
                  className="inline-flex max-w-full flex-col items-center gap-2 rounded-md underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:flex-row sm:gap-3"
                >
                  <DirectImage
                    src={team.logo}
                    alt=""
                    width={112}
                    height={112}
                    sizes="(min-width: 640px) 112px, 96px"
                    className="size-24 max-w-full shrink-0 object-contain sm:size-28"
                  />
                  <span className="min-w-0 break-words text-lg font-semibold leading-tight tracking-tight">{team.name}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </BapePageShell>
  )
}
