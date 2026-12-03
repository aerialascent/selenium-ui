import { MobileNav } from "./mobile-nav"
import { ModeToggle } from "./mode-toggle"
import { ThemeMenu } from "./theme-menu"
import { useTheme } from "../use-theme"

export function TopBar({ activeId }: { activeId: string }) {
  const theme = useTheme()

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b-[1.5px] border-elevated-10 bg-background/80 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-4">
        <MobileNav activeId={activeId} />
        <h1 className="sl-subheading hidden sm:block">selenium-ui</h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden sm:block">
          <ModeToggle theme={theme} />
        </div>
        <ThemeMenu theme={theme} />
      </div>
    </header>
  )
}
