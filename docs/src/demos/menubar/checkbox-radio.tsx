import { useState } from "react"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarTrigger,
} from "selenium-ui"

export default function MenubarCheckboxRadio() {
  const [toolbar, setToolbar] = useState(true)
  const [statusBar, setStatusBar] = useState(false)
  const [zoom, setZoom] = useState("100")

  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={toolbar} onCheckedChange={setToolbar}>
            Always show toolbar
          </MenubarCheckboxItem>
          <MenubarCheckboxItem checked={statusBar} onCheckedChange={setStatusBar}>
            Always show status bar
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
            <MenubarLabel>Zoom</MenubarLabel>
            <MenubarRadioItem value="90">90%</MenubarRadioItem>
            <MenubarRadioItem value="100">100%</MenubarRadioItem>
            <MenubarRadioItem value="125">125%</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
