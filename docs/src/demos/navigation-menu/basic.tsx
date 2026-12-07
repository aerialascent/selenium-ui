import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "selenium-ui"

const components = [
  { title: "Button", description: "Triggers an action or event." },
  { title: "Dialog", description: "A modal window over the page." },
  { title: "Tooltip", description: "A hint shown on hover or focus." },
]

export default function NavigationMenuBasic() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="m-0 flex w-[300px] list-none flex-col p-0">
              {components.map((item) => (
                <li key={item.title}>
                  <NavigationMenuLink href="#">
                    <span className="font-medium">{item.title}</span>
                    <span className="text-[14px] text-tertiary">{item.description}</span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="m-0 flex w-[240px] list-none flex-col p-0">
              <li>
                <NavigationMenuLink href="#">
                  <span className="font-medium">Installation</span>
                  <span className="text-[14px] text-tertiary">Add the package and styles.</span>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#">
                  <span className="font-medium">Theming</span>
                  <span className="text-[14px] text-tertiary">Change colors and radius.</span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink bar href="#">
            GitHub
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
