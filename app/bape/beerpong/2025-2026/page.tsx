import type { Metadata } from "next"
import { SeasonStats } from "./SeasonStats"
import { seasonArchiveTabs } from "./archive-tabs"
import Image from "next/image"
import Link from "next/link"
import { Suspense, type ReactNode } from "react"

import {
  BapePageShell,
  BapeSectionHeader,
} from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BeerPongPlayoffBracket } from "@/components/bape/BeerPongPlayoffBracket"
import { BeerPongLeagueTable } from "@/components/bape/BeerPongLeagueTable"
import { BeerPongPointsChart } from "@/components/bape/BeerPongPointsChart"
import { BeerPongSeasonResults } from "@/components/bape/BeerPongSeasonResults"
import { OlympicsImageGallery } from "@/components/bape/OlympicsImageGallery"
import { EntityTrigger } from "@/components/entity/EntityTrigger"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BAPE_PROFILES, getBapeProfileAvatar } from "@/lib/data/BapeProfiles"
import { BEERPONG_LEAGUE_LOGO, BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_COMPLETED_FIXTURES } from "@/lib/data/beerpong/BeerPongFixture"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "2025/26 Season | Bape Beer Pong League",
}

export default function BeerPongSeasonArchivePage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string | string[] }>
}) {
  const { champion, images, minorPremiers, photo, runnerUpCode, title } = BEERPONG_2025_26_ARCHIVE
  const honoursOrder = [champion.code, runnerUpCode, minorPremiers.code]
  const getHonoursRank = (code: string) => {
    const rank = honoursOrder.indexOf(code)
    return rank === -1 ? honoursOrder.length : rank
  }
  const teams = [...BEERPONG_TEAMS].sort((a, b) => getHonoursRank(a.code) - getHonoursRank(b.code))

  const standingsSection = (
    <section className="space-y-4">
      <BapeSectionHeader title="Regular-season standings" />
      <div className="min-w-0 xl:rounded-[1.5rem] xl:border xl:bg-card xl:p-5 xl:shadow-sm">
        <BeerPongLeagueTable />
      </div>
    </section>
  )

  const playoffsSection = (
    <section className="space-y-4">
      <BapeSectionHeader title="Playoffs" />
      <BeerPongPlayoffBracket />
    </section>
  )

  const teamsSection = (
    <section className="space-y-4">
      <BapeSectionHeader title="Teams and players" />
      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {teams.map((team) => {
          const isChampion = team.code === champion.code
          const honours = [
            team.code === minorPremiers.code ? "Minor Premiers" : null,
            team.code === runnerUpCode ? "Runner Up" : null,
          ].filter(Boolean)
          const players = Object.values(BAPE_PROFILES).filter((player) => team.players.includes(player.bapeID))

          return (
            <li
              key={team.code}
              className={cn(
                "min-w-0 overflow-hidden rounded-2xl border bg-card",
                isChampion ? "border-[#b47a00]/40 dark:border-[#f8c75c]/40" : "border-border/80",
              )}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border/60 px-3 py-2.5 sm:px-4"
                style={{ backgroundColor: `color-mix(in srgb, ${team.color} 10%, transparent)` }}
              >
                <h3>
                  <Link
                    href={`/bape/beerpong/teams/${team.code.toLowerCase()}`}
                    className="flex items-center gap-2.5 text-base font-semibold hover:underline"
                  >
                    <Image src={team.logo} alt="" width={32} height={32} className="size-9 shrink-0 object-contain" />
                    {team.name}
                  </Link>
                </h3>
                {(isChampion || honours.length > 0) && (
                  <p className="text-xs font-semibold text-muted-foreground">
                    {isChampion && <span className="text-[#8a5b00] dark:text-[#f8c75c]">Champion</span>}
                    {isChampion && honours.length > 0 && " · "}
                    {honours.join(" · ")}
                  </p>
                )}
              </div>
              <ul className={`grid gap-2 px-3 py-2 sm:px-4 ${players.length > 1 ? "grid-cols-2" : ""}`}>
                {players.map((player) => (
                  <li key={player.bapeID} className="min-w-0">
                    <EntityTrigger
                      type="person"
                      id={String(player.bapeID)}
                      className="group flex min-h-14 w-full items-center gap-2 rounded-lg px-1 py-1 text-left hover:bg-muted/40"
                    >
                      <Image
                        src={getBapeProfileAvatar(player)}
                        alt=""
                        width={48}
                        height={48}
                        className="size-10 shrink-0 rounded-xl object-cover sm:size-12"
                        style={{ backgroundColor: `color-mix(in srgb, ${team.color} 16%, transparent)` }}
                      />
                      <span className="text-[13px] font-medium leading-snug group-hover:underline">
                        {player.firstName} {player.lastName}
                      </span>
                    </EntityTrigger>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </section>
  )

  return (
    <BapePageShell>
      <div className="flex flex-col gap-5 sm:gap-8">
        <BeerPongPageHeader seasonTitle={title} />
        <section className="overflow-hidden rounded-[1.5rem] border border-border/70 bg-card shadow-sm">
          <div className="relative isolate grid min-h-28 place-items-center overflow-hidden bg-muted/30 sm:min-h-52">
            <Image
              src={photo}
              alt=""
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1240px"
              className="-z-20 object-cover object-[center_35%] sm:scale-105 sm:opacity-65 sm:blur-[2px]"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-background/65 to-background/20" />
            <Image
              src={BEERPONG_LEAGUE_LOGO}
              alt=""
              width={280}
              height={280}
              sizes="(min-width: 640px) 128px, 80px"
              className="size-20 object-contain drop-shadow-lg sm:size-32"
            />
          </div>
        </section>

        <Suspense fallback={<p className="text-sm text-muted-foreground">Loading season archive…</p>}>
          <SeasonArchiveTabs searchParams={searchParams}>
            <div className="overflow-x-auto border-b border-border">
              <TabsList variant="line" aria-label="Season archive" className="h-11 w-full justify-start sm:w-fit">
                {seasonArchiveTabs.map(({ value, label }) => (
                  <TabsTrigger key={value} value={value} className="px-2 sm:px-5">
                    {label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <TabsContent value="overview" className="min-w-0 space-y-8">
              {teamsSection}
              {playoffsSection}
              {standingsSection}
            </TabsContent>

            <TabsContent value="playoffs" className="min-w-0">
              {playoffsSection}
            </TabsContent>

            <TabsContent value="results" className="min-w-0 space-y-5">
              <BapeSectionHeader title="Regular-season results" />
              <BeerPongSeasonResults fixtures={BEERPONG_COMPLETED_FIXTURES} />
              <BeerPongPointsChart fixtures={BEERPONG_COMPLETED_FIXTURES} />
            </TabsContent>

            <TabsContent value="stats" className="min-w-0">
              <SeasonStats />
            </TabsContent>

            <TabsContent value="images" className="min-w-0 space-y-5">
              <BapeSectionHeader title="Season photos" />
              <OlympicsImageGallery
                title="2025/2026 Beer Pong League"
                images={images}
                showDirectLink
              />
            </TabsContent>
          </SeasonArchiveTabs>
        </Suspense>
      </div>
    </BapePageShell>
  )
}

async function SeasonArchiveTabs({
  searchParams,
  children,
}: {
  searchParams: Promise<{ tab?: string | string[] }>
  children: ReactNode
}) {
  const { tab } = await searchParams
  const selectedTab = seasonArchiveTabs.find(({ value }) => value === tab)?.value ?? "overview"

  return (
    <Tabs key={selectedTab} defaultValue={selectedTab} className="gap-5">
      {children}
    </Tabs>
  )
}
