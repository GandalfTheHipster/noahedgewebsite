import { cn } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Medal, Award, Sparkles, Trophy, BarChart3 } from "lucide-react"

import {
  BapePageShell,
  BapePageTitle,
  pageHeader,
  pageTab,
  pageTabList,
  BapeSectionHeader,
} from "@/components/bape/BapePageChrome"
import { OlympicsEditionCard } from "@/components/bape/OlympicsEditionCard"
import { OLYMPICS_2021_CHESS_PHOTO, OLYMPICS_2021_DATA } from "@/lib/data/olympics/olympics-2021"
import { OLYMPICS_2023_DATA } from "@/lib/data/olympics/olympics-2023"
import { OLYMPICS_2026_DATA, OLYMPICS_2026_TEAM_PHOTOS } from "@/lib/data/olympics/olympics-2026"

const editions = [
  {
    href: "/bape/olympics/2026",
    data: OLYMPICS_2026_DATA,
    status: "Complete",
    disabled: false,
    logo: {
      light: "https://lh3.googleusercontent.com/d/17uin3KfxkBKEWJbwNBkc_n7_bjefVcFK",
      dark: "https://lh3.googleusercontent.com/d/1_yYYpYCl1vdr3luHZf5gOOJUNvroDUZ2",
      alt: "Bape Olympics 2026 logo",
    },
  },
  {
    href: "/bape/olympics/2023",
    data: OLYMPICS_2023_DATA,
    status: "Complete",
    disabled: false,
    logo: {
      light: "https://lh3.googleusercontent.com/d/1QzeHh6ZsE1Y-X281lbsxbVH9tUP4dcPJ",
      dark: "https://lh3.googleusercontent.com/d/1KTj3iVjm4bHpixPBtByO37g2wxPRddgY",
      alt: "Bape Olympics 2023 logo",
    },
  },
  {
    href: "/bape/olympics/2021",
    data: OLYMPICS_2021_DATA,
    status: "Complete",
    disabled: false,
    logo: {
      light: "https://lh3.googleusercontent.com/d/1dbTueuAXjlo-FpuC-e7sD3St6Ilph49M",
      dark: "https://lh3.googleusercontent.com/d/1Rk_ykqXzQXpvMT9L7Ap6Hb8uey1KTBOa",
      alt: "Bape Olympics Rockingham 2021 logo",
    },
  },
]

const statsLinks = [
  {
    href: "/bape/olympics/stats/spotlight",
    title: "Spotlight",
    image: "https://lh3.googleusercontent.com/d/1pp1SodFzMYOt02rkiM3tVzA0Wdg-IbEM",
    icon: Sparkles,
    accent: "border-amber-400/25",
    iconColor: "text-amber-200",
  },
  {
    href: "/bape/olympics/stats",
    title: "Medal table",
    image: "https://lh3.googleusercontent.com/d/1LZKE3SBlMtMAqHg2_I4TbJyEbIeVHPtH",
    icon: Medal,
    accent: "border-sky-400/25",
    iconColor: "text-sky-200",
  },
  {
    href: "/bape/olympics/stats/teams",
    title: "Team rankings",
    image: OLYMPICS_2026_TEAM_PHOTOS.Scotland ?? OLYMPICS_2026_DATA.imageOfTheDay,
    icon: BarChart3,
    accent: "border-emerald-400/25",
    iconColor: "text-emerald-200",
  },
  {
    href: "/bape/olympics/stats/titles",
    title: "Title rankings",
    image: OLYMPICS_2021_CHESS_PHOTO,
    icon: Trophy,
    accent: "border-orange-400/25",
    iconColor: "text-orange-200",
  },
  {
    href: "/bape/olympics/stats/event-winners",
    title: "Event winners",
    image: "https://lh3.googleusercontent.com/d/15biRjQkWSz1MQAr5-hV9mwrgvbD_-DL5",
    imagePosition: "center 55%",
    icon: Award,
    accent: "border-violet-400/25",
    iconColor: "text-violet-200",
  },
]

const tabs = [
  { label: "Home", href: "/olympics" },
  { label: "Editions", href: "/olympics/editions" },
  { label: "Stats", href: "/olympics/stats" },
] as const

export function OlympicsHub({ view }: { view: (typeof tabs)[number]["label"] }) {
  return (
    <BapePageShell>
      <div className="flex flex-col gap-5 sm:gap-8">
        <header className={pageHeader}>
          <BapePageTitle>Bape Olympics</BapePageTitle>
          <nav aria-label="Bape Olympics" className={pageTabList}>
            {tabs.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                scroll={false}
                aria-current={view === label ? "page" : undefined}
                className={cn(
                  pageTab,
                  view === label && "bg-muted text-foreground",
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
        </header>

        {view !== "Stats" && (
          <section className="flex flex-col gap-5">
            <BapeSectionHeader title="Editions" />

            <div className="grid gap-5 md:grid-cols-3">
              {editions.map((edition) => (
                <OlympicsEditionCard key={edition.href} {...edition} />
              ))}
            </div>
          </section>
        )}

        {view !== "Editions" && (
          <section className="flex flex-col gap-5">
            <BapeSectionHeader title="Stats" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {statsLinks.map(({ href, title, image, imagePosition, icon: Icon, accent, iconColor }) => (
                <Link
                  key={href}
                  href={href}
                  className={`group flex h-full flex-col overflow-hidden rounded-[1.5rem] border bg-card p-4 shadow-sm motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:border-foreground/20 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background ${accent}`}
                >
                  <div className={`relative isolate grid min-h-48 place-items-center overflow-hidden rounded-2xl border bg-zinc-900 sm:min-h-52 ${accent}`}>
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1024px) 33vw, 460px"
                      style={{ objectPosition: imagePosition }}
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/65 transition-colors group-hover:bg-black/55" />
                    <div className="relative flex flex-col items-center gap-3 px-4 py-6 text-center text-white">
                      <span className={`grid size-16 place-items-center rounded-2xl border bg-black/50 ${accent} ${iconColor}`}>
                        <Icon aria-hidden="true" className="size-9" strokeWidth={1.75} />
                      </span>
                      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                        {title}
                      </h3>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="absolute right-3 top-3 size-8 rounded-lg bg-black/60 p-1.5 text-white" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </BapePageShell>
  )
}
