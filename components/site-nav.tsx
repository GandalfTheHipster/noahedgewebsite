import Link from "next/link";
import { SiteNavLinks } from "./site-nav-links";

export const siteContainer = "mx-auto w-full max-w-6xl px-5 sm:px-8"

export function SiteNav({ compactContent = false }: { compactContent?: boolean }) {
  return (
    <header data-sports-layout={compactContent || undefined} className="site-navigation sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className={`${siteContainer} flex min-h-16 items-center gap-4 py-2 md:py-0`}>
        <Link
          href="/"
          aria-label="NOAHEDGE home"
          className="hidden h-9 shrink-0 items-center border-r border-border/60 pr-4 text-sm font-semibold tracking-wide text-foreground transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:inline-flex"
        >
          NOAHEDGE
        </Link>
        <SiteNavLinks />
      </div>
    </header>
  );
}
