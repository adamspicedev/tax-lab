import { useMemo, useState } from "react";

import type { ColumnDef } from "@tanstack/react-table";

import { Input } from "@/components/ui/input";
import type { TaxBand } from "@/data/tax-bans";
import { getData } from "@/data/tax-bans";

import { DataTable } from "./data-table";

export function TaxBandTable() {
  const [salary, setSalary] = useState(100000);
  const data = getData();

  // Function to calculate tax collected for a band given a salary
  const calculateTaxForBand = (band: TaxBand, salary: number): number => {
    if (salary <= band.bandStart) return 0;
    const bandEnd = band.bandEnd || salary;
    const taxableInBand = Math.min(bandEnd, salary) - band.bandStart;
    return Math.max(0, taxableInBand * band.taxRate);
  };

  // Create columns with dynamic salary calculation
  const columns: ColumnDef<TaxBand>[] = useMemo(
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
        id: "taxCollected",
        header: "Tax Collected",
        cell: ({ row }) => {
          const band = row.original;
          const taxCollected = calculateTaxForBand(band, salary);
          return taxCollected.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          });
        },
      },
    ],
    [salary]
  );

  // Calculate total tax collected
  const totalTax = useMemo(() => {
    return data.reduce((total, band) => {
      if (salary <= band.bandStart) return total;
      const bandEnd = band.bandEnd || salary;
      const taxableInBand = Math.min(bandEnd, salary) - band.bandStart;
      return total + Math.max(0, taxableInBand * band.taxRate);
    }, 0);
  }, [data, salary]);

  return (
    <div className="container mx-auto py-10">
      <div className="mx-auto max-w-xl">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-semibold">Current Rates</span>
          <div className="flex flex-row">
            <span className="px-4 py-1 text-lg font-bold">SALARY</span>
            <Input
              type="number"
              value={salary}
              onChange={(e) => setSalary(Number(e.target.value))}
              className="w-32 text-right font-bold focus-visible:ring-green-400"
              min="0"
              step="1000"
            />
          </div>
        </div>
        <DataTable columns={columns} data={data} totalCollected={totalTax} />
      </div>
    </div>
  );
}
