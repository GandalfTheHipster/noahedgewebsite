import type { Metadata } from "next"

import { BapePageShell, BapeSectionHeader } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { CompetitionCard, competitionResultProfile } from "@/components/bape/CompetitionCard"
import { PersonProfileButtonByName } from "@/components/entity/PersonProfileButton"
import { TeamProfileButton } from "@/components/entity/TeamProfileButton"
import { BEERPONG_2025_26_TEAMS, BEERPONG_2027_TEAMS, BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"
import { TURNBULL_2023 } from "@/lib/data/beerpong/turnbull-2023"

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
          <BapeSectionHeader title="Seasons and tournaments" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            <CompetitionCard
              href="/beerpong"
              title="2027 Season"
              subtitle="Bape Beer Pong League"
              logo={BEERPONG_LEAGUE_LOGO}
              logoOverPhoto
              teamLogos={BEERPONG_2027_TEAMS}
              accent="green"
              titleAside={
                <dl className="shrink-0">
                  <dt className="text-xs font-medium text-muted-foreground">Status</dt>
                  <dd className="text-sm font-medium text-emerald-700 dark:text-emerald-400">Preseason</dd>
                </dl>
              }
            />
            {pastSeasons.map(({ title, href, photo, champion }) => (
              <CompetitionCard
                key={href}
                href={href}
                title={title}
                subtitle="Bape Beer Pong League"
                photo={photo}
                tintPhoto
                logo={BEERPONG_LEAGUE_LOGO}
                logoOverPhoto
                teamLogos={BEERPONG_2025_26_TEAMS}
                accent="maroon"
                titleAside={
                  <dl className="grid max-w-[45%] shrink-0 gap-2 [&_dd>button]:relative [&_dd>button]:z-20">
                    <div>
                      <dt className="text-xs font-medium text-muted-foreground">Winner</dt>
                      <dd className="text-sm font-medium">
                        <TeamProfileButton
                          code={champion.code}
                          logo={champion.logo}
                          compact
                          showMeta={false}
                          labelMode="full"
                          className={competitionResultProfile}
                        />
                      </dd>
                    </div>
                  </dl>
                }
              />
            ))}
            <CompetitionCard
              href={TURNBULL_2023.href}
              title="andrew turnbull"
              subtitle="Tournament 2023"
              photo={TURNBULL_2023.photo}
              photoPosition="center 25%"
              tintPhoto
              logo={TURNBULL_2023.logo}
              logoOverPhoto
              accent="cream"
              titleAside={
                <dl className="grid max-w-[45%] shrink-0 gap-2 [&_dd>button]:relative [&_dd>button]:z-20">
                  <div>
                    <dt className="text-xs font-medium text-muted-foreground">Winner</dt>
                    <dd className="text-sm font-medium">
                      <PersonProfileButtonByName name={TURNBULL_2023.winner} className={competitionResultProfile} />
                    </dd>
                  </div>
                </dl>
              }
            />
          </div>
        </section>
      </div>
    </BapePageShell>
  )
}
