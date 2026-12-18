import { CupAnimation, TrophyAnimation } from "./sports-animations";
import Link from "next/link";
import styles from "./site-nav.module.css";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/olympics", label: "Olympics" },
  { href: "/beerpong", label: "Beer Pong" },
] as const;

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
        <nav className="flex w-full items-center gap-1 text-sm font-medium md:w-auto md:gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-1 items-center justify-center whitespace-nowrap rounded-md px-2 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:flex-none md:px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${item.label === "Beer Pong" ? styles.beerPong : item.label === "Olympics" ? styles.olympics : ""}`}
            >
              {item.label}
              {item.label === "Beer Pong" && <CupAnimation />}
              {item.label === "Olympics" && <TrophyAnimation />}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
