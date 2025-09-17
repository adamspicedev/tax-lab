import { useMemo, useState } from "react";

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getData } from "@/data/tax-bans";

type TaxBandWithCollected = {
  bandStart: number;
  bandEnd: number | null;
  taxRate: number;
  taxCollected: number;
};

export function DataTable<TData, TValue>({
  columns,
  data,
  totalCollected,
}: {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  totalCollected?: number;
}) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });
  return (
    <div className="overflow-hidden rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3} className="text-right font-bold"></TableCell>
            <TableCell className="text-left font-bold">
              {totalCollected
                ? totalCollected.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })
                : "0.00"}
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}

export default function TaxBandsDataTable() {
  const [salary, setSalary] = useState(100000);

  const data: TaxBandWithCollected[] = useMemo(() => {
    return getData().map((band) => {
      let taxable = 0;
      if (salary > band.bandStart) {
        const upper = band.bandEnd ?? salary;
        taxable = Math.min(upper - band.bandStart, salary - band.bandStart);
      }
      const taxCollected = taxable * band.taxRate;
      return {
        bandStart: band.bandStart,
        bandEnd: band.bandEnd,
        taxRate: band.taxRate,
        taxCollected,
      };
    });
  }, [salary]);

  const totalCollected = useMemo(() => {
    return data.reduce((sum, band) => sum + band.taxCollected, 0);
  }, [data]);

  const columns: ColumnDef<TaxBandWithCollected>[] = useMemo(
    () => [
      {
        accessorKey: "bandStart",
        header: "Band Start",
        cell: ({ getValue }) =>
          Number(getValue()).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
      },
      {
        accessorKey: "bandEnd",
        header: "Band Finish",
        cell: ({ getValue }) =>
          getValue() !== null ? (
            Number(getValue()).toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })
          ) : (
            <span>and over</span>
          ),
      },
      {
        accessorKey: "taxRate",
        header: "Tax Rate %",
        cell: ({ getValue }) => (Number(getValue()) * 100).toFixed(2) + "%",
      },
      {
        accessorKey: "taxCollected",
        header: "Tax Collected",
        cell: ({ getValue }) =>
          Number(getValue()).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
      },
    ],
    []
  );

  return (
    <div className="mx-auto mt-8 max-w-xl">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-semibold">Current Rates</span>
        <span className="rounded bg-green-300 px-4 py-1 text-lg font-bold">
          SALARY
        </span>
        <input
          type="number"
          value={salary}
          onChange={(e) => setSalary(Number(e.target.value))}
          className="rounded border-0 bg-green-200 px-4 py-1 text-right text-lg font-bold outline-none focus:ring-2 focus:ring-green-400"
          min="0"
          step="1000"
        />
      </div>
      <DataTable
        columns={columns}
        data={data}
        totalCollected={totalCollected}
      />
    </div>
  );
}
