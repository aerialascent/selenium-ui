import * as React from "react"
import { cn } from "../lib/cx"
import { buttonStyles } from "../lib/styles/button"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { IconArrowLeft, IconArrowRight, IconEllipsis } from "./icons"

export type PaginationProps = React.ComponentPropsWithoutRef<"nav">
export type PaginationContentProps = React.ComponentPropsWithoutRef<"ul">
export type PaginationItemProps = React.ComponentPropsWithoutRef<"li">
export type PaginationLinkProps = React.ComponentPropsWithoutRef<"a"> &
  RingProps & {
    isActive?: boolean
    disabled?: boolean
    /** `icon` renders a 38px circle (page numbers); `default` fits the content (previous / next). */
    size?: "default" | "icon"
  }
export type PaginationEllipsisProps = React.ComponentPropsWithoutRef<"span">

export const Pagination = React.forwardRef<HTMLElement, PaginationProps>(function Pagination(
  { className, ...rest },
  ref
) {
  return (
    <nav
      ref={ref}
      aria-label="Pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...rest}
    />
  )
})

export const PaginationContent = React.forwardRef<HTMLUListElement, PaginationContentProps>(
  function PaginationContent({ className, ...rest }, ref) {
    return <ul ref={ref} className={cn("m-0 flex list-none flex-wrap items-center gap-1 p-0", className)} {...rest} />
  }
)

export const PaginationItem = React.forwardRef<HTMLLIElement, PaginationItemProps>(
  function PaginationItem(props, ref) {
    return <li ref={ref} {...props} />
  }
)

export const PaginationLink = React.forwardRef<HTMLAnchorElement, PaginationLinkProps>(
  function PaginationLink(
    { isActive = false, disabled = false, size = "icon", ringColor, className, href, onClick, ...rest },
    ref
  ) {
    return (
      <a
        ref={ref}
        href={disabled ? undefined : href}
        aria-current={isActive ? "page" : undefined}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={disabled ? (event) => event.preventDefault() : onClick}
        className={cn("sl-button", buttonStyles, "w-fit", ringColorClass(ringColor), className)}
        data-circle={size === "icon" || undefined}
        data-selected={isActive || undefined}
        data-transparent={isActive ? undefined : ""}
        data-disabled={disabled || undefined}
        {...rest}
      />
    )
  }
)

export const PaginationPrevious = React.forwardRef<HTMLAnchorElement, PaginationLinkProps>(
  function PaginationPrevious({ children, ...rest }, ref) {
    return (
      <PaginationLink ref={ref} size="default" aria-label="Go to previous page" {...rest}>
        <IconArrowLeft />
        {children ?? "Previous"}
      </PaginationLink>
    )
  }
)

export const PaginationNext = React.forwardRef<HTMLAnchorElement, PaginationLinkProps>(
  function PaginationNext({ children, ...rest }, ref) {
    return (
      <PaginationLink ref={ref} size="default" aria-label="Go to next page" {...rest}>
        {children ?? "Next"}
        <IconArrowRight />
      </PaginationLink>
    )
  }
)

export const PaginationEllipsis = React.forwardRef<HTMLSpanElement, PaginationEllipsisProps>(
  function PaginationEllipsis({ className, ...rest }, ref) {
    return (
      <span
        ref={ref}
        className={cn("inline-flex size-[38px] items-center justify-center text-tertiary [&_svg]:size-[18px]", className)}
        {...rest}
      >
        <IconEllipsis />
        <span className="sr-only">More pages</span>
      </span>
    )
  }
)

export type PaginationRangeItem = number | "start-ellipsis" | "end-ellipsis"

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index)

/**
 * Page numbers to render for `page` (1-based) out of `total`, with the first and last page always
 * present and ellipses collapsing the rest. The output length is constant while the window moves.
 */
export function getPaginationRange(page: number, total: number, siblings = 1): PaginationRangeItem[] {
  if (total <= siblings * 2 + 5) return range(1, total)

  const edgeCount = siblings * 2 + 3
  const left = Math.max(page - siblings, 1)
  const right = Math.min(page + siblings, total)
  const showStartEllipsis = left > 3
  const showEndEllipsis = right < total - 2

  if (!showStartEllipsis) return [...range(1, edgeCount), "end-ellipsis", total]
  if (!showEndEllipsis) return [1, "start-ellipsis", ...range(total - edgeCount + 1, total)]
  return [1, "start-ellipsis", ...range(left, right), "end-ellipsis", total]
}
