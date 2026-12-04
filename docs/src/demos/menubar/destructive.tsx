import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from "selenium-ui"

export default function MenubarDestructive() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Account</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Profile</MenubarItem>
          <MenubarItem>Settings</MenubarItem>
          <MenubarSeparator />
          <MenubarItem destructive>Delete account</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
