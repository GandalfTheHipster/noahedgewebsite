import { ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { BapePageShell, BapeSectionHeader } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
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
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {pastSeasons.map(({ season, title, href, photo, champion, minorPremiers, runnerUpCode }) => {
              const [startYear, endYear] = season.split("–")
              const runnerUp = BEERPONG_2025_26_TEAMS.find(({ code }) => code === runnerUpCode)
              const honours = [
                { label: "Champion", description: "Champion", team: champion },
                { label: "SP", description: "Second place", team: runnerUp },
                { label: "MP", description: "Minor premier", team: minorPremiers },
              ]

              return (
                <article key={href} className="group relative isolate flex h-full flex-col overflow-hidden rounded-[1.5rem] border bg-card shadow-sm transition-shadow hover:shadow-lg">
                  <div className="relative isolate flex min-h-48 items-end justify-between gap-2 overflow-hidden bg-zinc-900 px-4 pb-4 pt-12 text-white sm:min-h-52 sm:px-5 sm:pb-5">
                    <Image src={photo} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw" className="-z-20 object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/65 to-black/25" />
                    <div className="min-w-0">
                      <h3 className="text-[clamp(2rem,5vw,2.75rem)] font-extrabold leading-none tracking-tight tabular-nums">{startYear}/{endYear.slice(-2)}</h3>
                      <p className="mt-1.5 text-sm font-medium leading-tight text-white/85">Bape Beer Pong League</p>
                    </div>
                    <Image src={BEERPONG_LEAGUE_LOGO} alt="" width={96} height={96} className="size-16 shrink-0 object-contain drop-shadow-md sm:size-20" />
                  </div>
                  <Link href={href} aria-label={`View ${title}`} className="absolute inset-0 z-10 rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                    <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-sm transition-colors group-hover:bg-black/75">
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </span>
                  </Link>
                  <div className="border-t border-border/70 p-4 sm:px-5">
                    <dl className="grid grid-cols-[minmax(0,1fr)_repeat(2,2.75rem)] gap-2 sm:grid-cols-[minmax(0,1fr)_repeat(2,3rem)]">
                      {honours.map(({ label, description, team }) => team && (
                        <div key={label} className={label === "SP" ? "space-y-1.5 border-l border-border/70 pl-1.5" : "min-w-0 space-y-1.5"}>
                          <dt className={label === "Champion"
                            ? "text-[11px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300"
                            : "text-center text-[11px] font-medium uppercase tracking-wide text-muted-foreground"} title={description}>
                            <span aria-hidden="true">{label}</span>
                            <span className="sr-only">{description}</span>
                          </dt>
                          <dd>
                            <TeamProfileButton
                              code={team.code}
                              logo={team.logo}
                              compact
                              showMeta={false}
                              labelMode={label === "Champion" ? "full" : "icon"}
                              className={label === "Champion"
                                ? "relative z-20 w-full gap-2 [&_.truncate]:whitespace-normal dark:[&_.truncate]:text-white"
                                : "relative z-20 w-full [&_img]:size-8"}
                            />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </div>
    </BapePageShell>
  )
}
