import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn, cx } from "../lib/cx"
import { focusRing } from "../lib/styles/ring"
import { Button, type ButtonProps } from "./button"
import { IconChevronRight, IconSidebar } from "./icons"
import { SearchBar, type SearchBarProps } from "./search-bar"
import { Separator } from "./separator"
import { Sheet, SheetContent, SheetTitle } from "./sheet"

const MOBILE_QUERY = "(max-width: 767px)"
const SHORTCUT_KEY = "b"

type SidebarContextValue = {
  /** Whether the desktop sidebar is expanded. Only affects a `collapsible` sidebar. */
  open: boolean
  setOpen: (open: boolean) => void
  /** Expands or collapses on desktop, opens or closes the sheet on mobile. */
  toggle: () => void
  isMobile: boolean
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  /** Number of mounted collapsible sidebars; the shortcut only acts when this is above zero. */
  collapsibleCount: React.MutableRefObject<number>
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)

export function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) throw new Error("useSidebar must be used within a SidebarProvider")
  return context
}

function subscribeMobile(onChange: () => void) {
  const query = window.matchMedia(MOBILE_QUERY)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

const useIsMobile = () =>
  React.useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false
  )

export type SidebarProviderProps = React.ComponentPropsWithoutRef<"div"> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Toggle with Cmd/Ctrl+B. Turn off when several providers share a page. Defaults to `true`. */
  shortcut?: boolean
}

/** Owns the sidebar state. Give it a height (`h-svh` for a full page): the sidebar stretches to it. */
export const SidebarProvider = React.forwardRef<HTMLDivElement, SidebarProviderProps>(function SidebarProvider(
  { defaultOpen = true, open: openProp, onOpenChange, shortcut = true, className, children, ...rest },
  ref
) {
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = React.useState(false)
  const [openState, setOpenState] = React.useState(defaultOpen)
  const open = openProp ?? openState
  const collapsibleCount = React.useRef(0)

  // Don't reopen a stale Sheet when the viewport shrinks again.
  React.useEffect(() => {
    if (!isMobile) setOpenMobile(false)
  }, [isMobile])

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setOpenState(next)
      onOpenChange?.(next)
    },
    [openProp, onOpenChange]
  )

  const toggle = React.useCallback(
    () => (isMobile ? setOpenMobile((value) => !value) : setOpen(!open)),
    [isMobile, open, setOpen]
  )

  React.useEffect(() => {
    if (!shortcut) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== SHORTCUT_KEY || !(event.metaKey || event.ctrlKey)) return
      if (event.shiftKey || event.altKey) return
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return
      if (!isMobile && collapsibleCount.current === 0) return
      event.preventDefault()
      toggle()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [shortcut, isMobile, toggle])

  const value = React.useMemo(
    () => ({ open, setOpen, toggle, isMobile, openMobile, setOpenMobile, collapsibleCount }),
    [open, setOpen, toggle, isMobile, openMobile]
  )

  return (
    <SidebarContext.Provider value={value}>
      <div ref={ref} className={cn("flex h-full w-full", className)} {...rest}>
        {children}
      </div>
    </SidebarContext.Provider>
  )
})

export type SidebarProps = Omit<React.ComponentPropsWithoutRef<"aside">, "children"> & {
  children?: React.ReactNode
  side?: "left" | "right"
  /** Collapses to an icon rail when toggled. When false the sidebar stays expanded on desktop. */
  collapsible?: boolean
  /** Adds a drag handle on the inner edge. Also resizable with the arrow keys; double-click resets. */
  resizable?: boolean
  /** Starting width in px when `resizable`. Defaults to `256`. */
  defaultWidth?: number
  /** Narrowest width in px when `resizable`. Defaults to `192`. */
  minWidth?: number
  /** Widest width in px when `resizable`. Defaults to `480`. */
  maxWidth?: number
  /** Called with the new width in px while resizing. */
  onWidthChange?: (width: number) => void
}

const RESIZE_STEP = 16

/**
 * Sizes: override `--sidebar-width` and `--sidebar-width-icon` on the sidebar or an ancestor. When `resizable`,
 * the width comes from `defaultWidth` instead. On mobile the Sheet is portaled, so only `style` on the
 * sidebar reaches it. `className` lands on the sidebar's inner wrapper there.
 */
export const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(function Sidebar(
  {
    side = "left",
    collapsible = false,
    resizable = false,
    defaultWidth = 256,
    minWidth = 192,
    maxWidth = 480,
    onWidthChange,
    className,
    style,
    children,
    ...rest
  },
  ref
) {
  const { open, isMobile, openMobile, setOpenMobile, collapsibleCount } = useSidebar()
  const asideRef = React.useRef<HTMLElement | null>(null)
  const clamp = (value: number) => Math.min(maxWidth, Math.max(minWidth, value))
  const [storedWidth, setStoredWidth] = React.useState(() => clamp(defaultWidth))
  // Derived so changing min/max re-clamps without an effect.
  const width = clamp(storedWidth)
  const widthRef = React.useRef(width)
  widthRef.current = width
  const [resizing, setResizing] = React.useState(false)
  const stopDragRef = React.useRef<(() => void) | null>(null)
  // Always points at the latest closure so a long drag never sees stale props (bounds, side, callbacks).
  const moveToRef = React.useRef<(clientX: number) => void>(() => {})

  React.useEffect(() => {
    if (!collapsible) return
    collapsibleCount.current += 1
    return () => {
      collapsibleCount.current -= 1
    }
  }, [collapsible, collapsibleCount])

  React.useEffect(() => () => stopDragRef.current?.(), [])

  const setRefs = React.useCallback(
    (node: HTMLElement | null) => {
      asideRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
    },
    [ref]
  )

  const setWidth = (next: number) => {
    const value = clamp(next)
    if (value === widthRef.current) return
    widthRef.current = value
    setStoredWidth(value)
    onWidthChange?.(value)
  }

  if (isMobile) {
    const { "aria-label": ariaLabel, ...sheetProps } = rest
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent
          ref={ref as React.Ref<HTMLDivElement>}
          side={side}
          showClose={false}
          style={resizable ? ({ "--sidebar-width": `${width}px`, ...style } as React.CSSProperties) : style}
          className="w-[min(var(--sidebar-width,16rem),calc(100vw-3rem))] gap-0 p-0"
          {...(sheetProps as React.ComponentPropsWithoutRef<typeof SheetContent>)}
        >
          <SheetTitle className="sr-only">{ariaLabel ?? "Sidebar"}</SheetTitle>
          <div className={cn("group/sidebar flex h-full flex-col", className)}>{children}</div>
        </SheetContent>
      </Sheet>
    )
  }

  const collapsed = collapsible && !open

  const moveTo = (clientX: number) => {
    const rect = asideRef.current?.getBoundingClientRect()
    if (rect) setWidth(side === "left" ? clientX - rect.left : rect.right - clientX)
  }
  moveToRef.current = moveTo

  return (
    <aside
      ref={setRefs}
      data-side={side}
      data-state={collapsed ? "collapsed" : "expanded"}
      data-collapsed={collapsed || undefined}
      data-resizing={resizing || undefined}
      style={resizable ? ({ "--sidebar-width": `${width}px`, ...style } as React.CSSProperties) : style}
      className={cn(
        "group/sidebar relative flex h-full w-[var(--sidebar-width,16rem)] flex-none flex-col overflow-hidden border-elevated-10 bg-surface text-primary transition-[width] duration-200 ease-out data-[collapsed]:w-[var(--sidebar-width-icon,3.75rem)] data-[resizing]:transition-none",
        side === "left" ? "border-e-[1.5px]" : "order-last border-s-[1.5px]",
        className
      )}
      {...rest}
    >
      {children}
      {resizable && !collapsed ? (
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize sidebar"
          aria-valuemin={minWidth}
          aria-valuemax={maxWidth}
          aria-valuenow={width}
          tabIndex={0}
          data-resizing={resizing || undefined}
          className={cn(
            "group/handle absolute inset-y-0 z-10 w-[10px] cursor-col-resize touch-none outline-none",
            side === "left" ? "right-0" : "left-0"
          )}
          onPointerDown={(event) => {
            if (event.button !== 0) return
            event.preventDefault()
            event.currentTarget.focus()
            stopDragRef.current?.()
            setResizing(true)
            const onMove = (move: PointerEvent) => moveToRef.current(move.clientX)
            const stop = () => {
              window.removeEventListener("pointermove", onMove)
              window.removeEventListener("pointerup", stop)
              window.removeEventListener("pointercancel", stop)
              stopDragRef.current = null
              setResizing(false)
            }
            stopDragRef.current = stop
            window.addEventListener("pointermove", onMove)
            window.addEventListener("pointerup", stop)
            window.addEventListener("pointercancel", stop)
          }}
          onDoubleClick={() => setWidth(defaultWidth)}
          onKeyDown={(event) => {
            const grow = side === "left" ? "ArrowRight" : "ArrowLeft"
            const shrink = side === "left" ? "ArrowLeft" : "ArrowRight"
            if (event.key === grow) setWidth(width + RESIZE_STEP)
            else if (event.key === shrink) setWidth(width - RESIZE_STEP)
            else if (event.key === "Home") setWidth(minWidth)
            else if (event.key === "End") setWidth(maxWidth)
            else return
            event.preventDefault()
          }}
        >
          <span
            className={cn(
              "absolute inset-y-0 w-[2px] bg-accent opacity-0 transition-opacity duration-150 group-hover/handle:opacity-60 group-focus-visible/handle:opacity-60 group-data-[resizing]/handle:opacity-100",
              side === "left" ? "right-0" : "left-0"
            )}
          />
        </div>
      ) : null}
    </aside>
  )
})

export type SidebarTriggerProps = Omit<ButtonProps, "circle" | "primary" | "transparent">

export const SidebarTrigger = React.forwardRef<HTMLElement, SidebarTriggerProps>(function SidebarTrigger(
  { onClick, children, ...rest },
  ref
) {
  const { toggle } = useSidebar()
  return (
    <Button
      ref={ref}
      circle
      transparent
      aria-label="Toggle sidebar"
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) toggle()
      }}
      {...rest}
    >
      {children ?? <IconSidebar />}
    </Button>
  )
})

/** The page content next to the sidebar. */
export const SidebarInset = React.forwardRef<HTMLElement, React.ComponentPropsWithoutRef<"main">>(
  function SidebarInset({ className, ...rest }, ref) {
    return <main ref={ref} className={cn("flex min-w-0 flex-1 flex-col", className)} {...rest} />
  }
)

type DivProps = React.ComponentPropsWithoutRef<"div">

export const SidebarHeader = React.forwardRef<HTMLDivElement, DivProps>(function SidebarHeader(
  { className, ...rest },
  ref
) {
  return <div ref={ref} className={cn("flex flex-none flex-col gap-2 p-2", className)} {...rest} />
})

export const SidebarFooter = React.forwardRef<HTMLDivElement, DivProps>(function SidebarFooter(
  { className, ...rest },
  ref
) {
  return <div ref={ref} className={cn("flex flex-none flex-col gap-2 p-2", className)} {...rest} />
})

export const SidebarContent = React.forwardRef<HTMLDivElement, DivProps>(function SidebarContent(
  { className, ...rest },
  ref
) {
  return <div ref={ref} className={cn("flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain p-2", className)} {...rest} />
})

/** A search field that disappears when the sidebar is collapsed to its icon rail. */
export const SidebarSearch = React.forwardRef<HTMLInputElement, SearchBarProps>(function SidebarSearch(
  { containerRef, ...rest },
  ref
) {
  return (
    <div className="group-data-[collapsed]/sidebar:hidden">
      <SearchBar ref={ref} containerRef={containerRef} small {...rest} />
    </div>
  )
})

export const SidebarSeparator = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<typeof Separator>>(
  function SidebarSeparator({ className, ...rest }, ref) {
    return <Separator ref={ref} className={cx("my-1", className as string | undefined)} {...rest} />
  }
)

export const SidebarGroup = React.forwardRef<HTMLDivElement, DivProps>(function SidebarGroup(
  { className, ...rest },
  ref
) {
  return <div ref={ref} className={cn("flex flex-col gap-1 py-1", className)} {...rest} />
})

export const SidebarGroupLabel = React.forwardRef<HTMLDivElement, DivProps>(function SidebarGroupLabel(
  { className, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "px-3 pb-1 text-[13px] leading-none tracking-wide text-tertiary uppercase group-data-[collapsed]/sidebar:hidden",
        className
      )}
      {...rest}
    />
  )
})

export const SidebarMenu = React.forwardRef<HTMLUListElement, React.ComponentPropsWithoutRef<"ul">>(
  function SidebarMenu({ className, ...rest }, ref) {
    return <ul ref={ref} className={cn("m-0 flex list-none flex-col gap-1 p-0", className)} {...rest} />
  }
)

export const SidebarMenuItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<"li">>(
  function SidebarMenuItem({ className, ...rest }, ref) {
    return <li ref={ref} className={cn("relative", className)} {...rest} />
  }
)

export type SidebarMenuButtonProps = ButtonPrimitive.Props & { isActive?: boolean }

const menuButton = [
  "group/menu flex min-h-[40px] w-full min-w-0 cursor-pointer select-none items-center gap-[10px] rounded-[12px] px-3 text-left text-[15px] leading-[122%] text-secondary no-underline transition-colors duration-200",
  "hover:bg-elevated-7 data-[active]:bg-elevated-10 data-[active]:text-primary data-[popup-open]:bg-elevated-7 data-[panel-open]:text-primary",
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
  "[&_svg]:size-[18px] [&_svg]:flex-none [&_svg]:[stroke-width:1.8px]",
  "group-data-[collapsed]/sidebar:justify-center group-data-[collapsed]/sidebar:px-0",
  focusRing,
].join(" ")

/**
 * A row in the menu. Put an icon first and the label as plain text (or `SidebarMenuLabel`): the label,
 * badges and chevrons hide when the sidebar is collapsed to its icon rail. For links, pass
 * `render={<a href="…" />}` with `nativeButton={false}`.
 */
export const SidebarMenuButton = React.forwardRef<HTMLElement, SidebarMenuButtonProps>(
  function SidebarMenuButton({ isActive, className, children, ...rest }, ref) {
    return (
      <ButtonPrimitive
        ref={ref}
        data-active={isActive || undefined}
        className={cx(menuButton, className)}
        {...rest}
      >
        {React.Children.map(children as React.ReactNode, (child) =>
          typeof child === "string" ? <SidebarMenuLabel>{child}</SidebarMenuLabel> : child
        )}
      </ButtonPrimitive>
    )
  }
)

export const SidebarMenuLabel = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<"span">>(
  function SidebarMenuLabel({ className, ...rest }, ref) {
    return (
      <span
        ref={ref}
        className={cn("min-w-0 flex-1 truncate group-data-[collapsed]/sidebar:sr-only", className)}
        {...rest}
      />
    )
  }
)

export const SidebarMenuBadge = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<"span">>(
  function SidebarMenuBadge({ className, ...rest }, ref) {
    return (
      <span
        ref={ref}
        className={cn(
          "ms-auto rounded-full bg-elevated-10 px-2 py-[2px] text-[12px] leading-none text-secondary group-data-[collapsed]/sidebar:hidden",
          className
        )}
        {...rest}
      />
    )
  }
)

/** Chevron for a submenu trigger: turns when a `Collapsible` trigger is open. */
export function SidebarMenuChevron({ className }: { className?: string }) {
  return (
    <IconChevronRight
      className={cn(
        "ms-auto transition-transform duration-200 group-data-[panel-open]/menu:rotate-90 group-data-[collapsed]/sidebar:hidden",
        className
      )}
    />
  )
}

export const SidebarMenuSub = React.forwardRef<HTMLUListElement, React.ComponentPropsWithoutRef<"ul">>(
  function SidebarMenuSub({ className, ...rest }, ref) {
    return (
      <ul
        ref={ref}
        className={cn(
          "my-1 ms-[21px] flex list-none flex-col gap-[2px] border-s-[1.5px] border-elevated-10 p-0 ps-2 group-data-[collapsed]/sidebar:hidden",
          className
        )}
        {...rest}
      />
    )
  }
)

export const SidebarMenuSubItem = SidebarMenuItem

export const SidebarMenuSubButton = React.forwardRef<HTMLElement, SidebarMenuButtonProps>(
  function SidebarMenuSubButton({ className, ...rest }, ref) {
    return <SidebarMenuButton ref={ref} className={cx("min-h-[34px] text-[14px]", className)} {...rest} />
  }
)
