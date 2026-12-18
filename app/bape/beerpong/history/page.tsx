import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { BapePageShell } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { buttonVariants } from "@/components/ui/button"
import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"
import { BEERPONG_2025_26_ARCHIVE } from "@/lib/data/beerpong/playoffs"
import { cn } from "@/lib/utils"

const seasonHref = "/bape/beerpong/2025-2026"

export default function BeerPongHistoryPage() {
  const { title: seasonTitle, photo, champion } = BEERPONG_2025_26_ARCHIVE

  return (
    <BapePageShell>
      <div className="flex flex-col gap-4 sm:gap-8">
        <BeerPongPageHeader />
        <article className="w-full max-w-[22rem] overflow-hidden rounded-[1.5rem] border border-amber-400/25 bg-card shadow-sm transition-shadow hover:shadow-lg">
          <div className="p-4 pb-0">
            <Link
              href={seasonHref}
              aria-label={`View the ${seasonTitle}`}
              className="group relative isolate grid aspect-[16/10] place-items-center overflow-hidden rounded-2xl border border-amber-400/25 bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Image
                src={photo}
                alt=""
                fill
                sizes="(max-width: 424px) 100vw, 318px"
                className="scale-105 object-cover blur-[2px] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-950/90 via-zinc-950/70 to-zinc-900/50" />
              <Image
                src={BEERPONG_LEAGUE_LOGO}
                alt=""
                width={280}
                height={280}
                sizes="(min-width: 640px) 128px, 96px"
                className="relative size-24 object-contain drop-shadow-lg sm:size-32"
              />
            </Link>
          </div>
          <div className="flex flex-col gap-4 p-5 text-center">
            <h2 className="text-2xl font-semibold tracking-tight">{seasonTitle}</h2>
            <div className="border-y border-border/70 py-3">
              <Link
                href={`/bape/beerpong/teams/${champion.code.toLowerCase()}`}
                className="group relative mx-auto flex w-fit items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Image src={champion.logo} alt="" width={36} height={36} className="absolute right-full mr-3 size-9 max-w-none object-contain" />
                <div>
                  <p className="text-xs font-semibold text-[#8a5b00] dark:text-[#f8c75c]">Champion</p>
                  <p className="text-sm font-semibold group-hover:underline">{champion.name}</p>
                </div>
              </Link>
            </div>
            <Link href={seasonHref} aria-label={`View the ${seasonTitle}`} className={cn(buttonVariants(), "w-full")}>
              View
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </BapePageShell>
  )
}
