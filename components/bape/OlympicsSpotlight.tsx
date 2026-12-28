import DirectImage from "@/components/ui/DirectImage"
import { getBapeMediaSource } from "@/lib/bape-media"
import Link from "next/link"

import { EntityTrigger, type EntityType } from "@/components/entity/EntityTrigger"
import { BAPE_PROFILES } from "@/lib/data/BapeProfiles"
import { OLYMPIC_COUNTRIES } from "@/lib/data/olympics/countries"
import type { SpotlightFact } from "@/lib/data/olympics/spotlight"
import { cn } from "@/lib/utils"

const entities = new Map<string, { type: EntityType; id: string }>([
  ...BAPE_PROFILES.map(profile => [
    `${profile.firstName} ${profile.lastName}`,
    { type: "person", id: String(profile.bapeID) },
  ] as const),
  ...OLYMPIC_COUNTRIES.map(country => [
    country.name,
    { type: "country", id: country.name },
  ] as const),
])
const names = [...entities.keys()]
  .sort((a, b) => b.length - a.length)
  .map(name => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
const namePattern = new RegExp(`\\b(${names.join("|")})\\b`)

function linkNames(text: string, linkedNames: Set<string>) {
  return text.split(namePattern).map((part, index) => {
    const entity = index % 2 === 1 ? entities.get(part) : undefined
    if (!entity || linkedNames.has(part)) return part

    linkedNames.add(part)
    return (
      <EntityTrigger
        key={part}
        type={entity.type}
        id={entity.id}
        className="inline text-inherit underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-current"
      >
        {part}
      </EntityTrigger>
    )
  })
}

const layouts = {
  "widest-win": "feature",
  "beer-pong": "photo",
  "medal-lead": "landscape",
  "silver-and-bronze": "landscape",
  "pickleball-division-1": "photo",
  "kyle-taplin-titles": "feature",
  "mario-kart": "landscape",
  drinking: "landscape",
  "team-rankings": "feature",
  "individual-bowling": "stat",
  "team-bowling": "photo",
  pool: "photo",
  cooking: "photo",
} as const satisfies Record<SpotlightFact["id"], "feature" | "landscape" | "stat" | "photo">

export function OlympicsSpotlight({ facts }: { facts: SpotlightFact[] }) {
  return (
    <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
      {facts.map(({ id, label, emoji, subject, image, photo, portrait, portraitOverlay, portraitBackground, value, headline, detail, href }) => {
        const layout = layouts[id]
        const feature = layout === "feature"
        const landscape = layout === "landscape"
        const stat = layout === "stat"
        const showPortraitBackground = Boolean(portraitBackground && (!photo || portraitOverlay))
        const media = (showPortraitBackground && portraitOverlay ? portraitBackground : photo?.src) || image
        const portraitPanel = landscape && portrait && !photo
        const hasMedia = Boolean(media)
        const linkedNames = new Set<string>()
        const picture = media && (
          <div className={cn(
            "relative isolate overflow-hidden bg-muted",
            stat ? "size-[4.5rem] shrink-0 rounded-xl sm:size-20" : "h-36 sm:h-40",
            !stat && photo && "h-40 sm:h-44",
            id === "widest-win" && "h-52 sm:h-64",
            id === "team-bowling" && "aspect-video h-auto sm:h-auto",
            feature && "lg:h-full lg:min-h-52",
            feature && id !== "widest-win" && "lg:order-last",
            landscape && "lg:h-44",
            (id === "mario-kart" || id === "drinking") && photo && "aspect-[2/1] h-auto sm:h-auto lg:h-auto",
            portraitPanel && "lg:h-full lg:min-h-40",

          )}>
            {showPortraitBackground && !portraitOverlay && portraitBackground && (
              <DirectImage
                src={getBapeMediaSource(portraitBackground, "thumb")}
                alt=""
                fill
                sizes={stat ? "96px" : "(min-width: 1024px) 320px, 50vw"}
                className="scale-110 object-cover brightness-[.35] blur-sm"
              />
            )}
            <DirectImage
              src={getBapeMediaSource(media, "thumb")}
              alt=""
              fill
              sizes={stat ? "96px" : landscape ? "(min-width: 1024px) 510px, 50vw" : "(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"}
              style={photo?.position ? { objectPosition: photo.position } : undefined}
              className={cn(
                id === "pickleball-division-1" && photo && "origin-[49%_63%] scale-[1.25]",
                showPortraitBackground && portraitOverlay && "scale-110 brightness-[.35] blur-sm",
                portrait && !photo && (showPortraitBackground || !stat) ? "object-contain object-bottom" : "object-cover",
                portrait && !photo && stat && "object-[center_26%]",
              )}
            />
            {portraitOverlay && (
              <div className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-black/70 to-transparent">
                <EntityTrigger type="person" id={entities.get(subject)?.id ?? ""} aria-label={`View ${subject}’s profile`} className="flex items-end">
                  <DirectImage src={getBapeMediaSource(image, "thumb")} alt={subject} width={192} height={192} className="size-36 object-contain object-bottom sm:size-44" />
                </EntityTrigger>
              </div>
            )}
          </div>
        )
        const eventLink = (
          <Link
            href={href}
            className="rounded-sm underline decoration-muted-foreground/50 underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {label}
          </Link>
        )

        return (
          <article
            key={id}
            className={cn(
              "grid min-w-0 overflow-hidden rounded-2xl border bg-card lg:col-span-2",
              hasMedia && !stat && "grid-rows-[auto_1fr]",
              feature && "sm:col-span-2 lg:col-span-4",
              feature && hasMedia && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-1",
              landscape && "lg:col-span-3",
              portraitPanel && "lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:grid-rows-1",
            )}
          >
            {!stat && picture}
            <div className={cn("flex min-w-0 flex-col p-4", feature && "lg:p-5")}>
              <div className={cn(stat && "flex items-center justify-between gap-3")}>
                <div className="min-w-0">
                  {value && (
                    <p className={cn(
                      "mb-1.5 font-semibold text-amber-700 tabular-nums dark:text-amber-300",
                      stat && "text-2xl leading-tight tracking-tight",
                      feature && "lg:text-3xl lg:tracking-tight",
                    )}>{value}</p>
                  )}
                  <h2 className={cn("text-lg font-semibold leading-snug tracking-tight", feature && "lg:text-2xl")}>
                    {linkNames(headline, linkedNames)}
                  </h2>
                </div>
                {stat && picture}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{linkNames(detail, linkedNames)}</p>
              <p className="mt-auto flex flex-wrap items-center gap-x-1.5 gap-y-1 pt-3 text-sm font-medium text-muted-foreground">
                {emoji && <span aria-hidden="true">{emoji}</span>}
                {eventLink}
              </p>
            </div>
          </article>
        )
      })}
    </div>
  )
}
