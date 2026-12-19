import type { Metadata } from "next"
import Link from "next/link"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongArticleArtwork, beerPongArticleSlugs, beerPongArticleTitles } from "@/components/bape/BeerPongArticle"
import { BeerPongArticleCarousel } from "@/components/bape/BeerPongArticleCarousel"
import { BeerPongLeaguePassBanner } from "@/components/bape/BeerPongLeaguePassBanner"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"

const quickLinks = [
  { href: "/bape/beerpong/teams", label: "Teams" },
  { href: "/bape/beerpong/history", label: "League history" },
  { href: "/bape/beerpong/rules", label: "Rules" },
]

export const metadata: Metadata = {
  title: "Bape Beer Pong League",
  description: "News, teams, season results and League Pass for the Bape Beer Pong League.",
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
          <aside className="grid gap-5">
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
            <nav aria-labelledby="beer-pong-quick-links" className="rounded-xl border bg-card px-5 py-4 text-card-foreground">
              <h2 id="beer-pong-quick-links" className="border-b pb-3 text-xl font-bold uppercase">
                Quick Links
              </h2>
              <Link
                href="/bape/beerpong/2025-2026?tab=results"
                className="mt-3 flex min-h-11 items-center rounded-md bg-muted px-3 py-2 font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                2025/26 season results
              </Link>
              <ul className="mt-2 flex flex-wrap gap-x-4">
                {quickLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-flex min-h-11 items-center rounded text-sm font-medium text-muted-foreground hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </div>
    </BapePageShell>
  )
}
