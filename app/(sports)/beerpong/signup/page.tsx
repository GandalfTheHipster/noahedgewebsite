import { ArrowDown, Check, ChevronDown } from "lucide-react"
import type { Metadata } from "next"
import DirectImage from "@/components/ui/DirectImage"
import { getBapeMediaSource } from "@/lib/bape-media"
import Link from "next/link"

import { BapePageShell, BapePanel } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { TURNBULL_2023, TURNBULL_2023_TABLE_PHOTO } from "@/lib/data/beerpong/turnbull-2023"

import { LeaguePassSignup } from "./league-pass-signup"

export const metadata: Metadata = {
  title: "BBPL League Pass",
  description: "The Bape Beer Pong League’s satirical streaming pass. Every game, every cup, one season pass.",
}

const perks = [
  { label: "Live and on-demand", detail: "Catch every game from the opening toss to the last cup." },
  { label: "Ad-free viewing", detail: "Stay with the venue feed during breaks." },
  { label: "Offline downloads", detail: "Take the replays with you." },
  { label: "Simultaneous streams", detail: "Watch on up to three devices at once." },
  { label: "Multiview", detail: "Follow up to four games on one screen." },
  { label: "More ways to watch", detail: "Pick a broadcast angle when the camera crew remembers." },
]

const matchNight = [
  { photo: "https://lh3.googleusercontent.com/d/1hpX9LpfezJU7I_jAAMdmth48fOHggV1V", caption: "The shot", alt: "A player lines up a toss under the patio lights" },
  { photo: TURNBULL_2023_TABLE_PHOTO, caption: "The table", alt: "Players gather around a beer pong table set with cups" },
  { photo: "https://lh3.googleusercontent.com/d/1oDd_tdUOty3aDep2Dy4uSlq1N6m_AFeM", caption: "The aftermath", alt: "Players raise their arms at the far end of the table" },
]

export default function BeerPongSignupPage() {
  return (
    <BapePageShell>
      <div className="flex flex-col gap-8 sm:gap-12">
        <div className="flex flex-col gap-5 sm:gap-8">
          <BeerPongPageHeader />

          <section
            aria-labelledby="league-pass-title"
            className="isolate grid overflow-hidden rounded-[1.5rem] bg-[#381018] text-[#fff5e6] md:grid-cols-[0.9fr_1.1fr]"
          >
            <div className="relative z-10 flex flex-col items-start justify-center px-6 pb-8 pt-9 sm:px-10 sm:pb-10 md:py-14 lg:px-12 [container-type:inline-size]">
              <p className="mb-4 border-l-2 border-[#f7aa87] pl-3 text-xs font-bold uppercase tracking-[0.19em] text-[#ffd0bc]">
                BBPL League Pass
              </p>
              <h2
                id="league-pass-title"
                className="text-[clamp(1.875rem,15cqw,4.25rem)] font-black uppercase leading-[0.92] tracking-[-0.065em]"
              >
                <span className="block">Every game.</span>
                <span className="block text-[#ffb895]">Every cup.</span>
              </h2>
              <p className="mt-5 max-w-sm text-pretty text-sm leading-relaxed text-[#f4dbd4] sm:text-base">
                Stream every Bape Beer Pong League game live or on demand. From the first toss of the season to the last cup of the finals.
              </p>
              <a
                href="#season-pass"
                className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-full bg-[#ffe5cf] px-5 py-2.5 text-sm font-bold text-[#381018] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                View season pass <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
            <div className="relative min-h-56 overflow-hidden sm:min-h-80 md:min-h-[26rem]">
              <DirectImage
                src={getBapeMediaSource(TURNBULL_2023.photo, "large")}
                alt="A player follows through on a toss across a table of cups"
                fill
                preload
                sizes="(min-width: 1152px) 600px, (min-width: 768px) 55vw, 100vw"
                className="object-cover object-[62%_52%]"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#381018]/50 via-transparent to-[#381018]/25 md:bg-gradient-to-r md:from-[#381018]/70" />
              <div className="absolute bottom-4 right-4 w-[clamp(4.5rem,12vw,8.5rem)] rotate-3 rounded-sm bg-[#fff5e6] p-1.5 pb-3 shadow-xl sm:bottom-6 sm:right-6">
                <DirectImage
                  src="https://lh3.googleusercontent.com/d/17VQBi4LcwAMUzEL6FeYn77SFBOtbJy5i"
                  alt="A league player in a beanie and varsity jacket"
                  width={480}
                  height={720}
                  sizes="136px"
                  className="h-auto w-full rounded-[1px]"
                />
              </div>
            </div>
          </section>
        </div>

        <section id="season-pass" aria-labelledby="season-pass-title" className="scroll-mt-40 md:scroll-mt-24">
          <BapePanel className="grid overflow-hidden md:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)]">
            <div className="flex flex-col justify-center bg-[#ffeddc] p-6 text-[#381018] sm:p-9">
              <h2 id="season-pass-title" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Season Pass
              </h2>
              <p className="mb-5 mt-3 flex flex-wrap items-baseline gap-x-2">
                <span className="text-6xl font-black leading-none tracking-tighter">$25</span>
                <span className="text-sm font-semibold">AUD / season</span>
              </p>
              <LeaguePassSignup />
            </div>
            <div className="p-6 sm:p-9">
              <h3 className="text-lg font-bold tracking-tight">What’s included</h3>
              <ul className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {perks.map(({ label, detail }) => (
                  <li key={label} className="flex gap-2.5 border-t border-border pt-3">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#8d3043] dark:text-[#ffb895]" />
                    <div>
                      <p className="text-sm font-bold">{label}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </BapePanel>
        </section>

        <section aria-labelledby="match-night-title">
          <h2 id="match-night-title" className="mb-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Around the table
          </h2>
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {matchNight.map(({ photo, caption, alt }) => (
              <figure key={photo} className="relative isolate aspect-[3/2] overflow-hidden rounded-xl bg-[#381018]">
                <DirectImage
                  src={getBapeMediaSource(photo, "thumb")}
                  alt={alt}
                  fill
                  sizes="(min-width: 1152px) 352px, (min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-4 pb-3 pt-8 text-sm font-bold text-white">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section aria-labelledby="league-pass-faq" className="grid gap-4 border-t border-border pt-6 sm:grid-cols-[1fr_2fr] sm:gap-8 sm:pt-8">
          <h2 id="league-pass-faq" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            League Pass FAQ
          </h2>
          <div className="divide-y divide-border border-y border-border">
            <details className="group">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                What does the season pass cover?
                <ChevronDown aria-hidden="true" className="size-4 shrink-0 group-open:rotate-180" />
              </summary>
              <p className="pb-4 text-sm text-muted-foreground">Regular season and playoffs, including any overtime caused by a ball rolling under the couch.</p>
            </details>
            <details className="group">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                Do blackout restrictions apply?
                <ChevronDown aria-hidden="true" className="size-4 shrink-0 group-open:rotate-180" />
              </summary>
              <p className="pb-4 text-sm text-muted-foreground">Only when someone unplugs the router to charge their phone.</p>
            </details>
            <details className="group">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                Where can I find the schedule?
                <ChevronDown aria-hidden="true" className="size-4 shrink-0 group-open:rotate-180" />
              </summary>
              <p className="pb-4 text-sm text-muted-foreground">
                Find game days and playoff dates on the{" "}
                <Link href="/beerpong" className="font-semibold text-foreground underline underline-offset-4">BBPL league page</Link>.
              </p>
            </details>
          </div>
        </section>
      </div>
    </BapePageShell>
  )
}
