import { Link } from "react-router"
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Switch, Progress, Input, Slider } from "selenium-ui"
import { CodeBlock } from "../components/code-block"
import { Header } from "../components/header"
import pkg from "../../../package.json"

const features = [
  ["Built on Base UI", "Accessible, unstyled primitives underneath. Keyboard and screen reader behavior comes for free."],
  ["Tailwind v4 native", "Styled with utilities and CSS variables. Drop it into any Tailwind project, no config plugin."],
  ["Themeable", "Three colors and a font drive the whole palette, in light and dark."],
  ["Focus you can see", "A configurable focus ring on every control, with a forced-colors fallback."],
] as const

export function Home() {
  return (
    <div className="min-h-svh">
      <Header />
      <main className="mx-auto flex max-w-5xl flex-col items-center gap-16 px-6 pt-20 pb-28 text-center">
        <section className="flex flex-col items-center gap-6">
          <Badge variant="outline">v{pkg.version}</Badge>
          <h1 className="sl-display max-w-3xl text-[clamp(2.5rem,6vw,4.25rem)] tracking-[-0.04em]">
            Components that feel soft, glassy and fast.
          </h1>
          <p className="max-w-xl text-[18px] leading-7 text-secondary">
            A React component library on Base UI and Tailwind CSS. Accessible by
            default, themeable with three colors.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button primary render={<Link to="/docs" />} nativeButton={false} className="h-11 rounded-full px-6">
              Get started
            </Button>
            <Button render={<Link to="/docs/components/button" />} nativeButton={false} className="h-11 rounded-full px-6">
              Browse components
            </Button>
          </div>
          <div className="w-full max-w-md text-start">
            <CodeBlock code="npm install selenium-ui" lang="bash" className="my-0" />
          </div>
        </section>

        <section aria-label="Live examples" className="grid w-full gap-4 text-start md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Account</CardTitle>
              <CardDescription>Update how you sign in.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Input aria-label="Email" placeholder="you@example.com" />
              <Switch defaultChecked>Two-factor auth</Switch>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Storage</CardTitle>
              <CardDescription>7.4 GB of 10 GB used.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Progress value={74} aria-label="Storage used" />
              <Slider defaultValue={40} aria-label="Quota" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Status</CardTitle>
              <CardDescription>Badges, in every color.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Badge>default</Badge>
              <Badge color="primary">primary</Badge>
              <Badge color="success">success</Badge>
              <Badge color="warning">warning</Badge>
              <Badge color="danger">danger</Badge>
              <Badge color="secondary" variant="solid">solid</Badge>
            </CardContent>
          </Card>
        </section>

        <section className="grid w-full gap-8 text-start sm:grid-cols-2">
          {features.map(([title, body]) => (
            <div key={title} className="flex flex-col gap-2">
              <h2 className="text-[18px] font-semibold tracking-[-0.01em]">{title}</h2>
              <p className="text-[15px] leading-6 text-secondary">{body}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
