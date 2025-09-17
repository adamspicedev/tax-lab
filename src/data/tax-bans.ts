export interface TaxBand {
  bandStart: number;
  bandEnd: number | null;
  taxRate: number;
}

export function getData(): TaxBand[] {
  return [
    {
      bandStart: 0.0,
      bandEnd: 14000.0,
      taxRate: 0.115,
    },
    {
      bandStart: 14000.0,
      bandEnd: 48000.0,
      taxRate: 0.21,
    },
    {
      bandStart: 48000.0,
      bandEnd: 70000.0,
      taxRate: 0.315,
    },
    {
      bandStart: 70000.0,
      bandEnd: null,
      taxRate: 0.355,
    },
  ];
}
