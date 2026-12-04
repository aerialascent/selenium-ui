import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "selenium-ui"

const items = [
  { name: "Keyboard", qty: 1, price: 120 },
  { name: "Mouse", qty: 2, price: 45 },
  { name: "Monitor", qty: 1, price: 310 },
]

export default function TableFooterCaption() {
  const total = items.reduce((sum, item) => sum + item.qty * item.price, 0)

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Item</TableHead>
          <TableHead className="text-right">Qty</TableHead>
          <TableHead className="text-right">Subtotal</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.name}>
            <TableCell>{item.name}</TableCell>
            <TableCell className="text-right">{item.qty}</TableCell>
            <TableCell className="text-right">${item.qty * item.price}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell className="text-right">${total}</TableCell>
        </TableRow>
      </TableFooter>
      <TableCaption>Your latest order.</TableCaption>
    </Table>
  )
}
