import * as React from "react"
import { IconSearch } from "./icons"
import { Input, type InputProps } from "./input"

export type SearchBarProps = Omit<InputProps, "type" | "leading" | "trailing" | "width"> & {
  width?: string
  containerRef?: React.Ref<HTMLDivElement>
}

export const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(function SearchBar(
  { width, containerRef, small = false, className, ...rest },
  ref
) {
  return (
    <div
      ref={containerRef}
      role="search"
      className="w-full [&_input[type=search]::-webkit-search-cancel-button]:appearance-none [&_input[type=search]::-webkit-search-decoration]:appearance-none"
      style={{ width }}
    >
      <Input
        ref={ref}
        small={small}
        width="100%"
        type="search"
        className={className}
        leading={<IconSearch />}
        {...rest}
      />
    </div>
  )
})
