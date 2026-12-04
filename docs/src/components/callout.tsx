import type { ReactNode } from "react"
import { Alert, AlertTitle, type ThemeColor } from "selenium-ui"

type CalloutProps = { title?: string; color?: ThemeColor; children: ReactNode }

export function Callout({ title, color = "default", children }: CalloutProps) {
  return (
    <Alert color={color} className="my-5">
      {title ? <AlertTitle>{title}</AlertTitle> : null}
      <div className="text-[14px] leading-6 text-secondary [&_p]:my-0 [&_p]:text-[14px] [&_p]:leading-6 [&_code]:text-[12.5px]">{children}</div>
    </Alert>
  )
}
