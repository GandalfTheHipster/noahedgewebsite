import { SiteNavLinks } from "./site-nav-links";

export const siteContainer = "mx-auto w-full max-w-6xl px-5 sm:px-8"

export function SiteNav({ compactContent = false }: { compactContent?: boolean }) {
  return (
    <header data-sports-layout={compactContent || undefined} className="site-navigation sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className={`${siteContainer} flex min-h-16 items-center justify-center py-2 md:py-0`}>
        <SiteNavLinks />
      </div>
    </header>
  );
}
