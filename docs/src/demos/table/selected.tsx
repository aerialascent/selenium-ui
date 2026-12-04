import { useState } from "react"
import { Checkbox, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "selenium-ui"

const people = ["Ada Lovelace", "Grace Hopper", "Alan Turing"]

export default function TableSelected() {
  const [selected, setSelected] = useState<string[]>(["Grace Hopper"])

  const toggle = (name: string, checked: boolean) =>
    setSelected((current) => (checked ? [...current, name] : current.filter((n) => n !== name)))

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">
            <span className="sr-only">Select</span>
          </TableHead>
          <TableHead>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {people.map((name) => (
          <TableRow key={name} data-selected={selected.includes(name) || undefined}>
            <TableCell>
              <Checkbox
                aria-label={`Select ${name}`}
                checked={selected.includes(name)}
                onCheckedChange={(checked) => toggle(name, checked)}
              />
            </TableCell>
            <TableCell>{name}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
