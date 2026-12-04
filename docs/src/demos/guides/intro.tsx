import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Input, Switch } from "selenium-ui"

export default function Intro() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Choose how we reach you.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Input aria-label="Email" placeholder="you@example.com" />
        <Switch defaultChecked>Product updates</Switch>
      </CardContent>
      <CardFooter>
        <Button primary>Save</Button>
      </CardFooter>
    </Card>
  )
}
