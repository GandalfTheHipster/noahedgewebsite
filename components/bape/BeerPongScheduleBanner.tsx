import { CalendarDays } from "lucide-react"
import DirectImage from "@/components/ui/DirectImage"
import type { ReactNode } from "react"

import { TURNBULL_2023_TABLE_PHOTO } from "@/lib/data/beerpong/turnbull-2023"
import { cn } from "@/lib/utils"

const fullDate = new Intl.DateTimeFormat("en-AU", { dateStyle: "full", timeZone: "UTC" })

export function BeerPongScheduleBanner({ title, date, compactOnMobile = false, children }: {
  title: string
  date: string | null
  compactOnMobile?: boolean
  children?: ReactNode
}) {
  return (
    <header className={cn(
      "relative isolate overflow-hidden rounded-2xl bg-[#3b111c] px-5 py-8 text-white max-sm:text-center sm:px-8 sm:py-11 lg:px-10",
      compactOnMobile && "max-sm:overflow-visible max-sm:rounded-none max-sm:bg-transparent max-sm:p-0 max-sm:text-foreground",
    )}>
      <div className={cn("absolute inset-0 -z-10", compactOnMobile && "max-sm:hidden")}>
        <DirectImage
          src={TURNBULL_2023_TABLE_PHOTO}
          alt=""
          fill
          sizes="(min-width: 640px) 65vw, 100vw"
          className="!left-auto object-cover object-[center_64%] sm:!w-[65%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#351019] via-[#351019]/95 to-[#351019]/55 sm:via-[#351019]/90 sm:to-[#351019]/10" />
      </div>
      <h1 className={cn("text-[clamp(2.75rem,7vw,5rem)] font-extrabold leading-none tracking-tight", compactOnMobile && "max-sm:sr-only")}>
        {title}
      </h1>
      <div className={cn(
        "mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-white/95 max-sm:justify-center sm:text-base",
        compactOnMobile && "max-sm:mt-0 max-sm:gap-x-4 max-sm:gap-y-1 max-sm:text-foreground",
      )}>
        {date && (
          <span className="flex items-center gap-2">
            <CalendarDays aria-hidden="true" className={cn("size-4 shrink-0", compactOnMobile && "max-sm:hidden")} />
            <time dateTime={date}>{fullDate.format(new Date(date))}</time>
          </span>
        )}
        {children}
      </div>
    </header>
  )
}
