import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BEERPONG_LEAGUE_LOGO, BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"

export default function BeerPong2027SeasonPage() {
  const { champion, photo } = BEERPONG_2025_26_ARCHIVE
  const mergerTeams = BEERPONG_TEAMS.filter(({ code }) => code === "KOB" || code === "PCK")

  return (
    <BapePageShell>
      <div className="flex flex-col gap-5 sm:gap-8">
        <BeerPongPageHeader />
        <div className="grid auto-rows-fr gap-4 sm:gap-5">
          <article
            aria-labelledby="expansion-headline"
            className="grid grid-rows-[11rem_1fr] overflow-hidden rounded-xl border bg-card md:grid-cols-[minmax(0,34%)_minmax(0,1fr)] md:grid-rows-1"
          >
            <div
              role="img"
              aria-label="The league logo between two placeholder team crests marked with question marks"
              className="grid place-items-center bg-[radial-gradient(ellipse_at_center,#354963,#101622_80%)] px-3 text-white"
            >
              <div aria-hidden="true" className="flex w-full items-center justify-center gap-2">
                <span className="grid h-14 w-10 shrink-0 place-items-center bg-sky-300/25 text-xl font-bold text-sky-100 [clip-path:polygon(0_0,100%_0,100%_68%,50%_100%,0_68%)]">?</span>
                <Image src={BEERPONG_LEAGUE_LOGO} alt="" width={144} height={144} className="aspect-square w-full min-w-0 max-w-36 object-contain drop-shadow-lg" />
                <span className="grid h-14 w-10 shrink-0 place-items-center bg-amber-300/25 text-xl font-bold text-amber-100 [clip-path:polygon(0_0,100%_0,100%_68%,50%_100%,0_68%)]">?</span>
              </div>
            </div>
            <div className="self-center px-5 py-5 lg:px-7">
              <p className="text-sm font-medium text-muted-foreground">Expansion rumours</p>
              <h2 id="expansion-headline" className="mt-2 text-2xl font-semibold leading-tight">
                Could two new teams join the BBPL?
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                By James Caddy · <time dateTime="2026-12-16">16 December 2026</time>
              </p>
              <p className="mt-2 text-base leading-normal text-muted-foreground">
                The Bape Beer Pong League could grow from six teams to eight. Steph Payne, Connor Lukosius and
                Roisin Robinson are among the names rumoured to be involved.
              </p>
              <p className="mt-2 text-base leading-normal text-muted-foreground">
                The expansion, team names and lineups are all still unconfirmed.
              </p>
            </div>
          </article>

          <article
            aria-labelledby="merger-headline"
            className="grid grid-rows-[11rem_1fr] overflow-hidden rounded-xl border bg-card md:grid-cols-[minmax(0,34%)_minmax(0,1fr)] md:grid-rows-1"
          >
            <div className="flex items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_top,#40335b,#101622_75%)] px-3">
              {mergerTeams.map(({ code, logo, name }) => (
                <Image key={code} src={logo} alt={`${name} crest`} width={144} height={144} className="aspect-square w-[calc(50%-0.5rem)] max-w-36 object-contain drop-shadow-lg" />
              ))}
            </div>
            <div className="self-center px-5 py-5 lg:px-7">
              <h2 id="merger-headline" className="text-2xl font-semibold leading-tight">
                Rumours fly of a Kobe–Kvrgic merger
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                By Todd Williams · <time dateTime="2026-11-02">2 November 2026</time>
              </p>
              <p className="mt-2 text-base leading-normal text-muted-foreground">
                Kobe Beer Pong and Pong Club Kvrgic are rumoured to be considering a merger ahead of the 2027 season.
                The clubs finished fifth and sixth respectively in the 2025/26 regular season before both made strong playoff runs.
              </p>
              <p className="mt-2 text-base leading-normal text-muted-foreground">
                Kobe beat Turnbull City 4–0 and minor premiers Dempsey BPC 1–0 before falling to Taplin BPC in the Grand Final.
                Kvrgic upset Hart Beer Pong Club 2–0 to reach the semifinals, where they also lost to Taplin.
                The possible merger remains unconfirmed.
              </p>
            </div>
          </article>

          <article
            aria-labelledby="championship-headline"
            className="grid grid-rows-[11rem_1fr] overflow-hidden rounded-xl border bg-card md:grid-cols-[minmax(0,34%)_minmax(0,1fr)] md:grid-rows-1"
          >
            <div className="relative">
              <Image
                src={photo}
                alt=""
                fill
                sizes="(min-width: 1280px) 384px, (min-width: 768px) 34vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/35 px-4">
                <Image src={champion.logo} alt="Taplin BPC crest" width={144} height={144} className="aspect-square w-full max-w-36 object-contain drop-shadow-lg" />
              </div>
            </div>
            <div className="self-center px-5 py-5 lg:px-7">
              <p className="text-sm font-medium text-muted-foreground">2025/26 Playoffs</p>
              <h2 id="championship-headline" className="mt-2 text-2xl font-semibold leading-tight">
                Taplin BPC wins the 2025/26 championship
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                By Todd Williams · <time dateTime="2026-09-14">14 September 2026</time>
              </p>
              <p className="mt-2 text-base leading-normal text-muted-foreground">
                Taplin BPC defeated Kobe Beer Pong 1–0 in the Grand Final to claim the Bape Beer Pong League title.
              </p>
              <p className="mt-2 text-base leading-normal text-muted-foreground">
                Taplin reached the final with a 4–0 semifinal win over Pong Club Kvrgic. Kobe booked its spot by beating
                minor premiers Dempsey BPC 1–0 before facing Taplin for the title.
              </p>
              <Link
                href="/bape/beerpong/2025-2026"
                className="mt-3 inline-flex items-center gap-2 rounded text-sm font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                View the 2025/26 season results
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </BapePageShell>
  )
}
