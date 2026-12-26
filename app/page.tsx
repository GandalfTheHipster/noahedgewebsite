import { getImageProps } from "next/image"

import { BapePageTitle } from "@/components/bape/BapePageChrome"
import { SocialLinks } from "@/components/landing/SocialLinks"
import { SiteNav, siteContainer } from "@/components/site-nav"
import { ThemeSwitcher } from "@/components/theme-switcher"

const portrait = { alt: "Noah Edge", width: 900, height: 1200 }
const { props: mobilePortrait } = getImageProps({
  ...portrait,
  src: "https://lh3.googleusercontent.com/d/1x23qIj86Ehu865whJM4O-KnyWgU1h73d",
  sizes: "128px",
  loading: "eager",
  fetchPriority: "high",
})
const { props: desktopPortrait } = getImageProps({
  ...portrait,
  src: "https://lh3.googleusercontent.com/d/1FTUekZzvg-0TOX_bx-d2M4K2VI021SDk",
  sizes: "192px",
})

const contactLinks = [
  { label: "Say hello", email: "hello@noahedge.com" },
  { label: "Complain about me", email: "grievances@noahedge.com" },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <div className={siteContainer}>
        <div className="mx-auto w-full max-w-3xl">
          <main>
            <section
              className="grid items-center gap-5 py-8 sm:grid-cols-[minmax(0,1fr)_12rem] sm:gap-8 sm:py-12"
            >
              <div>
                <BapePageTitle>Noah Edge</BapePageTitle>
                <p className="mt-4 max-w-prose text-base leading-relaxed text-muted-foreground">
                  Software engineering student at Curtin, based in Perth. Into history, politics and video games.
                </p>
              </div>

              <picture className="-order-1 block w-32 overflow-hidden rounded-xl border border-border/60 bg-muted sm:order-none sm:w-full">
                <source media="(min-width: 640px)" srcSet={desktopPortrait.srcSet} sizes={desktopPortrait.sizes} />
                <img
                  {...mobilePortrait}
                  alt={portrait.alt}
                  className="block aspect-square w-full object-cover sm:aspect-[4/5] sm:object-[center_30%]"
                />
              </picture>
            </section>

            <section id="contact" aria-label="Contact" className="border-t border-border/60 py-6 sm:py-7">
              <dl className="grid gap-4 sm:gap-3">
                {contactLinks.map(({ label, email }) => (
                  <div key={email} className="grid gap-1 text-sm sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4 sm:text-base">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="min-w-0">
                      <a
                        href={`mailto:${email}`}
                        className="rounded-sm break-words underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {email}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </main>

          <footer className="flex items-center justify-between gap-2 border-t border-border/60 py-2">
            <div className="-ml-3 md:ml-0">
              <SocialLinks />
            </div>
            <ThemeSwitcher />
          </footer>
        </div>
      </div>
    </div>
  )
}
