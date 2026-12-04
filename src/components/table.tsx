import * as React from "react"
import { cn } from "../lib/cx"

export type TableProps = React.ComponentPropsWithoutRef<"table"> & {
  containerClassName?: string
  /** Props for the scroll wrapper. Pass `tabIndex={0}` and an `aria-label` so a wide table can be scrolled with the keyboard. */
  containerProps?: Omit<React.ComponentPropsWithoutRef<"div">, "className">
}
export type TableHeaderProps = React.ComponentPropsWithoutRef<"thead">
export type TableBodyProps = React.ComponentPropsWithoutRef<"tbody">
export type TableFooterProps = React.ComponentPropsWithoutRef<"tfoot">
export type TableRowProps = React.ComponentPropsWithoutRef<"tr">
export type TableHeadProps = React.ComponentPropsWithoutRef<"th">
export type TableCellProps = React.ComponentPropsWithoutRef<"td">
export type TableCaptionProps = React.ComponentPropsWithoutRef<"caption">

export const Table = React.forwardRef<HTMLTableElement, TableProps>(function Table(
  { className, containerClassName, containerProps, ...rest },
  ref
) {
  return (
    <div className={cn("relative w-full overflow-x-auto", containerClassName)} {...containerProps}>
      <table
        ref={ref}
        className={cn("sl-table w-full caption-bottom border-collapse text-[16px] leading-[122%] text-primary", className)}
        {...rest}
      />
    </div>
  )
})

export const TableHeader = React.forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  function TableHeader({ className, ...rest }, ref) {
    return <thead ref={ref} className={cn("border-b-[1.5px] border-elevated-10", className)} {...rest} />
  }
)

export const TableBody = React.forwardRef<HTMLTableSectionElement, TableBodyProps>(function TableBody(
  { className, ...rest },
  ref
) {
  return <tbody ref={ref} className={cn("[&>tr:last-child]:border-b-0", className)} {...rest} />
})

export const TableFooter = React.forwardRef<HTMLTableSectionElement, TableFooterProps>(
  function TableFooter({ className, ...rest }, ref) {
    return (
      <tfoot
        ref={ref}
        className={cn("border-t-[1.5px] border-elevated-10 font-medium [&>tr]:border-b-0", className)}
        {...rest}
      />
    )
  }
)

export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(function TableRow(
  { className, ...rest },
  ref
) {
  return (
    <tr
      ref={ref}
      className={cn(
        "border-b-[1.5px] border-elevated-10 transition-colors duration-200 hover:bg-elevated-5 data-[selected]:bg-elevated-10",
        className
      )}
      {...rest}
    />
  )
})

export const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(function TableHead(
  { className, ...rest },
  ref
) {
  return (
    <th
      ref={ref}
      className={cn("h-11 px-4 text-left align-middle text-[14px] font-medium whitespace-nowrap text-tertiary", className)}
      {...rest}
    />
  )
})

export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(function TableCell(
  { className, ...rest },
  ref
) {
  return <td ref={ref} className={cn("px-4 py-3 align-middle", className)} {...rest} />
})

export const TableCaption = React.forwardRef<HTMLTableCaptionElement, TableCaptionProps>(
  function TableCaption({ className, ...rest }, ref) {
    return <caption ref={ref} className={cn("mt-3 text-[14px] text-tertiary", className)} {...rest} />
  }
)
