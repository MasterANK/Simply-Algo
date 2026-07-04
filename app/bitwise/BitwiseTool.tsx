"use client";

import { useMemo, useState } from "react";
import { AdSlot } from "@/components/AdSlot";

type Op = "AND" | "OR" | "XOR" | "NOT" | "SHL" | "SHR";
const OPS: { id: Op; label: string; symbol: string }[] = [
  { id: "AND", label: "AND", symbol: "&" },
  { id: "OR", label: "OR", symbol: "|" },
  { id: "XOR", label: "XOR", symbol: "^" },
  { id: "NOT", label: "NOT", symbol: "~" },
  { id: "SHL", label: "Left Shift", symbol: "<<" },
  { id: "SHR", label: "Right Shift", symbol: ">>" },
];

const BITS = 8;

function toBits(n: number): number[] {
  const clamped = ((n % 256) + 256) % 256;
  return Array.from({ length: BITS }, (_, i) => (clamped >> (BITS - 1 - i)) & 1);
}

function compute(op: Op, a: number, b: number): number {
  const A = a & 0xff;
  const B = b & 0xff;
  switch (op) {
    case "AND":
      return A & B;
    case "OR":
      return A | B;
    case "XOR":
      return A ^ B;
    case "NOT":
      return ~A & 0xff;
    case "SHL":
      return (A << (B % 8)) & 0xff;
    case "SHR":
      return (A >> (B % 8)) & 0xff;
  }
}

function BitRow({
  label,
  value,
  color,
  dim = false,
}: {
  label: string;
  value: number;
  color: string;
  dim?: boolean;
}) {
  const bits = toBits(value);
  return (
    <div className="flex items-center gap-3">
      <span className="schematic-label w-16 shrink-0 text-slate">{label}</span>
      <div className="flex gap-1">
        {bits.map((bit, i) => (
          <div
            key={i}
            className="w-8 h-10 flex items-center justify-center font-mono text-sm border"
            style={{
              borderColor: color,
              backgroundColor: bit ? color : "transparent",
              color: bit ? "white" : "var(--ink-soft)",
              opacity: dim ? 0.5 : 1,
            }}
          >
            {bit}
          </div>
        ))}
      </div>
      <span className="font-mono text-sm text-slate ml-2 w-16">
        {value & 0xff}
      </span>
    </div>
  );
}

export function BitwiseTool() {
  const [a, setA] = useState(0b10110010 - 256 + 178); // demo value
  const [b, setB] = useState(0b01101100);
  const [op, setOp] = useState<Op>("AND");

  const result = useMemo(() => compute(op, a, b), [op, a, b]);
  const needsB = op !== "NOT";

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <p className="schematic-label mb-2" style={{ color: "var(--bitwise)" }}>
        IN: two ints → OUT: bit grid
      </p>
      <h1 className="font-display font-bold text-3xl sm:text-4xl mb-3">
        Bitwise Operations Visualizer
      </h1>
      <p className="text-ink-soft max-w-2xl mb-8 leading-relaxed">
        Enter two 8-bit values, pick an operation, and watch it resolve bit by
        bit. Useful for understanding masks, flags, and shift-based tricks
        without doing the binary math by hand.
      </p>

      <div className="grid sm:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="schematic-label block mb-2 text-slate">
            value A (0–255)
          </label>
          <input
            type="number"
            min={0}
            max={255}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="w-full font-mono text-lg border-2 border-ink px-4 py-2 bg-white"
          />
        </div>
        {needsB && (
          <div>
            <label className="schematic-label block mb-2 text-slate">
              value B (0–255{op === "SHL" || op === "SHR" ? ", shift amount" : ""})
            </label>
            <input
              type="number"
              min={0}
              max={255}
              value={b}
              onChange={(e) => setB(Number(e.target.value))}
              className="w-full font-mono text-lg border-2 border-ink px-4 py-2 bg-white"
            />
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {OPS.map((o) => (
          <button
            key={o.id}
            onClick={() => setOp(o.id)}
            className="font-mono text-sm px-4 py-2 border-2 transition-colors"
            style={{
              borderColor: "var(--bitwise)",
              backgroundColor: op === o.id ? "var(--bitwise)" : "transparent",
              color: op === o.id ? "white" : "var(--bitwise)",
            }}
          >
            {o.symbol} {o.label}
          </button>
        ))}
      </div>

      <div className="border-2 border-ink p-6 bg-white space-y-4">
        <BitRow label="A" value={a} color="var(--ink-soft)" />
        {needsB && <BitRow label="B" value={b} color="var(--ink-soft)" />}
        <div className="border-t border-paper-line pt-4">
          <BitRow label="RESULT" value={result} color="var(--bitwise)" />
        </div>
      </div>

      <p className="mt-4 font-mono text-sm text-slate">
        {a & 0xff} {OPS.find((o) => o.id === op)?.symbol} {needsB ? b & 0xff : ""}
        {" = "}
        <span style={{ color: "var(--bitwise)" }}>{result}</span>
      </p>

      <AdSlot label="in-tool" className="w-full mt-12" />

      <section className="mt-14 border-t-2 border-ink pt-8">
        <h2 className="font-display font-bold text-xl mb-3">
          Quick reference
        </h2>
        <ul className="font-mono text-sm text-ink-soft space-y-2">
          <li><strong>AND (&amp;)</strong> — 1 only if both bits are 1. Used to mask/clear bits.</li>
          <li><strong>OR (|)</strong> — 1 if either bit is 1. Used to set bits.</li>
          <li><strong>XOR (^)</strong> — 1 if bits differ. Used to toggle bits.</li>
          <li><strong>NOT (~)</strong> — flips every bit.</li>
          <li><strong>Shifts (&lt;&lt; / &gt;&gt;)</strong> — move bits left/right, equivalent to multiply/divide by 2 per shift.</li>
        </ul>
      </section>
    </div>
  );
}
