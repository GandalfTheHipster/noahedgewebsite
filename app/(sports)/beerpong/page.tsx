import { CalendarDays } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongArticleArtwork, beerPongArticleSlugs, beerPongArticleTitles } from "@/components/bape/BeerPongArticle"
import { BeerPongArticleCarousel } from "@/components/bape/BeerPongArticleCarousel"
import { BeerPongLeaguePassBanner } from "@/components/bape/BeerPongLeaguePassBanner"
import { BeerPongLeagueTable } from "@/components/bape/BeerPongLeagueTable"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BEERPONG_2027_STANDINGS } from "@/lib/data/beerpong/beerpong"

const seasonDates = [
  { label: "Gameday 1", date: "2027-02-27", displayDate: "Feb 27" },
  { label: "Gameday 2", date: "2027-06-12", displayDate: "Jun 12" },
  { label: "Playoffs", date: "2027-11-13", displayDate: "Nov 13" },
]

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
          <div>
            <a href="#beer-pong-headlines" className="mb-2 inline-flex min-h-11 items-center rounded-md px-2 text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden">
              All headlines
            </a>
            <BeerPongArticleCarousel articles={beerPongArticleSlugs.map((slug) => ({
              slug,
              title: beerPongArticleTitles[slug],
              artwork: <BeerPongArticleArtwork slug={slug} preview />,
            }))} />
          </div>
          <aside className="flex flex-col gap-5 lg:self-stretch">
            <section aria-labelledby="beer-pong-headlines" className="rounded-xl border bg-card px-5 py-4 text-card-foreground">
              <h2 id="beer-pong-headlines" tabIndex={-1} className="scroll-mt-24 border-b pb-3 text-xl font-bold uppercase">
                Headlines
              </h2>
              <ul className="divide-y">
                {beerPongArticleSlugs.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={`/beerpong/articles/${slug}`}
                      className="block rounded py-3 font-medium leading-snug hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {beerPongArticleTitles[slug]}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="beer-pong-season-dates" className="flex flex-col rounded-xl border bg-card px-5 py-4 text-card-foreground lg:flex-1">
              <h2 id="beer-pong-season-dates" className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
                2027 Schedule
              </h2>
              <ul className="mt-2 flex flex-1 flex-col divide-y">
                {seasonDates.map(({ label, date, displayDate }) => (
                  <li key={date} className="flex flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1 py-1.5">
                    <span className="font-medium">{label}</span>
                    <time dateTime={date} className="whitespace-nowrap text-xl font-bold leading-none tracking-tight">{displayDate}</time>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
        <section id="standings" aria-labelledby="beer-pong-standings" className="scroll-mt-24 space-y-3">
          <h2 id="beer-pong-standings" className="text-xl font-bold uppercase">
            Standings
          </h2>
          <BeerPongLeagueTable standings={BEERPONG_2027_STANDINGS} />
        </section>
      </div>
    </BapePageShell>
  )
}
