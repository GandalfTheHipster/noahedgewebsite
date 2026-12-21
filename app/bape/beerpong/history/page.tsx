import type { Metadata } from "next"

import { BapePageShell, BapeSectionHeader } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { CompetitionCard, competitionResultProfile } from "@/components/bape/CompetitionCard"
import { TeamProfileButton } from "@/components/entity/TeamProfileButton"
import { BEERPONG_2025_26_TEAMS, BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"

export const metadata: Metadata = {
  title: "History | Bape Beer Pong League",
}

const pastSeasons = [
  { ...BEERPONG_2025_26_ARCHIVE, href: "/bape/beerpong/2025-2026" },
]

export default function BeerPongHistoryPage() {
  return (
    <BapePageShell>
      <div className="flex flex-col gap-5 sm:gap-8">
        <BeerPongPageHeader />

        <section className="flex flex-col gap-5">
          <BapeSectionHeader title="Past Seasons" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {pastSeasons.map(({ title, href, photo, champion, runnerUpCode }) => {
              const runnerUp = BEERPONG_2025_26_TEAMS.find(({ code }) => code === runnerUpCode)
              const honours = [
                { label: "Champion", team: champion },
                { label: "Runner-up", team: runnerUp },
              ]

              return (
                <CompetitionCard
                  key={href}
                  href={href}
                  title={title}
                  subtitle="Bape Beer Pong League"
                  photo={photo}
                  logo={BEERPONG_LEAGUE_LOGO}
                  accent="amber"
                  results={honours.flatMap(({ label, team }) => team ? [{
                    label,
                    value: (
                      <TeamProfileButton
                        code={team.code}
                        logo={team.logo}
                        compact
                        showMeta={false}
                        labelMode="full"
                        className={competitionResultProfile}
                      />
                    ),
                  }] : [])}
                />
              )
            })}
          </div>
        </section>
      </div>
    </BapePageShell>
  )
}
