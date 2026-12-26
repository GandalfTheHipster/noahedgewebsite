import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { TeamLink } from "@/components/entity/TeamLink"
import { BAPE_PROFILES } from "@/lib/data/BapeProfiles"
import { BEERPONG_LEAGUE_LOGO, BEERPONG_TEAMS, CHRISTMAS_DAY_CEASEFIRE } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"
import { gamedayDates2027 } from "@/lib/data/beerpong/schedule-dates-2027"

const expansionTeams = BEERPONG_TEAMS.filter(({ code }) => code === "BAC" || code === "WIL")

export const beerPongArticleSlugs = [
  CHRISTMAS_DAY_CEASEFIRE.slug,
  "league-expansion",
  "kobe-kvrgic-merger",
  "taplin-championship",
] as const

export type BeerPongArticleSlug = (typeof beerPongArticleSlugs)[number]

export const beerPongArticleTitles: Record<BeerPongArticleSlug, string> = {
  [CHRISTMAS_DAY_CEASEFIRE.slug]: "Christmas Day Ceasefire: Kvrgic and Turnbull City fold",
  "league-expansion": "Bad Apples Club and Willetton BPC join the BBPL",
  "kobe-kvrgic-merger": "Playoff rivals to teammates? Kobe–Kvrgic merger rumours swirl",
  "taplin-championship": "One cup seals it. Taplin BPC takes the 2026 crown",
}

const articleDetails = {
  [CHRISTMAS_DAY_CEASEFIRE.slug]: {
    category: "Club news",
    author: "BBPL",
    date: CHRISTMAS_DAY_CEASEFIRE.date,
    dateLabel: "25 December 2026",
    summary: "Pong Club Kvrgic and Turnbull City folded on Christmas Day. Kvrgic merges with Kobe Beer Pong, with Aleksa Kvrgic joining Kobe, while Andrew Turnbull joins Dempsey BPC.",
    body: [
      "The move takes Aleksa from last season’s semifinalists to the club that reached the Grand Final. Dempsey, the reigning minor premiers, add Andrew from Turnbull City.",
      "Both clubs’ historical results and records remain on their original team pages. The 2027 regular season now has six clubs, with five games per club on each game day. The remaining fixtures keep their original start times and table assignments.",
    ],
  },
  "league-expansion": {
    category: "League expansion",
    author: "James Caddy",
    date: "2026-12-16",
    dateLabel: "16 December 2026",
    summary: "The Bape Beer Pong League announced Bad Apples Club and Willetton BPC as expansion clubs on 16 December. The two clubs will face each other in their league debut on 27 February.",
    body: [],
  },
  "kobe-kvrgic-merger": {
    category: "Club news",
    author: "Todd Williams",
    date: "2026-11-02",
    dateLabel: "2 November 2026",
    summary: "Kobe Beer Pong and Pong Club Kvrgic are rumoured to be considering a merger ahead of the 2027 season. The clubs finished fifth and sixth respectively in the 2026 regular season before both made strong playoff runs.",
    body: ["Kobe beat Turnbull City 4–0 and minor premiers Dempsey BPC 1–0 before falling to Taplin BPC in the Grand Final. Kvrgic upset Hart Beer Pong Club 2–0 to reach the semifinals, where they also lost to Taplin. The possible merger remains unconfirmed."],
  },
  "taplin-championship": {
    category: "2026 Playoffs",
    author: "Todd Williams",
    date: "2026-09-14",
    dateLabel: "14 September 2026",
    summary: "Taplin BPC edged Kobe Beer Pong 1–0 in the Grand Final, ending a fifth-place underdog run and claiming the 2026 Bape Beer Pong League title.",
    body: [
      "Taplin BPC won eight of ten regular-season games and still had to settle for second behind Dempsey BPC. That finish sent Taplin straight into the semifinals, where Pong Club Kvrgic were waiting after a 2–0 upset of Hart Beer Pong Club. Taplin ended Kvrgic’s run with a 4–0 win and booked its place in the Grand Final.",
      "On the other side of the bracket, fifth-placed Kobe Beer Pong swept Turnbull City 4–0 in the quarterfinals. Then came the result that turned the bracket on its head. Kobe beat minor premiers Dempsey 1–0, leaving Taplin to face a side that had already put two higher finishers out.",
      "Taplin had beaten Kobe 4–0 and 3–0 in the regular season, but the Grand Final came down to a single cup. A 1–0 win was enough to give Taplin the trophy and a clean sheet in both of its playoff matches. Dempsey had the minor premiership, Kobe had the upset of the playoffs, and Taplin had the last word.",
    ],
  },
}

export const latestBeerPongHeadlines = [...beerPongArticleSlugs]
  .sort((a, b) => articleDetails[b].date.localeCompare(articleDetails[a].date))
  .slice(0, 3)

export function BeerPongArticleArtwork({ slug, preview = false }: { slug: BeerPongArticleSlug; preview?: boolean }) {
  switch (slug) {
    case "league-expansion": {
      return (
        <div
          data-article-image
          role="img"
          aria-label="The Bape Beer Pong League logo between the Bad Apples Club and Willetton BPC crests"
          className="grid h-full place-items-center bg-[radial-gradient(ellipse_at_center,#354963,#101622_80%)] px-3 sm:px-6"
        >
          <div aria-hidden="true" className="grid w-full max-w-xl grid-cols-3 items-center gap-2 sm:gap-5">
            <Image loading={preview ? "eager" : undefined} src={BEERPONG_LEAGUE_LOGO} alt="" width={240} height={240} className="col-start-2 row-start-1 aspect-square w-full object-contain drop-shadow-lg" />
            {expansionTeams.map(({ code, logo }) => (
              <Image
                key={code}
                loading={preview ? "eager" : undefined}
                src={logo}
                alt=""
                width={240}
                height={240}
                className={`${code === "BAC" ? "col-start-1" : "col-start-3"} row-start-1 aspect-square w-full object-contain drop-shadow-lg`}
              />
            ))}
          </div>
        </div>
      )
    }
    case CHRISTMAS_DAY_CEASEFIRE.slug:
    case "kobe-kvrgic-merger":
      return <MergerCrests confirmed={slug === CHRISTMAS_DAY_CEASEFIRE.slug} />
    case "taplin-championship": {
      const { champion, photo } = BEERPONG_2025_26_ARCHIVE
      return (
      <div data-article-image className="h-full relative">
        <Image
          loading={preview ? "eager" : undefined}
          src={photo}
          alt=""
          fill
          sizes={preview ? "(min-width: 1152px) 766px, (min-width: 1024px) 69vw, calc(100vw - 2.5rem)" : "(min-width: 1024px) 70vw, 100vw"}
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


function MergerCrests({ confirmed }: { confirmed: boolean }) {
  const crestCodes = confirmed ? ["PCK", "KOB", "TUR", "DEM"] : ["KOB", "PCK"]
  const crests = crestCodes.flatMap((code) => {
    const team = BEERPONG_TEAMS.find((team) => team.code === code)
    return team ? [team] : []
  })

  return (
    <div
      data-article-image
      role="img"
      aria-label={crests.map(({ name }) => name).join(", ") + " team crests"}
      className={`grid h-full place-items-center px-5 sm:px-8 ${confirmed
        ? "bg-[radial-gradient(ellipse_at_center,#554769,#171522_80%)]"
        : "bg-[radial-gradient(ellipse_at_center,#4a3d60,#171522_80%)]"}`}
    >
      <div
        aria-hidden="true"
        className={`grid w-full items-center gap-3 sm:gap-6 ${confirmed ? "max-w-xl grid-cols-4" : "max-w-xs grid-cols-2"}`}
      >
        {crests.map(({ code, logo }) => (
          <div key={code} className="relative aspect-square">
            <Image
              src={logo}
              alt=""
              fill
              sizes={confirmed ? "(min-width: 640px) 130px, 22vw" : "(min-width: 640px) 150px, 36vw"}
              className="object-contain drop-shadow-lg"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export function BeerPongArticle({ slug }: { slug: BeerPongArticleSlug }) {
  const title = beerPongArticleTitles[slug]
  const { category, author, date, dateLabel, summary, body } = articleDetails[slug]

  return (
    <article className="rounded-2xl border bg-card px-5 py-6 text-card-foreground sm:p-8 lg:p-10">
      <header className="mb-7 sm:mb-10">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground">{category}</p>
        <h1 className="mt-3 max-w-[26ch] text-pretty text-3xl font-bold leading-[1.12] tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-4xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{summary}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t pt-4 text-sm">
          <p className="font-semibold">By {author}</p>
          <time dateTime={date} className="text-muted-foreground">{dateLabel}</time>
        </div>
      </header>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,26%)]">
        <div className="min-w-0">
          <div className="aspect-video overflow-hidden rounded-xl bg-muted [&_img:not([data-nimg=fill])]:max-w-[clamp(7rem,20vw,15rem)]">
            <BeerPongArticleArtwork slug={slug} />
          </div>
          <div className="mt-6 max-w-prose space-y-5 text-base leading-relaxed sm:text-lg">
            {body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {slug === "league-expansion" && <ExpansionRosters />}
            {slug === CHRISTMAS_DAY_CEASEFIRE.slug && (
              <Link href="/beerpong/schedule" className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">
                View the revised 2027 schedule
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
            {slug === "taplin-championship" && (
              <Link
                href="/bape/beerpong/2025-2026?tab=results"
                className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4"
              >
                View the 2026 season results
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </div>
        </div>
        <aside aria-labelledby="related-beer-pong-stories">
          <h2 id="related-beer-pong-stories" className="border-b pb-3 text-base font-bold leading-tight tracking-tight">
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

function ExpansionRosters() {
  const openingDay = gamedayDates2027[0]

  return (
    <>
      <h2 className="text-xl font-bold">2027 expansion rosters</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {expansionTeams.map(({ code, name, logo, players }) => (
          <section key={code} className="rounded-xl border p-4">
            <h3>
              <TeamLink code={code} className="flex items-center gap-3 font-bold">
                <Image src={logo} alt="" width={44} height={44} className="size-11 shrink-0 object-contain" />
                {name}
              </TeamLink>
            </h3>
            <ul className="mt-3 space-y-1 text-sm">
              {players.map((id) => {
                const player = BAPE_PROFILES.find(({ bapeID }) => bapeID === id)
                if (!player) return null

                return <li key={id}>{player.firstName} {player.lastName}</li>
              })}
            </ul>
          </section>
        ))}
      </div>
      <Link href={openingDay.href} className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">
        View the opening gameday schedule
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </>
  )
}
