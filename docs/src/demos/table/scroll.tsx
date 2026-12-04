import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "selenium-ui"

export default function TableScroll() {
  const columns = ["Name", "Email", "Role", "Team", "Location", "Joined", "Status"]

  return (
    <Table
      className="min-w-[720px]"
      containerClassName="max-w-md"
      containerProps={{ tabIndex: 0, "aria-label": "Team members" }}
    >
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={column}>{column}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          {["Ada", "ada@example.com", "Engineer", "Core", "London", "2021", "Active"].map((cell) => (
            <TableCell key={cell}>{cell}</TableCell>
          ))}
        </TableRow>
      </TableBody>
    </Table>
  )
}
