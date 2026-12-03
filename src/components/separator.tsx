import * as React from "react"
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cx } from "../lib/cx"

export type SeparatorProps = SeparatorPrimitive.Props

const separatorClasses =
  "shrink-0 bg-elevated-10 data-[orientation=horizontal]:h-[1.5px] data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-[1.5px] data-[orientation=vertical]:self-stretch"

export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(function Separator(
  { className, ...rest },
  ref
) {
  return <SeparatorPrimitive {...rest} ref={ref} className={cx(separatorClasses, className)} />
})
