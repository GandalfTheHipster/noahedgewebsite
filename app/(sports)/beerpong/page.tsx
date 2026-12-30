import { CalendarDays, ChevronRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { beerPongArticleSlugs, beerPongArticleTitles, latestBeerPongHeadlines } from "@/components/bape/BeerPongArticle"
import { BeerPongArticleArtwork } from "@/components/bape/BeerPongArticleArtwork"
import { BeerPongArticleCarousel } from "@/components/bape/BeerPongArticleCarousel"
import { BeerPongLeaguePassBanner } from "@/components/bape/BeerPongLeaguePassBanner"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { beerPong2027Schedule } from "@/components/bape/BeerPongScheduleNav"
import { SeasonStandingsTable } from "./season-standings"

export const metadata: Metadata = {
  title: "Bape Beer Pong League",
  description: "News, 2027 standings, season results and League Pass for the Bape Beer Pong League.",
}

export default function BeerPong2027SeasonPage() {
  return (
    <BapePageShell>
      <div className="flex flex-col gap-5 sm:gap-8">
        <BeerPongPageHeader />
        <BeerPongLeaguePassBanner />
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,28%)]">
          <BeerPongArticleCarousel articles={beerPongArticleSlugs.map((slug) => ({
            slug,
            title: beerPongArticleTitles[slug],
            artwork: <BeerPongArticleArtwork slug={slug} placement="carousel" />,
          }))} />
          <aside className="flex flex-col gap-5 lg:self-stretch">
            <section aria-labelledby="beer-pong-headlines" className="hidden rounded-xl border bg-card px-5 py-4 text-card-foreground lg:block">
              <h2 id="beer-pong-headlines" className="border-b pb-3 text-base font-bold leading-tight tracking-tight">
                Headlines
              </h2>
              <ul className="divide-y">
                {latestBeerPongHeadlines.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={`/beerpong/articles/${slug}`}
                      className="block rounded py-3 text-sm font-medium leading-snug underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {beerPongArticleTitles[slug]}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="beer-pong-season-dates" className="flex flex-col rounded-xl border bg-card px-5 py-4 text-card-foreground lg:flex-1">
              <h2 id="beer-pong-season-dates" className="flex items-center gap-2 text-base font-bold leading-tight tracking-tight">
                <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
                2027 Schedule
              </h2>
              <ul className="mt-2 flex flex-1 flex-col divide-y">
                {beerPong2027Schedule.map(({ label, date, displayDate, href }) => (
                    <li key={href} className="flex flex-1">
                    <Link
                      href={href}
                      className="group flex min-h-11 w-full flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 group-hover:underline">
                        {label}
                        <ChevronRight aria-hidden="true" className="size-4" />
                      </span>
                      {date ? (
                        <time dateTime={date} className="whitespace-nowrap text-lg font-semibold leading-tight tracking-tight tabular-nums">{displayDate}</time>
                      ) : (
                        <span className="text-sm text-muted-foreground">{displayDate}</span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
        <section id="standings" aria-labelledby="beer-pong-standings" className="scroll-mt-24 space-y-3">
          <h2 id="beer-pong-standings" className="text-2xl font-bold leading-tight tracking-tight">
            Standings
          </h2>
          <SeasonStandingsTable />
        </section>
      </div>
    </BapePageShell>
  )
}
