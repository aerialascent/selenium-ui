import { Badge, Card, CardContent, CardHeader, CardTitle } from "selenium-ui"

export default function CardHeaderBadge() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>Simple card</CardTitle>
          <Badge color="success">live</Badge>
        </div>
      </CardHeader>
      <CardContent>Header and content only, with a badge next to the title.</CardContent>
    </Card>
  )
}
