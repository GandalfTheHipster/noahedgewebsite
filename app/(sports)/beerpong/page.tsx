import { CalendarDays, ChevronRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongArticleArtwork, beerPongArticleSlugs, beerPongArticleTitles } from "@/components/bape/BeerPongArticle"
import { BeerPongArticleCarousel } from "@/components/bape/BeerPongArticleCarousel"
import { BeerPongLeaguePassBanner } from "@/components/bape/BeerPongLeaguePassBanner"
import { BeerPongLeagueTable } from "@/components/bape/BeerPongLeagueTable"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { beerPong2027Schedule } from "@/components/bape/BeerPongScheduleNav"
import { BEERPONG_2027_STANDINGS } from "@/lib/data/beerpong/standings-2027"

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
            artwork: <BeerPongArticleArtwork slug={slug} preview />,
          }))} />
          <aside className="flex flex-col gap-5 lg:self-stretch">
            <section aria-labelledby="beer-pong-headlines" className="hidden rounded-xl border bg-card px-5 py-4 text-card-foreground lg:block">
              <h2 id="beer-pong-headlines" className="border-b pb-3 text-base font-bold leading-tight tracking-tight">
                Headlines
              </h2>
              <ul className="divide-y">
                {beerPongArticleSlugs.map((slug) => (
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
                  <li key={date} className="flex flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1 py-1.5">
                    <Link
                      href={href}
                      className="inline-flex min-h-8 items-center gap-1 rounded text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {label}
                      <ChevronRight aria-hidden="true" className="size-4" />
                    </Link>
                    <time dateTime={date} className="whitespace-nowrap text-lg font-semibold leading-tight tracking-tight tabular-nums">{displayDate}</time>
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
          <BeerPongLeagueTable standings={BEERPONG_2027_STANDINGS} />
        </section>
      </div>
    </BapePageShell>
  )
}
