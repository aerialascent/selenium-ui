import { Button, Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "selenium-ui"
import { themeTokens, type Theme } from "../use-theme"
import { ModeToggle } from "./mode-toggle"

export function ThemeMenu({ theme }: { theme: Theme }) {
  return (
    <Popover>
      <PopoverTrigger render={<Button />}>Theme</PopoverTrigger>
      <PopoverContent align="end" className="w-72 gap-4">
        <PopoverTitle>Theme</PopoverTitle>
        <div className="sm:hidden">
          <ModeToggle theme={theme} />
        </div>
        <div className="flex flex-col gap-2">
          {themeTokens.map((token) => (
            <label key={token.key} className="flex items-center justify-between gap-3 text-[16px] text-secondary capitalize">
              {token.key}
              <input
                type="color"
                aria-label={`${token.key} color`}
                value={theme.colorOf(token)}
                onChange={(event) => theme.setColor(token.key, event.target.value)}
                className="h-[38px] w-[54px] cursor-pointer rounded-full border-0 bg-elevated-7 p-1"
              />
            </label>
          ))}
        </div>
        <div className="flex justify-end">
          <Button onClick={theme.reset} disabled={!theme.hasOverrides}>
            Reset
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
