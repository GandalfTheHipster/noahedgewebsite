import Link from "next/link"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongArticle, beerPongArticleSlugs, beerPongArticleTitles } from "@/components/bape/BeerPongArticle"
import { BeerPongArticleCarousel } from "@/components/bape/BeerPongArticleCarousel"
import { BeerPongLeaguePassBanner } from "@/components/bape/BeerPongLeaguePassBanner"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"

const quickLinks = [
  { href: "/bape/beerpong/teams", label: "Teams" },
  { href: "/bape/beerpong/history", label: "League history" },
  { href: "/bape/beerpong/rules", label: "Rules" },
  { href: "/bape/beerpong/2025-2026", label: "2025/26 season results" },
]

export default function BeerPong2027SeasonPage() {
  return (
    <BapePageShell>
      <div className="flex flex-col gap-5 sm:gap-8">
        <BeerPongPageHeader />
        <BeerPongLeaguePassBanner />
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,28%)]">
          <BeerPongArticleCarousel articles={beerPongArticleSlugs.map((slug) => (
            <BeerPongArticle key={slug} slug={slug} preview />
          ))} />
          <aside className="grid gap-5">
            <section aria-labelledby="beer-pong-headlines" className="rounded-xl border bg-card px-5 py-4 text-card-foreground">
              <h2 id="beer-pong-headlines" className="border-b pb-3 text-xl font-bold uppercase">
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
              <ul className="divide-y">
                {quickLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="block rounded py-3 font-medium leading-snug hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
