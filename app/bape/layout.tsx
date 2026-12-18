import { SiteNav, siteContainer } from "@/components/site-nav"
import { ThemeSwitcher } from "@/components/theme-switcher"

export default function BapeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col items-center">
      <div className="flex-1 w-full flex flex-col items-center">
        <SiteNav compactContent />

        {/* CONTENT */}
        <div className={`${siteContainer} flex flex-1 flex-col items-center pb-10`}>
          {children}
        </div>

        {/* FOOTER */}
        <footer className="w-full flex items-center justify-center border-t border-border/60 mx-auto text-center text-xs gap-8 py-8">
          <ThemeSwitcher />
        </footer>

      </div>
    </div>
  )
}
