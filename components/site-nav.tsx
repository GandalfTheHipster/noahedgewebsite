import Link from "next/link";
import { SiteNavLinks } from "./site-nav-links";

export const siteContainer = "mx-auto w-full max-w-6xl px-5 sm:px-8"

export function SiteNav({ compactContent = false }: { compactContent?: boolean }) {
  return (
    <header data-sports-layout={compactContent || undefined} className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className={`${siteContainer} flex min-h-16 flex-col gap-3 py-3 md:h-16 md:flex-row md:items-center md:gap-3 md:py-0`}>
        <Link
          href="/"
          className="hidden shrink-0 md:inline-flex md:h-8 md:items-center md:border-r md:border-border/60 md:pr-5 text-sm font-medium tracking-wide transition-opacity hover:opacity-70"
        >
          NOAHEDGE
        </Link>
        <SiteNavLinks />
      </div>
    </header>
  );
}
