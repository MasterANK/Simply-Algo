import type { Metadata } from "next";
import { BigOTool } from "./BigOTool";

export const metadata: Metadata = {
  title: "Big-O Complexity Visualizer — Compare Growth Rates Interactively",
  description:
    "Drag a slider to a real input size and see what O(1), O(log n), O(n), O(n log n), O(n²), and O(2ⁿ) actually cost, plotted on a log-scale chart.",
  alternates: { canonical: "/big-o" },
};

export default function Page() {
  return <BigOTool />;
}
