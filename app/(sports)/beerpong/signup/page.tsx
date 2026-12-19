import type { Metadata } from "next"
import { Check } from "lucide-react"

import { BapePageShell, BapePanel } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"

import { LeaguePassSignup } from "./league-pass-signup"

export const metadata: Metadata = {
  title: "BBPL League Pass",
}

const perks = [
  { label: "Live and on-demand", detail: "Watch every BBPL game live or catch the replay." },
  { label: "Ad-free viewing", detail: "Stay with the venue feed during breaks." },
  { label: "Offline downloads", detail: "Download games to watch offline." },
  { label: "Simultaneous streams", detail: "Stream on up to three devices at once." },
  { label: "Multiview", detail: "Watch up to four games at once." },
  { label: "More ways to watch", detail: "Choose from additional broadcast options." },
]

export default function BeerPongSignupPage() {
  return (
    <BapePageShell>
      <div className="flex flex-col gap-5 sm:gap-8">
        <BeerPongPageHeader />
        <BapePanel className="overflow-hidden">
          <section aria-labelledby="league-pass-title">
            <div className="relative isolate overflow-hidden bg-gradient-to-r from-[#410c16] to-[#970f24] px-6 py-8 text-white sm:px-10 sm:py-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-24 -z-10 size-72 rounded-full border-4 border-rose-300/20 after:absolute after:inset-9 after:rounded-full after:border-4 after:border-rose-300/20"
              />
              <h2 id="league-pass-title" className="text-4xl font-black tracking-tight sm:text-5xl">
                BBPL League Pass
              </h2>
              <p className="mt-4 max-w-2xl text-pretty text-rose-100 sm:text-lg">
                Stream every BBPL game live or on demand, all in one place. Watch ad-free on up to three devices at once, or download games to watch offline.
              </p>
            </div>
            <div className="grid items-start gap-6 px-6 py-6 sm:px-10 sm:py-8 md:grid-cols-[minmax(0,1fr)_18rem]">
              <div>
                <h3 className="text-lg font-bold">What’s included</h3>
                <ul className="mt-2 divide-y">
                  {perks.map(({ label, detail }) => (
                    <li key={label} className="flex items-start gap-3 py-3">
                      <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-rose-700 dark:text-rose-300" />
                      <div>
                        <p className="font-semibold">{label}</p>
                        <p className="text-sm text-muted-foreground">{detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border bg-muted/40 p-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-wide">Prepay and save</p>
                <p className="mb-4 flex items-baseline gap-2">
                  <span className="text-3xl font-bold tracking-tight">$25</span>
                  <span className="text-sm font-medium text-muted-foreground">AUD / season</span>
                </p>
                <LeaguePassSignup />
              </div>
            </div>
          </section>
        </BapePanel>
      </div>
    </BapePageShell>
  )
}
