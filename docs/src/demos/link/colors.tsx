import { Link, type ThemeColor } from "selenium-ui"

const colors: ThemeColor[] = ["default", "primary", "secondary", "success", "warning", "danger"]

export default function LinkColors() {
  return (
    <>
      {colors.map((color) => (
        <Link key={color} button color={color} href="#link">
          {color}
        </Link>
      ))}
    </>
  )
}
