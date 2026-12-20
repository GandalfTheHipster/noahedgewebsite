import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, CalendarDays } from "lucide-react"

import { CountryProfileButton } from "@/components/entity/CountryProfileButton"
import { PersonProfileButtonByName } from "@/components/entity/PersonProfileButton"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import type { OlympicPageData } from "@/lib/data/olympics/olympics-template"
import { cn } from "@/lib/utils"

type OlympicsEditionCardProps = {
  href: string
  data: OlympicPageData
  status: string
  disabled?: boolean
  logo?: {
    light: string
    dark: string
    alt: string
  }
}

export function OlympicsEditionCard({
  href,
  data,
  status,
  disabled = false,
  logo,
}: OlympicsEditionCardProps) {
  const accent =
    data.date === "2021"
      ? {
          card: "border-orange-400/25",
          wash: "bg-orange-400/[0.08]",
        }
      : data.date === "2023"
        ? {
            card: "border-sky-400/25",
            wash: "bg-sky-400/[0.08]",
          }
        : {
            card: "border-violet-400/25",
            wash: "bg-violet-400/[0.08]",
          }

  return (
    <article
      className={cn(
        "relative isolate flex h-full flex-col overflow-hidden rounded-[1.5rem] border bg-card shadow-sm",
        accent.card,
        !disabled &&
          "group transition duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-xl",
      )}
    >
      <div className="relative grid min-h-52 place-items-center overflow-hidden bg-muted/30">
        <Image
          src={data.imageOfTheDay}
          alt={data.title}
          fill
          className={cn(
            "object-cover opacity-25 blur-[2px] scale-105 transition duration-500",
            disabled ? "grayscale" : "group-hover:scale-110",
          )}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-background/45 dark:from-zinc-950/75 dark:via-zinc-900/55 dark:to-zinc-800/35"
        />
        <div className={cn("pointer-events-none absolute inset-0", accent.wash)} />
        {disabled ? (
          <Badge className="absolute left-4 top-4" variant="secondary">
            {status}
          </Badge>
        ) : null}
        {logo ? (
          <div className="relative flex h-32 w-full max-w-72 items-center justify-center p-4 sm:h-36">
            <Image
              src={logo.light}
              alt={logo.alt}
              width={320}
              height={180}
              className="h-full w-full object-contain drop-shadow-sm dark:hidden"
            />
            <Image
              src={logo.dark}
              alt={logo.alt}
              width={320}
              height={180}
              className="hidden h-full w-full object-contain drop-shadow-2xl dark:block"
            />
          </div>
        ) : (
          <div className="relative px-6 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Bape Olympics
            </p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">
              {data.date}
            </p>
          </div>
        )}
      </div>
      {!disabled && (
        <Link
          href={href}
          aria-label={`View ${data.title}`}
          className="absolute inset-0 z-10 rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full border border-border/70 bg-background/90 text-foreground shadow-sm">
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </span>
        </Link>
      )}
      <div className="flex flex-1 flex-col gap-5 px-5 pb-5 pt-4">
        <div>
          <h3 className="text-xl font-semibold leading-tight tracking-tight">
            {data.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {data.location}
          </p>
        </div>
        {disabled ? (
          <>
            <p className="text-sm text-muted-foreground">
              Coming soon. Details will appear here once the format is
              confirmed.
            </p>
            <span
              className={cn(
                buttonVariants({ variant: "secondary" }),
                "w-full opacity-70",
              )}
            >
              Coming Soon
            </span>
          </>
        ) : (
          <>
            {status === "Underway" ? (
              <div className="grid gap-1 border-y py-3 text-sm">
                <p className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span aria-hidden="true" className="size-2 rounded-full bg-green-500" />
                  Underway
                </p>
                <p className="font-semibold">{data.startDate}</p>
              </div>
            ) : status === "Upcoming" ? (
              <div className="grid grid-cols-2 gap-5 border-y py-3 text-sm">
                <div className="col-span-2 flex items-start gap-3">
                  <CalendarDays className="mt-1 size-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Starts</p>
                    <p className="font-semibold">{data.startDate ?? "TBA"}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-auto grid grid-cols-2 gap-4 text-sm">
                <div className="grid min-w-0 content-start gap-1">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Winner</p>
                  {data.winner ? (
                    <CountryProfileButton
                      country={data.winner}
                      compact
                      className="relative z-20 w-full min-w-0 border-0 bg-transparent px-0 py-0 shadow-none hover:translate-y-0 hover:bg-transparent hover:shadow-none"
                    />
                  ) : (
                    <p className="truncate font-semibold">TBA</p>
                  )}
                </div>
                <div className="grid min-w-0 content-start gap-1">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">MVP</p>
                  {data.mvp ? (
                    <PersonProfileButtonByName
                      name={data.mvp}
                      compact
                      className="relative z-20 w-full min-w-0 border-0 bg-transparent px-0 py-0 shadow-none hover:translate-y-0 hover:bg-transparent hover:shadow-none"
                    />
                  ) : (
                    <p className="truncate font-semibold">TBA</p>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </article>
  )
}
