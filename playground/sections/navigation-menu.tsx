import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "selenium-ui"
import { Example } from "../ui"

const components = [
  { title: "Button", description: "Triggers an action or event." },
  { title: "Dialog", description: "A modal window over the page." },
  { title: "Tooltip", description: "A hint shown on hover or focus." },
]

const guides = [
  { title: "Installation", description: "Add the package and styles." },
  { title: "Theming", description: "Change colors and radius." },
]

function Links({ items, width }: { items: { title: string; description: string }[]; width: string }) {
  return (
    <ul className={`m-0 flex list-none flex-col p-0 ${width}`}>
      {items.map((item) => (
        <li key={item.title}>
          <NavigationMenuLink href="#">
            <span className="font-medium">{item.title}</span>
            <span className="text-[14px] text-tertiary">{item.description}</span>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  )
}

export function NavigationMenuSection() {
  return (
    <Example label="With panels and a link" className="min-h-[320px] items-start">
      <NavigationMenu aria-label="Site">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Components</NavigationMenuTrigger>
            <NavigationMenuContent>
              <Links items={components} width="w-[300px]" />
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
            <NavigationMenuContent>
              <Links items={guides} width="w-[240px]" />
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink bar active href="#">
              GitHub
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </Example>
  )
}
