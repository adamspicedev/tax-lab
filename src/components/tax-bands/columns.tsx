import { type ColumnDef } from "@tanstack/react-table";

import type { TaxBand } from "@/data/tax-bans";

// Function to calculate tax collected for a band given a salary
function calculateTaxForBand(band: TaxBand, salary: number): number {
  if (salary <= band.bandStart) return 0;
  const bandEnd = band.bandEnd || salary;
  const taxableInBand = Math.min(bandEnd, salary) - band.bandStart;
  return Math.max(0, taxableInBand * band.taxRate);
}

export const getColumns = (salary: number): ColumnDef<TaxBand>[] => [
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
];
