import { IconDownload, IconLink, ToggleButton } from "selenium-ui"

export default function ToggleButtonIcons() {
  return (
    <>
      <ToggleButton>
        <IconDownload />
        Offline
      </ToggleButton>
      <ToggleButton circle aria-label="Link">
        <IconLink />
      </ToggleButton>
    </>
  )
}
