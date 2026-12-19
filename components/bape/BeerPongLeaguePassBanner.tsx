import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"

export function BeerPongLeaguePassBanner() {
  return (
    <Link
      href="/beerpong/signup"
      className="group relative isolate flex flex-wrap items-center justify-between gap-x-5 gap-y-3 overflow-hidden rounded-lg bg-[#970f24] px-4 py-4 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:justify-center sm:gap-x-7 sm:px-6 lg:py-2.5"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(105deg,#410c16,#a51229_55%,#650c1b)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 top-1/4 -z-10 h-28 w-[60%] -rotate-12 rounded-2xl border-[5px] border-[#ed5264]/25 after:absolute after:inset-x-0 after:top-1/2 after:border-t-[5px] after:border-[#ed5264]/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-7 -top-20 -z-10 size-52 rounded-full border-[5px] border-[#ed5264]/25 after:absolute after:inset-7 after:rounded-full after:border-[5px] after:border-[#ed5264]/25"
      />
      <h2 className="w-full text-pretty text-2xl font-black uppercase italic leading-none tracking-tight sm:w-auto sm:text-[clamp(1.5rem,3.1vw,2.5rem)] sm:leading-none">
        Stream from the front row
      </h2>
      <span className="inline-flex items-center gap-2 whitespace-nowrap text-xl font-black tracking-tight sm:text-2xl">
        <Image src={BEERPONG_LEAGUE_LOGO} alt="" width={48} height={48} className="size-10 object-contain sm:size-12" />
        BBPL League Pass
      </span>
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3.5 py-2.5 text-xs font-bold uppercase text-[#410c16] transition-colors group-hover:bg-rose-100 sm:px-4">
        Sign up <ArrowUpRight aria-hidden="true" className="size-4" />
      </span>
    </Link>
  )
}
