export type Complexity = {
  id: string;
  label: string;
  color: string;
  fn: (n: number) => number;
};

export const COMPLEXITIES: Complexity[] = [
  { id: "1", label: "O(1)", color: "#3F7D5C", fn: () => 1 },
  { id: "logn", label: "O(log n)", color: "#2C7873", fn: (n) => Math.log2(Math.max(n, 1)) },
  { id: "n", label: "O(n)", color: "#6B4BA1", fn: (n) => n },
  { id: "nlogn", label: "O(n log n)", color: "#B3541E", fn: (n) => n * Math.log2(Math.max(n, 1)) },
  { id: "n2", label: "O(n²)", color: "#A13D63", fn: (n) => n * n },
  { id: "2n", label: "O(2ⁿ)", color: "#1B2A4A", fn: (n) => Math.pow(2, n) },
];

export function operationsAt(fn: (n: number) => number, n: number): number {
  return Math.max(0, Math.round(fn(n)));
}

export function formatOps(v: number): string {
  if (v >= 1_000_000_000) return `${(v / 1_000_000_000).toFixed(1)}B`;
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K`;
  return String(v);
}
