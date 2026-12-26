import Link from "next/link"
import { ChevronRight, Medal, Award, Sparkles, Trophy, BarChart3 } from "lucide-react"

import {
  BapePageShell,
  BapePageTitle,
  BapeSectionHeader,
} from "@/components/bape/BapePageChrome"
import { Button } from "@/components/ui/button"
import { OlympicsEditionCard } from "@/components/bape/OlympicsEditionCard"
import { TrophyAnimation } from "@/components/sports-animations"
import { OLYMPICS_2021_DATA } from "@/lib/data/olympics/olympics-2021"
import { OLYMPICS_2023_DATA } from "@/lib/data/olympics/olympics-2023"
import { OLYMPICS_2026_DATA } from "@/lib/data/olympics/olympics-2026"

const editions = [
  {
    href: "/bape/olympics/2026",
    data: OLYMPICS_2026_DATA,
    status: "Complete",
    disabled: false,
    logo: {
      light: "https://lh3.googleusercontent.com/d/17uin3KfxkBKEWJbwNBkc_n7_bjefVcFK",
      dark: "https://lh3.googleusercontent.com/d/1_yYYpYCl1vdr3luHZf5gOOJUNvroDUZ2",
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
    },
  },
]

const statsLinks = [
  {
    href: "/bape/olympics/stats/spotlight",
    title: "Fun Stats",
    icon: Sparkles,
  },
  {
    href: "/bape/olympics/stats",
    allTime: true,
    title: "Medal Table",
    icon: Medal,
  },
  {
    href: "/bape/olympics/stats/teams",
    allTime: true,
    title: "Team Rankings",
    icon: BarChart3,
  },
  {
    href: "/bape/olympics/stats/titles",
    allTime: true,
    title: "Title Rankings",
    icon: Trophy,
  },
  {
    href: "/bape/olympics/stats/event-winners",
    allTime: true,
    title: "Event Results",
    icon: Award,
  },
]

export function OlympicsHub({ view }: { view: "Home" | "Editions" | "Stats" }) {
  return (
    <BapePageShell>
      <div className="flex flex-col gap-5 sm:gap-8">
        <header className="max-sm:text-center">
          <BapePageTitle>
            <span className="inline-flex items-center gap-2 sm:gap-3">
              <span>Bape Olympics</span>
              <TrophyAnimation besideTitle />
            </span>
          </BapePageTitle>
        </header>

        {view !== "Stats" && (
          <section className="flex flex-col gap-5">
            <BapeSectionHeader title="Editions" />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {editions.map((edition) => (
                <OlympicsEditionCard key={edition.href} {...edition} showMvp={view === "Editions"} />
              ))}
            </div>
          </section>
        )}

        {view !== "Editions" && (
          <section className="flex flex-col gap-5">
            <BapeSectionHeader title="Stats" />
            <ul className="flex flex-col gap-2">
              {statsLinks.map(({ href, title, allTime, icon: Icon }) => (
                <li key={href}>
                  <Button
                    asChild
                    variant="outline"
                    className="h-12 w-full justify-start gap-3 rounded-xl bg-card text-left text-base has-[>svg]:px-4"
                  >
                    <Link href={href}>
                      <Icon aria-hidden="true" className="size-5 text-muted-foreground" />
                      <span>{allTime && <span className="hidden md:inline">All-Time </span>}{title}</span>
                      <ChevronRight aria-hidden="true" className="ml-auto size-4 text-muted-foreground" />
                    </Link>
                  </Button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </BapePageShell>
  )
}
