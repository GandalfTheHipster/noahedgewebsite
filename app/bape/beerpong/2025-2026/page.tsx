import Image from "next/image"
import Link from "next/link"

import {
  BapePageShell,
  BapeSectionHeader,
} from "@/components/bape/BapePageChrome"
import { BEERPONG_CHAMPION_BANNER_CLASS, BeerPongChampionBannerContent, BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BeerPongPlayoffBracket } from "@/components/bape/BeerPongPlayoffBracket"
import { BeerPongLeagueTable } from "@/components/bape/BeerPongLeagueTable"
import { BeerPongSeasonResults } from "@/components/bape/BeerPongSeasonResults"
import { OlympicsImageGallery } from "@/components/bape/OlympicsImageGallery"
import { EntityTrigger } from "@/components/entity/EntityTrigger"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BAPE_PROFILES, getBapeProfileAvatar } from "@/lib/data/BapeProfiles"
import { BEERPONG_LEAGUE_LOGO, BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_COMPLETED_FIXTURES } from "@/lib/data/beerpong/BeerPongFixture"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"
import { cn } from "@/lib/utils"

export default function BeerPongSeasonArchivePage() {
  const { champion, images, minorPremiers, photo, runnerUpCode, season } = BEERPONG_2025_26_ARCHIVE
  const teams = [champion, ...BEERPONG_TEAMS.filter((team) => team.code !== champion.code)]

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
        <BeerPongPageHeader mobileOnly />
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
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4 sm:gap-6 sm:p-6">
            <div className="flex items-center gap-3">
              <Image
                src={BEERPONG_LEAGUE_LOGO}
                alt=""
                width={72}
                height={72}
                className="hidden size-[4.5rem] shrink-0 object-contain sm:block"
              />
              <div className="min-w-0">
                <p className="hidden text-sm font-medium text-muted-foreground sm:block">Bape Beer Pong League</p>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-5xl">
                  {season.replace("–", "/")}
                </h1>
              </div>
            </div>
            <div className="w-[clamp(5rem,28vw,8.5rem)] border-l border-border pl-2 sm:pl-6">
              <div className={BEERPONG_CHAMPION_BANNER_CLASS}>
                <BeerPongChampionBannerContent showSeason={false} />
              </div>
            </div>
          </div>
        </section>

        <Tabs defaultValue="overview" className="gap-5">
          <div className="overflow-x-auto border-b border-border">
            <TabsList variant="line" aria-label="Season archive" className="h-11 w-full justify-start sm:w-fit">
              <TabsTrigger value="overview" className="px-2 sm:px-5">Overview</TabsTrigger>
              <TabsTrigger value="playoffs" className="px-2 sm:px-5">Playoffs</TabsTrigger>
              <TabsTrigger value="results" className="px-2 sm:px-5">Results</TabsTrigger>
              <TabsTrigger value="images" className="px-2 sm:px-5">Images</TabsTrigger>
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
          </TabsContent>

          <TabsContent value="images" className="min-w-0 space-y-5">
            <BapeSectionHeader title="Season photos" />
            <OlympicsImageGallery
              title="2025/2026 Beer Pong League"
              images={images}
              showDirectLink
            />
          </TabsContent>
        </Tabs>
      </div>
    </BapePageShell>
  )
}
