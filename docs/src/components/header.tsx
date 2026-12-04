import { Link, NavLink } from "react-router"
import { Badge, Button, SidebarTrigger, cn } from "selenium-ui"
import pkg from "../../../package.json"
import { SearchButton } from "./search"
import { ThemeMenu } from "./theme-menu"

const REPO = "https://github.com/aerialascent/selenium-ui"

function GithubMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

const navLink = ({ isActive }: { isActive: boolean }) =>
  cn("rounded-md px-3 py-1.5 text-[14px] font-medium transition-colors hover:text-primary", isActive ? "text-primary" : "text-secondary")

/** `withSidebar`: rendered inside the docs layout, where the sidebar owns the logo and search on desktop. */
export function Header({ withSidebar = false }: { withSidebar?: boolean }) {
  return (
    <header className="sticky top-0 z-30 flex h-14 w-full items-center gap-2 border-b-[1.5px] border-elevated-10 bg-background/80 px-3 backdrop-blur-md sm:px-5">
      {withSidebar ? <SidebarTrigger className="md:hidden" /> : null}
      <Link
        to="/"
        className={cn("me-3 items-center gap-2 rounded-md font-semibold text-primary no-underline", withSidebar ? "flex md:hidden" : "flex")}
      >
        <span className="text-[17px] tracking-[-0.02em] text-primary">selenium-ui</span>
        <Badge className="hidden sm:inline-flex">v{pkg.version}</Badge>
      </Link>
      <nav aria-label="Primary" className="hidden items-center md:flex">
        <NavLink to="/docs" end className={navLink}>
          Docs
        </NavLink>
        <NavLink to="/docs/components/button" className={navLink}>
          Components
        </NavLink>
      </nav>
      <div className="ms-auto flex items-center gap-1">
        {withSidebar ? <SearchButton compact /> : <SearchButton />}
        <Button circle transparent aria-label="GitHub repository" render={<a href={REPO} target="_blank" rel="noreferrer" />} nativeButton={false}>
          <GithubMark />
        </Button>
        <ThemeMenu />
      </div>
    </header>
  )
}
