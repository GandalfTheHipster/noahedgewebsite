import DirectImage from "@/components/ui/DirectImage"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"

export function BeerPongLeaguePassBanner() {
  return (
    <Link
      href="/beerpong/signup"
      className="group relative isolate hidden flex-nowrap items-center justify-between gap-3 overflow-hidden rounded-xl bg-[#781c2d] px-4 py-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:flex sm:min-h-12 sm:justify-center sm:gap-x-7 sm:rounded-lg sm:px-6 sm:py-2"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 top-1/4 -z-10 h-28 w-[60%] -rotate-12 rounded-2xl border-[5px] border-white/15 after:absolute after:inset-x-0 after:top-1/2 after:border-t-[5px] after:border-white/15"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-7 -top-20 -z-10 size-52 rounded-full border-[5px] border-white/15 after:absolute after:inset-7 after:rounded-full after:border-[5px] after:border-white/15"
      />
      <h2 className="min-w-0 flex-1 text-balance text-[clamp(1.125rem,4.5vw,1.75rem)] font-extrabold uppercase italic leading-none tracking-tight sm:hidden lg:block lg:flex-none lg:shrink-0 lg:whitespace-nowrap lg:text-[clamp(1.5rem,3.1vw,2.5rem)] lg:leading-none">
        Stream from the front row
      </h2>
      <span className="order-first inline-flex min-w-0 items-center gap-2 sm:order-none">
        <DirectImage src={BEERPONG_LEAGUE_LOGO} alt="" width={64} height={64} sizes="(min-width: 640px) 48px, (min-width: 480px) 64px, 48px" className="size-12 shrink-0 object-contain min-[480px]:size-16 sm:size-12" />
        <span className="hidden truncate text-2xl font-black leading-tight tracking-tight sm:inline">BBPL League Pass</span>
      </span>
      <span className="inline-flex min-h-10 shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[11px] font-bold uppercase text-[#781c2d] transition-colors group-hover:bg-zinc-100 sm:min-h-8 sm:gap-1.5 sm:px-4 sm:py-2.5 sm:text-xs">
        Sign up <ArrowUpRight aria-hidden="true" className="size-3.5 sm:size-4" />
      </span>
    </Link>
  )
}
