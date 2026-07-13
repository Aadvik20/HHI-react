import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";

interface Props {
  columns: any;
  data: any;
}

export function DataTable({
  columns,
  data,
}: Props) {

  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="rounded-lg border bg-white">

      <Table>

        <TableHeader>

          {table.getHeaderGroups().map((group) => (

            <TableRow key={group.id}>

              {group.headers.map((header) => (

                <TableHead key={header.id}>

                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}

                </TableHead>

              ))}

            </TableRow>

          ))}

        </TableHeader>

        <TableBody>

          {table.getRowModel().rows.map((row) => (

            <TableRow key={row.id}>

              {row.getVisibleCells().map((cell) => (

                <TableCell key={cell.id}>

                  {flexRender(
                    cell.column.columnDef.cell,
                    cell.getContext()
                  )}

                </TableCell>

              ))}

            </TableRow>

          ))}

        </TableBody>

      </Table>

    </div>
  );
}