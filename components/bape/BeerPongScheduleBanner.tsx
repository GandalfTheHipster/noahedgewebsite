import { CalendarDays } from "lucide-react"
import Image from "next/image"
import type { ReactNode } from "react"

const fullDate = new Intl.DateTimeFormat("en-AU", { dateStyle: "full", timeZone: "UTC" })

export function BeerPongScheduleBanner({ title, date, children }: {
  title: string
  date: string
  children?: ReactNode
}) {
  return (
    <header className="relative isolate overflow-hidden rounded-2xl bg-[#3b111c] px-5 py-8 text-white max-sm:text-center sm:px-8 sm:py-11 lg:px-10">
      <Image
        src="/images/bbpl/league-pass/table.webp"
        alt=""
        fill
        sizes="(min-width: 640px) 65vw, 100vw"
        className="!left-auto -z-20 object-cover object-[center_64%] sm:!w-[65%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#351019] via-[#351019]/95 to-[#351019]/55 sm:via-[#351019]/90 sm:to-[#351019]/10" />
      <h1 className="text-[clamp(2.75rem,7vw,5rem)] font-extrabold leading-none tracking-tight">
        {title}
      </h1>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/95 max-sm:justify-center sm:text-base">
        <span className="flex items-center gap-2">
          <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
          <time dateTime={date}>{fullDate.format(new Date(date))}</time>
        </span>
        {children}
      </div>
    </header>
  )
}
