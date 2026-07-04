import type { Metadata } from "next";
import { BitwiseTool } from "./BitwiseTool";

export const metadata: Metadata = {
  title: "Bitwise Operations Visualizer — AND, OR, XOR, Shifts as Bit Grids",
  description:
    "See AND, OR, XOR, NOT, and bit-shift operations resolve bit by bit on an 8-bit grid. Free interactive bitwise visualizer for learning masks and flags.",
  alternates: { canonical: "/bitwise" },
};

export default function Page() {
  return <BitwiseTool />;
}
