import { ArrowRight, Trophy } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"

export default function BeerPong2027SeasonPage() {
  const { champion, photo } = BEERPONG_2025_26_ARCHIVE

  return (
    <BapePageShell>
      <div className="flex flex-col gap-5 sm:gap-8">
        <BeerPongPageHeader />
        <article
          aria-labelledby="expansion-headline"
          className="grid overflow-hidden rounded-xl border bg-card sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
        >
          <div
            role="img"
            aria-label="The league logo above two placeholder team crests marked with question marks"
            className="grid min-h-56 place-items-center bg-[radial-gradient(ellipse_at_top,#354963,#101622_75%)] px-4 py-6 text-white"
          >
            <div aria-hidden="true" className="flex w-full max-w-72 flex-col items-center gap-4">
              <div className="grid size-14 place-items-center">
                <Image src={BEERPONG_LEAGUE_LOGO} alt="" width={48} height={48} className="object-contain" />
              </div>
              <div className="flex w-full items-center justify-center gap-6">
                <span className="grid h-24 w-20 place-items-center bg-sky-300/20 text-4xl font-bold text-sky-100 [clip-path:polygon(0_0,100%_0,100%_68%,50%_100%,0_68%)]">?</span>
                <span className="grid h-24 w-20 place-items-center bg-amber-300/20 text-4xl font-bold text-amber-100 [clip-path:polygon(0_0,100%_0,100%_68%,50%_100%,0_68%)]">?</span>
              </div>
            </div>
          </div>
          <div className="px-5 py-6 sm:px-8 sm:py-8">
            <p className="text-sm font-medium text-muted-foreground">Expansion rumours</p>
            <h2 id="expansion-headline" className="mt-2 text-2xl font-semibold leading-tight">
              Could two new teams join the BBPL?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              The Bape Beer Pong League could grow from six teams to eight. Steph Payne, Connor Lukosius and
              Roisin Robinson are among the names rumoured to be involved.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              The expansion, team names and lineups are all still unconfirmed.
            </p>
          </div>
        </article>

        <article
          aria-labelledby="championship-headline"
          className="grid overflow-hidden rounded-xl border bg-card sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
        >
          <div className="relative aspect-video sm:aspect-auto">
            <Image
              src={photo}
              alt=""
              fill
              sizes="(min-width: 1280px) 520px, (min-width: 640px) 42vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-black/85 to-transparent px-5 pb-4 pt-12 sm:px-6">
              <Image src={champion.logo} alt="Taplin BPC crest" width={80} height={80} className="size-16 object-contain drop-shadow-lg sm:size-20" />
              <Trophy aria-hidden="true" className="size-12 text-amber-300 drop-shadow-lg sm:size-16" strokeWidth={1.75} />
            </div>
          </div>
          <div className="px-5 py-6 sm:px-8 sm:py-8">
            <p className="text-sm font-medium text-muted-foreground">2025/26 Playoffs</p>
            <h2 id="championship-headline" className="mt-2 text-2xl font-semibold leading-tight">
              Taplin BPC wins the 2025/26 championship
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Taplin BPC defeated Kobe Beer Pong 1–0 in the Grand Final to claim the Bape Beer Pong League title.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Taplin reached the final with a 4–0 semifinal win over Pong Club Kvrgic. Kobe booked its spot by beating
              minor premiers Dempsey BPC 1–0 before facing Taplin for the title.
            </p>
            <Link
              href="/bape/beerpong/2025-2026"
              className="mt-5 inline-flex items-center gap-2 rounded text-sm font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              View the 2025/26 season results
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </article>
      </div>
    </BapePageShell>
  )
}
