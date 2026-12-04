import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "selenium-ui"

export default function CardBasic() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Project Atlas</CardTitle>
        <CardDescription>Last deployed 3 hours ago</CardDescription>
      </CardHeader>
      <CardContent>Everything is running smoothly. No incidents in the past 30 days.</CardContent>
      <CardFooter>
        <Button primary>Open</Button>
        <Button>Settings</Button>
      </CardFooter>
    </Card>
  )
}
