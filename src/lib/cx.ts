import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

const twMerge = extendTailwindMerge({
  extend: { theme: { radius: ["mid", "card"], shadow: ["tooltip"] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

type StateClassName<State> = string | ((state: State) => string | undefined) | undefined

export function cx<State>(
  base: ClassValue,
  className: StateClassName<State>
): string | ((state: State) => string) {
  if (typeof className === "function") {
    return (state) => cn(base, className(state))
  }
  return cn(base, className)
}
