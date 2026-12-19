import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { BEERPONG_LEAGUE_LOGO, BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"

export const beerPongArticleSlugs = [
  "league-expansion",
  "kobe-kvrgic-merger",
  "taplin-championship",
] as const

export type BeerPongArticleSlug = (typeof beerPongArticleSlugs)[number]

export const beerPongArticleTitles: Record<BeerPongArticleSlug, string> = {
  "league-expansion": "Could two new teams join the BBPL?",
  "kobe-kvrgic-merger": "Rumours fly of a Kobe–Kvrgic merger",
  "taplin-championship": "Taplin BPC wins the 2025/26 championship",
}

const articleDetails = {
  "league-expansion": {
    category: "Expansion rumours",
    author: "James Caddy",
    date: "2026-12-16",
    dateLabel: "16 December 2026",
    summary: "The Bape Beer Pong League could grow from six teams to eight. Steph Payne, Connor Lukosius and Roisin Robinson are among the names rumoured to be involved.",
    body: ["The expansion, team names and lineups are all still unconfirmed."],
  },
  "kobe-kvrgic-merger": {
    category: "Club news",
    author: "Todd Williams",
    date: "2026-11-02",
    dateLabel: "2 November 2026",
    summary: "Kobe Beer Pong and Pong Club Kvrgic are rumoured to be considering a merger ahead of the 2027 season. The clubs finished fifth and sixth respectively in the 2025/26 regular season before both made strong playoff runs.",
    body: ["Kobe beat Turnbull City 4–0 and minor premiers Dempsey BPC 1–0 before falling to Taplin BPC in the Grand Final. Kvrgic upset Hart Beer Pong Club 2–0 to reach the semifinals, where they also lost to Taplin. The possible merger remains unconfirmed."],
  },
  "taplin-championship": {
    category: "2025/26 Playoffs",
    author: "Todd Williams",
    date: "2026-09-14",
    dateLabel: "14 September 2026",
    summary: "Taplin BPC edged Kobe Beer Pong 1–0 in the Grand Final, ending a fifth-place underdog run and claiming the 2025/26 Bape Beer Pong League title.",
    body: [
      "Taplin BPC won eight of ten regular-season games and still had to settle for second behind Dempsey BPC. That finish sent Taplin straight into the semifinals, where Pong Club Kvrgic were waiting after a 2–0 upset of Hart Beer Pong Club. Taplin ended Kvrgic’s run with a 4–0 win and booked its place in the Grand Final.",
      "On the other side of the bracket, fifth-placed Kobe Beer Pong swept Turnbull City 4–0 in the quarterfinals. Then came the result that turned the bracket on its head. Kobe beat minor premiers Dempsey 1–0, leaving Taplin to face a side that had already put two higher finishers out.",
      "Taplin had beaten Kobe 4–0 and 3–0 in the regular season, but the Grand Final came down to a single cup. A 1–0 win was enough to give Taplin the trophy and a clean sheet in both of its playoff matches. Dempsey had the minor premiership, Kobe had the upset of the playoffs, and Taplin had the last word.",
    ],
  },
}

function ArticleArtwork({ slug, preview }: { slug: BeerPongArticleSlug; preview: boolean }) {
  switch (slug) {
    case "league-expansion":
      return (
      <div
        data-article-image
        role="img"
        aria-label="The league logo between two placeholder team crests marked with question marks"
        className="h-full grid place-items-center bg-[radial-gradient(ellipse_at_center,#354963,#101622_80%)] px-3 text-white"
      >
        <div aria-hidden="true" className="flex w-full items-center justify-center gap-2">
          <span className="grid h-14 w-10 shrink-0 place-items-center bg-sky-300/25 text-xl font-bold text-sky-100 [clip-path:polygon(0_0,100%_0,100%_68%,50%_100%,0_68%)]">?</span>
          <Image loading={preview ? "eager" : undefined} src={BEERPONG_LEAGUE_LOGO} alt="" width={240} height={240} className="aspect-square w-full min-w-0 max-w-36 object-contain drop-shadow-lg" />
          <span className="grid h-14 w-10 shrink-0 place-items-center bg-amber-300/25 text-xl font-bold text-amber-100 [clip-path:polygon(0_0,100%_0,100%_68%,50%_100%,0_68%)]">?</span>
        </div>
      </div>
      )
    case "kobe-kvrgic-merger": {
      const mergerTeams = BEERPONG_TEAMS.filter(({ code }) => code === "KOB" || code === "PCK")
      return (
      <div data-article-image className="h-full flex items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_top,#40335b,#101622_75%)] px-3">
        {mergerTeams.map(({ code, logo, name }) => (
          <Image loading={preview ? "eager" : undefined} key={code} src={logo} alt={`${name} crest`} width={240} height={240} className="aspect-square w-[calc(50%-0.5rem)] max-w-36 object-contain drop-shadow-lg" />
        ))}
      </div>
      )
    }
    case "taplin-championship": {
      const { champion, photo } = BEERPONG_2025_26_ARCHIVE
      return (
      <div data-article-image className="h-full relative">
        <Image
          loading={preview ? "eager" : undefined}
          src={photo}
          alt=""
          fill
          sizes={preview ? "(min-width: 1280px) 1152px, 100vw" : "(min-width: 1024px) 70vw, 100vw"}
          className="object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/35 px-4">
          <Image loading={preview ? "eager" : undefined} src={champion.logo} alt="Taplin BPC crest" width={240} height={240} className="aspect-square w-full max-w-36 object-contain drop-shadow-lg" />
        </div>
      </div>
      )
    }
  }
}


export function BeerPongArticle({ slug, preview = false }: { slug: BeerPongArticleSlug; preview?: boolean }) {
  const title = beerPongArticleTitles[slug]
  const { category, author, date, dateLabel, summary, body } = articleDetails[slug]

  if (preview) {
    return (
      <article aria-labelledby={slug + "-headline"} className="overflow-hidden rounded-xl border bg-card">
        <ArticleArtwork slug={slug} preview />
        <div data-article-content className="self-center px-5 py-5 lg:px-7">
          <h2 id={slug + "-headline"} className="text-2xl font-semibold leading-tight">{title}</h2>
          <Button asChild className="mt-4">
            <Link href={`/beerpong/articles/${slug}`}>Read</Link>
          </Button>
        </div>
      </article>
    )
  }

  return (
    <article className="rounded-2xl border bg-card px-5 py-6 text-card-foreground sm:p-8 lg:p-10">
      <header className="mb-7 sm:mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{category}</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-4xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{summary}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t pt-4 text-sm">
          <p className="font-semibold">By {author}</p>
          <time dateTime={date} className="text-muted-foreground">{dateLabel}</time>
        </div>
      </header>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,26%)]">
        <div className="min-w-0">
          <div className="aspect-video overflow-hidden rounded-xl bg-muted [&_img:not([data-nimg=fill])]:max-w-[clamp(7rem,20vw,15rem)]">
            <ArticleArtwork slug={slug} preview={false} />
          </div>
          <div className="mt-6 max-w-prose space-y-5 text-lg leading-relaxed">
            {body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {slug === "taplin-championship" && (
              <Link
                href="/bape/beerpong/2025-2026?tab=results"
                className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4"
              >
                View the 2025/26 season results
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </div>
        </div>
        <aside aria-labelledby="related-beer-pong-stories">
          <h2 id="related-beer-pong-stories" className="border-b pb-3 text-sm font-bold uppercase tracking-wider">
            Related stories
          </h2>
          <ul className="divide-y">
            {beerPongArticleSlugs.filter((relatedSlug) => relatedSlug !== slug).map((relatedSlug) => (
              <li key={relatedSlug} className="py-4">
                <Link href={`/beerpong/articles/${relatedSlug}`} className="block font-semibold leading-snug hover:underline">
                  {beerPongArticleTitles[relatedSlug]}
                </Link>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{articleDetails[relatedSlug].summary}</p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  )
}
