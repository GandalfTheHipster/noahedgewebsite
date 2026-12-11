import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"

export default function BeerPongTeamsPage() {
  return (
    <BapePageShell>
      <div className="flex flex-col gap-8">
        <BeerPongPageHeader />

        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {BEERPONG_TEAMS.map((team) => (
            <li key={team.code}>
              <Link
                href={`/bape/beerpong/teams/${team.code.toLowerCase()}`}
                className="flex h-full items-center gap-4 rounded-xl border bg-card p-4 transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-ring"
              >
                <Image src={team.logo} alt="" width={64} height={64} className="size-16 shrink-0 object-contain" />
                <span className="flex-1 font-semibold">{team.name}</span>
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </BapePageShell>
  )
}
