import * as React from "react"
import { cn } from "../lib/cx"
import { IconChevronRight, IconEllipsis } from "./icons"

export type BreadcrumbProps = React.ComponentPropsWithoutRef<"nav">
export type BreadcrumbListProps = React.ComponentPropsWithoutRef<"ol">
export type BreadcrumbItemProps = React.ComponentPropsWithoutRef<"li">
export type BreadcrumbLinkProps = React.ComponentPropsWithoutRef<"a">
export type BreadcrumbPageProps = React.ComponentPropsWithoutRef<"span">
export type BreadcrumbSeparatorProps = React.ComponentPropsWithoutRef<"li">
export type BreadcrumbEllipsisProps = React.ComponentPropsWithoutRef<"span">

export const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(function Breadcrumb(props, ref) {
  return <nav ref={ref} aria-label="Breadcrumb" {...props} />
})

export const BreadcrumbList = React.forwardRef<HTMLOListElement, BreadcrumbListProps>(
  function BreadcrumbList({ className, ...rest }, ref) {
    return (
      <ol
        ref={ref}
        className={cn("m-0 flex list-none flex-wrap items-center gap-2 p-0 text-[16px] leading-[122%]", className)}
        {...rest}
      />
    )
  }
)

export const BreadcrumbItem = React.forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  function BreadcrumbItem({ className, ...rest }, ref) {
    return <li ref={ref} className={cn("inline-flex items-center gap-2", className)} {...rest} />
  }
)

export const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  function BreadcrumbLink({ className, ...rest }, ref) {
    return (
      <a
        ref={ref}
        className={cn(
          "rounded-[6px] text-secondary no-underline transition-colors duration-200 hover:text-primary",
          className
        )}
        {...rest}
      />
    )
  }
)

export const BreadcrumbPage = React.forwardRef<HTMLSpanElement, BreadcrumbPageProps>(
  function BreadcrumbPage({ className, ...rest }, ref) {
    return (
      <span
        ref={ref}
        aria-current="page"
        className={cn("font-medium text-primary", className)}
        {...rest}
      />
    )
  }
)

export const BreadcrumbSeparator = React.forwardRef<HTMLLIElement, BreadcrumbSeparatorProps>(
  function BreadcrumbSeparator({ className, children, ...rest }, ref) {
    return (
      <li
        ref={ref}
        className={cn("inline-flex text-tertiary [&_svg]:size-[16px] [&_svg]:[stroke-width:1.8px]", className)}
        {...rest}
      >
        {children ?? <IconChevronRight />}
      </li>
    )
  }
)

export const BreadcrumbEllipsis = React.forwardRef<HTMLSpanElement, BreadcrumbEllipsisProps>(
  function BreadcrumbEllipsis({ className, ...rest }, ref) {
    return (
      <span
        ref={ref}
        role="presentation"
        aria-hidden="true"
        className={cn("inline-flex text-tertiary [&_svg]:size-[18px]", className)}
        {...rest}
      >
        <IconEllipsis />
        <span className="sr-only">More</span>
      </span>
    )
  }
)
