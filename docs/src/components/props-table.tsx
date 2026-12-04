import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "selenium-ui"

export type PropRow = {
  name: string
  type: string
  default?: string
  description?: string
  required?: boolean
}

type PropsTableProps = {
  /** Heading for the part this table documents, e.g. `Switch`. */
  title?: string
  rows: readonly PropRow[]
  /** The Base UI part whose props are also accepted. */
  from?: { label: string; href: string }
}

const mono = "rounded-md bg-elevated-10 px-[0.4em] py-[0.15em] font-mono text-[12.5px] whitespace-pre-wrap text-primary"

export function PropsTable({ title, rows, from }: PropsTableProps) {
  return (
    <div className="my-6">
      {title ? <h4 className="mb-2 font-mono text-[15px] text-primary">{title}</h4> : null}
      <div className="overflow-hidden rounded-card border-[1.5px] border-elevated-10">
        <Table className="min-w-[640px]">
          <TableHeader>
            <TableRow>
              <TableHead>Prop</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Default</TableHead>
              <TableHead>Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.name}>
                <TableCell className="align-top">
                  <code className={mono}>
                    {row.name}
                    {row.required ? <span className="text-danger">*</span> : null}
                  </code>
                </TableCell>
                <TableCell className="align-top">
                  <code className={mono}>{row.type}</code>
                </TableCell>
                <TableCell className="align-top">
                  {row.default ? <code className={mono}>{row.default}</code> : <span className="text-tertiary">–</span>}
                </TableCell>
                <TableCell className="align-top text-[14px] leading-6 text-secondary">{row.description}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {from ? (
        <p className="mt-2 text-[14px] text-tertiary">
          Also accepts every prop of Base UI’s{" "}
          <a href={from.href} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-primary">
            {from.label}
          </a>
          .
        </p>
      ) : null}
    </div>
  )
}
