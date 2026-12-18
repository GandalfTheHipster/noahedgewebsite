import Image from "next/image"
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

function BowlingLineup({ players, onPhoto }: { players: NonNullable<SpotlightFact["lineup"]>; onPhoto: boolean }) {
  return (
    <ul aria-label="Estonia’s Wii Bowling scores" className={cn("grid grid-cols-2 gap-px", onPhoto ? "bg-white/15" : "bg-border")}>
      {players.map(player => (
        <li key={player.id} className={cn("min-w-0", onPhoto ? "bg-slate-950/25" : "bg-muted/60")}>
          <EntityTrigger
            type="person"
            id={player.id}
            className={cn("grid h-full w-full justify-items-center gap-1 p-2 text-center", onPhoto && "focus-visible:ring-inset focus-visible:ring-white")}
            aria-label={`${player.name}, ${player.score} pins`}
          >
            <Image src={player.image} alt="" width={72} height={72} className="size-16 rounded-full object-cover object-top sm:size-[4.5rem]" />
            <span className="text-xs font-medium leading-tight">{player.name}</span>
            <span className="text-sm font-semibold tabular-nums">{player.score}</span>
          </EntityTrigger>
        </li>
      ))}
    </ul>
  )
}

const layouts = {
  "widest-win": "feature",
  "beer-pong": "photo",
  "medal-lead": "landscape",
  "silver-and-bronze": "landscape",
  "pickleball-division-1": "photo",
  "team-bowling": "feature",
  "mario-kart": "landscape",
  drinking: "landscape",
  "team-rankings": "feature",
  "individual-bowling": "stat",
  "fifa-singles": "stat",
  pool: "photo",
  cooking: "photo",
} as const satisfies Record<SpotlightFact["id"], "feature" | "landscape" | "stat" | "photo">

export function OlympicsSpotlight({ facts }: { facts: SpotlightFact[] }) {
  return (
    <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
      {facts.map(({ id, label, emoji, subject, image, lineupPhoto, photo, portrait, portraitOverlay, lineup, value, headline, detail, href }) => {
        const layout = layouts[id]
        const feature = layout === "feature"
        const landscape = layout === "landscape"
        const stat = layout === "stat"
        const media = photo?.src || image
        const portraitPanel = landscape && portrait && !photo
        const hasLineup = Boolean(lineup?.length)
        const hasMedia = Boolean(media) || hasLineup
        const linkedNames = new Set<string>()
        const picture = lineup?.length ? (
          <div className={cn(
            "relative isolate grid min-w-0 overflow-hidden lg:order-last",
            lineupPhoto ? "bg-slate-950 text-white" : "bg-muted/40",
          )}>
            {lineupPhoto && (
              <div className="pointer-events-none absolute inset-0 -z-10">
                <Image
                  src={lineupPhoto}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 340px, 100vw"
                  className="object-cover object-[40%_45%]"
                />
                <div className="absolute inset-0 bg-slate-950/55" />
              </div>
            )}
            <BowlingLineup players={lineup} onPhoto={Boolean(lineupPhoto)} />
          </div>
        ) : media && (
          <div className={cn(
            "relative isolate overflow-hidden bg-muted",
            stat ? "size-[4.5rem] shrink-0 rounded-xl sm:size-20" : "h-36 sm:h-40",
            !stat && photo && "h-40 sm:h-44",
            feature && "lg:h-full lg:min-h-52",
            feature && id !== "widest-win" && "lg:order-last",
            landscape && "lg:h-44",
            portraitPanel && "lg:h-full lg:min-h-40",

          )}>
            <Image
              src={media}
              alt=""
              fill
              sizes={stat ? "96px" : landscape ? "(min-width: 1024px) 510px, 50vw" : "(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"}
              style={photo?.position ? { objectPosition: photo.position } : undefined}
              className={cn(
                portrait && !photo && !stat ? "object-contain object-bottom" : "object-cover",
                portrait && !photo && stat && "object-[center_26%]",
              )}
            />
            {portraitOverlay && (
              <div className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-black/70 to-transparent">
                <EntityTrigger type="person" id={entities.get(subject)?.id ?? ""} aria-label={`View ${subject}’s profile`} className="flex items-end">
                  <Image src={image} alt={subject} width={192} height={192} className="size-36 object-contain object-bottom sm:size-44" />
                </EntityTrigger>
              </div>
            )}
            {photo && !stat && (
              <span className="absolute bottom-2 left-2 rounded-md bg-black/75 px-2 py-1 text-xs text-white">
                {photo.caption}
              </span>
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
            <div className={cn("flex min-w-0 flex-col p-4", feature && "lg:justify-center lg:p-5")}>
              {stat ? (
                <div className="mb-1 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-medium text-muted-foreground">
                      {emoji && <span aria-hidden="true">{emoji}</span>}
                      {eventLink}
                    </p>
                    <p className="mt-2 break-words text-2xl font-semibold leading-tight tracking-tight text-amber-700 tabular-nums dark:text-amber-300">
                      {value}
                    </p>
                  </div>
                  {picture}
                </div>
              ) : (
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
                  <p className="flex items-center gap-1.5 font-medium text-muted-foreground">
                    {emoji && <span aria-hidden="true">{emoji}</span>}
                    {eventLink}
                  </p>
                  <span className={cn(
                    "font-semibold text-amber-700 tabular-nums dark:text-amber-300",
                    feature && "lg:basis-full lg:pt-2 lg:text-3xl lg:tracking-tight",
                  )}>{value}</span>
                </div>
              )}
              <h2 className={cn("mt-3 text-lg font-semibold leading-snug tracking-tight", feature && "lg:text-2xl")}>
                {linkNames(headline, linkedNames)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{linkNames(detail, linkedNames)}</p>

            </div>
          </article>
        )
      })}
    </div>
  )
}
