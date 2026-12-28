import type { Metadata } from "next"
import DirectImage from "@/components/ui/DirectImage"
import { getBapeMediaSource } from "@/lib/bape-media"

import { BapePageShell, BapeSectionHeader } from "@/components/bape/BapePageChrome"
import { OlympicsImageGallery } from "@/components/bape/OlympicsImageGallery"
import { PersonProfileButtonByName } from "@/components/entity/PersonProfileButton"
import { TURNBULL_2023 } from "@/lib/data/beerpong/turnbull-2023"

const { title, logo, photo, winner, brackets, images } = TURNBULL_2023

export const metadata: Metadata = { title, icons: { icon: logo } }

export default function TurnbullTournamentPage() {
  return (
    <BapePageShell>
      <div className="space-y-8 sm:space-y-10">
        <header className="overflow-hidden rounded-2xl border bg-card">
          <div className="relative isolate grid min-h-44 place-items-center overflow-hidden bg-neutral-950 sm:min-h-64">
            <DirectImage src={getBapeMediaSource(photo, "large")} alt="" fill preload sizes="100vw" className="-z-20 object-cover object-[center_25%]" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-neutral-950/55" />
            <DirectImage src={logo} alt="" width={180} height={180} className="size-32 object-contain drop-shadow-lg sm:size-44" />
          </div>
          <div className="flex flex-col items-center gap-4 border-t-2 border-[#f5efd7] p-5 text-center sm:flex-row sm:justify-between sm:p-7 sm:text-left">
            <div>
              <h1 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
                <span className="block">andrew turnbull</span>
                <span className="block">Beer Pong Tournament {TURNBULL_2023.year}</span>
              </h1>
            </div>
            <div className="flex shrink-0 flex-wrap items-center justify-center gap-2 sm:flex-col sm:items-start">
              <span className="text-sm font-semibold text-muted-foreground">Winner</span>
              <PersonProfileButtonByName name={winner} />
            </div>
          </div>
        </header>

        <section className="space-y-4">
          <BapeSectionHeader title="Tournament brackets" />
          <div className="grid gap-4 lg:grid-cols-3">
            {brackets.map(({ title: bracketTitle, src }) => (
              <figure key={bracketTitle} className="overflow-hidden rounded-xl border bg-card">
                <a href={src} target="_blank" rel="noreferrer" className="block focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
                  <DirectImage src={src} alt={`Open the original ${bracketTitle.toLowerCase()} graphic`} width={1060} height={750} sizes="(min-width: 1024px) 33vw, 100vw" className="h-auto w-full" />
                </a>
                <figcaption className="px-4 py-3 text-sm font-semibold">
                  {bracketTitle === "Grand final" ? `Grand final · ${winner} wins` : bracketTitle}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <BapeSectionHeader title="Tournament photos" />
          <OlympicsImageGallery title={title} images={images} showDirectLink paginated />
        </section>
      </div>
    </BapePageShell>
  )
}
