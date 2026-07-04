"use client";

import { useMemo, useState } from "react";
import { COMPLEXITIES, operationsAt, formatOps } from "@/lib/bigo";
import { AdSlot } from "@/components/AdSlot";

const CHART_W = 640;
const CHART_H = 320;
const PAD_L = 56;
const PAD_B = 32;
const PAD_T = 16;
const PAD_R = 16;

export function BigOTool() {
  const [n, setN] = useState(20);
  const [active, setActive] = useState<Set<string>>(
    new Set(["1", "logn", "n", "nlogn", "n2", "2n"])
  );

  const maxN = 40; // cap so O(2^n) stays finite/renderable

  const series = useMemo(() => {
    const points = Array.from({ length: maxN + 1 }, (_, x) => x);
    return COMPLEXITIES.filter((c) => active.has(c.id)).map((c) => ({
      ...c,
      values: points.map((x) => c.fn(x)),
    }));
  }, [active]);

  const maxVal = useMemo(() => {
    let m = 1;
    for (const s of series) {
      for (const v of s.values) if (Number.isFinite(v) && v > m) m = v;
    }
    return m;
  }, [series]);

  const xScale = (x: number) =>
    PAD_L + (x / maxN) * (CHART_W - PAD_L - PAD_R);
  const yScale = (v: number) => {
    const logV = Math.log10(v + 1);
    const logMax = Math.log10(maxVal + 1);
    const frac = logMax === 0 ? 0 : logV / logMax;
    return CHART_H - PAD_B - frac * (CHART_H - PAD_B - PAD_T);
  };

  function toggle(id: string) {
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <p className="schematic-label mb-2" style={{ color: "var(--bigo)" }}>
        IN: n, algorithms → OUT: growth graph
      </p>
      <h1 className="font-display font-bold text-3xl sm:text-4xl mb-3">
        Big-O Complexity Visualizer
      </h1>
      <p className="text-ink-soft max-w-2xl mb-8 leading-relaxed">
        Drag the slider to a real input size and watch what each complexity
        class actually costs. The y-axis is logarithmic so slow- and
        fast-growing curves can share one chart.
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {COMPLEXITIES.map((c) => (
          <button
            key={c.id}
            onClick={() => toggle(c.id)}
            className="font-mono text-sm px-3 py-1.5 border-2 transition-colors"
            style={{
              borderColor: c.color,
              backgroundColor: active.has(c.id) ? c.color : "transparent",
              color: active.has(c.id) ? "white" : c.color,
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} className="w-full border-2 border-ink bg-white">
        {/* y gridlines at powers of 10 */}
        {[0, 1, 2, 3, 4, 5, 6].map((p) => {
          const v = Math.pow(10, p);
          if (v > maxVal * 10) return null;
          const y = yScale(v);
          return (
            <g key={p}>
              <line x1={PAD_L} y1={y} x2={CHART_W - PAD_R} y2={y} stroke="var(--paper-line)" />
              <text x={PAD_L - 8} y={y + 4} textAnchor="end" fontSize="10" fill="var(--slate)" fontFamily="var(--font-mono)">
                {formatOps(v)}
              </text>
            </g>
          );
        })}
        {/* x axis */}
        <line x1={PAD_L} y1={CHART_H - PAD_B} x2={CHART_W - PAD_R} y2={CHART_H - PAD_B} stroke="var(--ink)" strokeWidth={1.5} />
        {[0, 10, 20, 30, 40].map((x) => (
          <text key={x} x={xScale(x)} y={CHART_H - PAD_B + 18} textAnchor="middle" fontSize="10" fill="var(--slate)" fontFamily="var(--font-mono)">
            {x}
          </text>
        ))}

        {/* current n marker */}
        <line x1={xScale(n)} y1={PAD_T} x2={xScale(n)} y2={CHART_H - PAD_B} stroke="var(--amber)" strokeWidth={1.5} strokeDasharray="4 3" />

        {series.map((s) => (
          <polyline
            key={s.id}
            fill="none"
            stroke={s.color}
            strokeWidth={2.5}
            points={s.values.map((v, x) => `${xScale(x)},${yScale(v)}`).join(" ")}
          />
        ))}

        {series.map((s) => (
          <circle key={s.id} cx={xScale(n)} cy={yScale(s.fn(n))} r={4} fill={s.color} />
        ))}
      </svg>

      <div className="mt-6">
        <label className="schematic-label block mb-2 text-slate">
          input size n = {n}
        </label>
        <input
          type="range"
          min={1}
          max={maxN}
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
          className="w-full accent-[color:var(--bigo)]"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-2 mt-6 font-mono text-sm">
        {series.map((s) => (
          <div key={s.id} className="flex justify-between border border-paper-line px-3 py-2">
            <span style={{ color: s.color }}>{s.label}</span>
            <span className="text-slate">{formatOps(operationsAt(s.fn, n))} ops</span>
          </div>
        ))}
      </div>

      <AdSlot label="in-tool" className="w-full mt-12" />

      <section className="mt-14 border-t-2 border-ink pt-8">
        <h2 className="font-display font-bold text-xl mb-3">Why this matters</h2>
        <p className="text-ink-soft leading-relaxed max-w-2xl">
          At small n, almost every complexity class performs similarly enough
          that the difference doesn&apos;t matter. The gap only becomes
          decisive as n grows — which is exactly why an algorithm that felt
          fine in testing can fall over in production once real data volume
          shows up. Try dragging n past 30 and watch what happens to O(2ⁿ).
        </p>
      </section>
    </div>
  );
}
