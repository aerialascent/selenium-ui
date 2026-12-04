import { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "selenium-ui"
import { Example } from "../ui"

export function CardSection() {
  return (
    <Example column>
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
      <Card className="w-full max-w-sm">
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <CardTitle>Simple card</CardTitle>
            <Badge color="success">live</Badge>
          </div>
        </CardHeader>
        <CardContent>Header and content only.</CardContent>
      </Card>
    </Example>
  )
}
