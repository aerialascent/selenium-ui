import { forwardRef, type HTMLAttributes } from "react"
import { cn } from "../lib/cx"

export type CardProps = HTMLAttributes<HTMLDivElement>
export type CardHeaderProps = HTMLAttributes<HTMLDivElement>
export type CardTitleProps = HTMLAttributes<HTMLHeadingElement>
export type CardDescriptionProps = HTMLAttributes<HTMLParagraphElement>
export type CardContentProps = HTMLAttributes<HTMLDivElement>
export type CardFooterProps = HTMLAttributes<HTMLDivElement>

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card({ className, ...rest }, ref) {
  return (
    <div
      ref={ref}
      className={cn("sl-card flex flex-col gap-4 rounded-card bg-elevated-5 p-5 text-primary", className)}
      {...rest}
    />
  )
})

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader(
  { className, ...rest },
  ref
) {
  return <div ref={ref} className={cn("flex flex-col gap-1", className)} {...rest} />
})

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(function CardTitle(
  { className, ...rest },
  ref
) {
  return <h3 ref={ref} className={cn("sl-subheading", className)} {...rest} />
})

export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  function CardDescription({ className, ...rest }, ref) {
    return <p ref={ref} className={cn("sl-body text-secondary", className)} {...rest} />
  }
)

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(function CardContent(
  { className, ...rest },
  ref
) {
  return <div ref={ref} className={cn("sl-body", className)} {...rest} />
})

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(function CardFooter(
  { className, ...rest },
  ref
) {
  return <div ref={ref} className={cn("flex flex-wrap items-center gap-2", className)} {...rest} />
})
