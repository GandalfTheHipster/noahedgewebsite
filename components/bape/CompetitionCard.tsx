import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"

const accents = {
  orange: "border-t-orange-500/70",
  sky: "border-t-sky-500/70",
  violet: "border-t-violet-500/70",
  amber: "border-t-amber-500/70",
  maroon: "border-t-[#781c2d]",
  cream: "border-t-[#f5efd7]",
  green: "border-t-emerald-600",
}

const photoTints = {
  orange: "bg-orange-500/25",
  sky: "bg-sky-500/25",
  violet: "bg-violet-500/25",
  amber: "bg-amber-500/25",
  maroon: "bg-[#781c2d]/35",
  cream: "bg-neutral-900/45",
  green: "bg-emerald-900/30",
}

export type CompetitionCardLogo = string | { light: string; dark: string }

type CompetitionCardProps = {
  href?: string
  title: string
  subtitle: string
  photo?: string
  photoPosition?: string
  tintPhoto?: boolean
  logo?: CompetitionCardLogo
  logoOverPhoto?: boolean
  logoPanelClassName?: string
  teamLogos?: readonly { code: string; name: string; logo: string }[]
  titleAside?: ReactNode
  accent: keyof typeof accents
  results?: { label: string; value: ReactNode }[]
  children?: ReactNode
}

export const competitionResultProfile =
  "min-h-8 w-full rounded-md border-0 bg-transparent p-0 shadow-none hover:translate-y-0 hover:bg-transparent hover:shadow-none [&_img]:size-7 [&_.truncate]:whitespace-normal [&_.whitespace-nowrap]:whitespace-normal"

export function CompetitionCard({
  href,
  title,
  subtitle,
  photo,
  photoPosition,
  tintPhoto = false,
  logo,
  logoOverPhoto = false,
  logoPanelClassName,
  teamLogos,
  titleAside,
  accent,
  results,
  children,
}: CompetitionCardProps) {
  const logoImages = logo && (
    <>
      <Image
        src={typeof logo === "string" ? logo : logo.light}
        alt=""
        width={logoOverPhoto ? 144 : 64}
        height={logoOverPhoto ? 108 : 48}
        className={cn("max-h-full w-full object-contain", typeof logo !== "string" && "dark:hidden")}
      />
      {typeof logo !== "string" && (
        <Image
          src={logo.dark}
          alt=""
          width={logoOverPhoto ? 144 : 64}
          height={logoOverPhoto ? 108 : 48}
          className="hidden max-h-full w-full object-contain dark:block"
        />
      )}
    </>
  )

  return (
    <article className="group/card relative isolate flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow focus-within:shadow-md hover:shadow-md">
      <div className={cn("relative aspect-[2/1] w-full max-h-48 shrink-0 overflow-hidden bg-muted", !photo && accent === "green" && "bg-[radial-gradient(ellipse_at_center,#24674d,#0a261d_85%)]")}>
        {photo && <Image
          src={photo}
          alt=""
          fill
          style={{ objectPosition: photoPosition }}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/card:scale-105"
        />}
        {tintPhoto && (
          <div
            aria-hidden="true"
            className={cn("pointer-events-none absolute inset-0 backdrop-blur-[2px] backdrop-brightness-75", photoTints[accent])}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-bl from-black/25 via-transparent to-transparent" />
        {logoImages && logoOverPhoto && teamLogos && (
          <div className="absolute inset-0 grid grid-cols-[1fr_1.15fr_1fr] items-center gap-3 px-4 sm:gap-4">
            {[teamLogos.slice(0, Math.ceil(teamLogos.length / 2)), teamLogos.slice(Math.ceil(teamLogos.length / 2))].map((teams, index) => (
              <div key={index} className={cn("grid grid-cols-1 place-items-center gap-y-1 sm:grid-cols-2 sm:gap-y-2", index === 0 ? "col-start-1 row-start-1" : "col-start-3 row-start-1")}>
                {teams.map(({ code, name, logo }, teamIndex) => (
                  <Image
                    key={code}
                    src={logo}
                    alt={name}
                    width={48}
                    height={48}
                    style={{ gridRow: teamIndex + 1 }}
                    className={cn("col-start-1 size-[clamp(2rem,12vw,3rem)] object-contain drop-shadow-md sm:size-9", (index === 0) === (teamIndex === 1) ? "sm:col-start-1" : "sm:col-start-2")}
                  />
                ))}
              </div>
            ))}
            <div className="col-start-2 row-start-1 mx-auto flex max-h-28 w-full max-w-32 items-center sm:max-w-24">
              {logoImages}
            </div>
          </div>
        )}
        {logoImages && logoOverPhoto && !teamLogos && (
          <div className={cn("pointer-events-none absolute inset-0 isolate m-auto flex h-3/4 max-h-28 w-2/5 max-w-36 items-center before:absolute before:-inset-3 before:-z-10 before:bg-[radial-gradient(ellipse,rgba(0,0,0,0.3),transparent_72%)]", logoPanelClassName)}>
            {logoImages}
          </div>
        )}
      </div>

      <div className={cn("flex flex-1 items-center gap-3 border-t-2 px-4 py-3.5", accents[accent])}>
        <div className="min-w-0 flex-1">
          <h3 className="whitespace-pre-line text-lg font-semibold leading-tight tracking-tight">
            {href ? (
              <Link
                href={href}
                className="focus-visible:outline-none after:absolute after:inset-0 after:z-10 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"
              >
                {title}
                <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-zinc-950/75 text-white transition-colors group-hover/card:bg-zinc-950">
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            ) : title}
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {titleAside}
        {logoImages && !logoOverPhoto && (
          <div className="flex h-12 w-16 shrink-0 items-center justify-center">
            {logoImages}
          </div>
        )}
      </div>

      {results?.length ? (
        <dl className="divide-y border-t bg-muted/25 px-4">
          {results.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[minmax(5rem,2fr)_minmax(0,3fr)] items-center gap-2 py-1.5">
              <dt className="text-xs font-medium leading-snug text-muted-foreground">{label}</dt>
              <dd className="min-w-0 text-sm font-medium [&>a]:relative [&>a]:z-20 [&>button]:relative [&>button]:z-20">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      ) : children && (
        <div className="border-t bg-muted/25 px-4 py-3 text-sm">{children}</div>
      )}
    </article>
  )
}
