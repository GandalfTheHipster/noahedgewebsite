import Image, { getImageProps } from "next/image"
import Link from "next/link"

import { ArrowUpRight } from "lucide-react"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { SocialLinks } from "@/components/landing/SocialLinks"
import { BapePageTitle } from "@/components/bape/BapePageChrome"
import { SiteNav, siteContainer } from "@/components/site-nav"
import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"
import { OLYMPICS_2023_KAZAKHSTAN_PHOTO } from "@/lib/data/olympics/olympics-2023"

const projects = [
  {
    imageSrc: OLYMPICS_2023_KAZAKHSTAN_PHOTO,
    title: "Bape Olympics",
    description:
      "Events, medals and questionable athleticism.",
    href: "/olympics",
  },
  {
    imageSrc: BEERPONG_LEAGUE_LOGO,
    title: "Bape Beer Pong League",
    description:
      "Fixtures, results and standings.",
    href: "/beerpong",
  },
]

const portrait = { alt: "Noah Edge", width: 900, height: 1200 }
const { props: mobilePortrait } = getImageProps({
  ...portrait,
  src: "https://lh3.googleusercontent.com/d/1x23qIj86Ehu865whJM4O-KnyWgU1h73d",
  sizes: "176px",
  loading: "eager",
  fetchPriority: "high",
})
const { props: desktopPortrait } = getImageProps({
  ...portrait,
  src: "https://lh3.googleusercontent.com/d/1FTUekZzvg-0TOX_bx-d2M4K2VI021SDk",
  sizes: "300px",
})

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="flex min-h-screen w-full flex-col items-center">
        <SiteNav />

        <div className={`${siteContainer} flex flex-col items-center`}>
          <section className="grid w-full items-center gap-8 py-8 md:grid-cols-[1fr_300px] md:gap-16 lg:gap-24">
            <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
              <div className="space-y-4">
                <BapePageTitle>Noah Edge</BapePageTitle>
                <p className="mx-auto max-w-lg text-base leading-relaxed text-muted-foreground md:mx-0">
                  Software engineering student at Curtin, based in Perth. Into
                  history, politics and video games.
                </p>
              </div>
              <SocialLinks />
            </div>

            <div className="relative order-first mx-auto w-full max-w-[11rem] md:order-none md:max-w-none">
              <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-muted">
                <picture>
                  <source media="(min-width: 768px)" srcSet={desktopPortrait.srcSet} sizes={desktopPortrait.sizes} />
                  <img
                    {...mobilePortrait}
                    alt={portrait.alt}
                    className="block aspect-square w-full object-cover object-center md:aspect-[5/4] md:object-[center_30%]"
                  />
                </picture>
              </div>
            </div>
          </section>

          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="w-full border-t border-border/60 pt-8 pb-12 md:pb-20"
          >
            <h2
              id="projects-heading"
              className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Projects
            </h2>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
              {projects.map((project) => (
                <article key={project.title} className="h-full">
                  <Link
                    href={project.href}
                    className="group flex h-full flex-col rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                  >
                    <div className="aspect-video overflow-hidden rounded-lg bg-black md:aspect-[2.35/1]">
                      <Image
                        src={project.imageSrc}
                        alt=""
                        width={700}
                        height={400}
                        sizes="(min-width: 1152px) 532px, (min-width: 768px) 46vw, 100vw"
                        className={`h-full w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03] ${project.href === "/beerpong" ? "object-contain p-5" : "object-cover md:object-[center_15%]"}`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col pt-5">
                      <h3 className="flex items-center gap-3 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                        {project.title}
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                        {project.description}
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="w-full max-w-6xl px-5 sm:px-8"
        >
          <div className="grid gap-8 border-t border-border/60 py-10 sm:py-12 md:grid-cols-2 md:pb-20">
            <div>
              <h2
                id="contact-heading"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Say hello
              </h2>
              <a
                href="mailto:hello@noahedge.com"
                className="mt-4 inline-block max-w-full break-words rounded-sm text-base underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-lg"
              >
                hello@noahedge.com
              </a>
            </div>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Complain about me
              </h3>
              <a
                href="mailto:grievances@noahedge.com"
                className="mt-4 inline-block max-w-full break-words rounded-sm text-base underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-lg"
              >
                grievances@noahedge.com
              </a>
            </div>
          </div>
        </section>

        <footer className="w-full border-t border-border/60 bg-background/80">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-center px-5 py-8">
            <ThemeSwitcher />
          </div>
        </footer>
      </div>
    </main>
  )
}
