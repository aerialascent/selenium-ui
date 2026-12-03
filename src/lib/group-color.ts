import { createContext } from "react"
import type { ThemeColor } from "./colors"

export const GroupColorContext = createContext<ThemeColor | undefined>(undefined)
