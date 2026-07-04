"use client";

import { useMemo, useState } from "react";
import { parseCron, nextRuns, describeCron } from "@/lib/cron";
import { AdSlot } from "@/components/AdSlot";

const PRESETS = [
  { label: "Every 5 minutes", expr: "*/5 * * * *" },
  { label: "Every hour", expr: "0 * * * *" },
  { label: "Daily at 9am", expr: "0 9 * * *" },
  { label: "Weekdays at 8:30am", expr: "30 8 * * 1-5" },
  { label: "First of month, midnight", expr: "0 0 1 * *" },
  { label: "Every Sunday at noon", expr: "0 12 * * 0" },
];

export function CronTool() {
  const [expr, setExpr] = useState("*/15 9-17 * * 1-5");

  const parsed = useMemo(() => parseCron(expr), [expr]);
  const upcoming = useMemo(() => {
    if (!parsed) return [];
    return nextRuns(parsed, new Date(), 12);
  }, [parsed]);

  const description = parsed ? describeCron(parsed) : null;

  // Build a small calendar of the next 4 weeks with matching days highlighted.
  const calendarDays = useMemo(() => {
    const days: { date: Date; matches: boolean }[] = [];
    if (!parsed) return days;
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    for (let i = 0; i < 28; i++) {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      const dom = d.getDate();
      const month = d.getMonth() + 1;
      const dow = d.getDay();
      const domRestricted = parsed.dayOfMonth.raw.trim() !== "*";
      const dowRestricted = parsed.dayOfWeek.raw.trim() !== "*";
      const dayMatches =
        domRestricted && dowRestricted
          ? parsed.dayOfMonth.values.has(dom) || parsed.dayOfWeek.values.has(dow)
          : parsed.dayOfMonth.values.has(dom) && parsed.dayOfWeek.values.has(dow);
      days.push({
        date: d,
        matches: dayMatches && parsed.month.values.has(month),
      });
    }
    return days;
  }, [parsed]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <p className="schematic-label mb-2" style={{ color: "var(--cron)" }}>
        IN: cron expr → OUT: calendar
      </p>
      <h1 className="font-display font-bold text-3xl sm:text-4xl mb-3">
        Cron Visualizer
      </h1>
      <p className="text-ink-soft max-w-2xl mb-8 leading-relaxed">
        Paste a 5-field cron expression and see exactly which dates and times
        it fires on, plotted on a real calendar, instead of parsing the
        syntax in your head.
      </p>

      <label className="schematic-label block mb-2 text-slate">
        cron expression
      </label>
      <input
        value={expr}
        onChange={(e) => setExpr(e.target.value)}
        spellCheck={false}
        className="w-full font-mono text-lg border-2 border-ink px-4 py-3 bg-white"
        placeholder="*/15 9-17 * * 1-5"
      />

      <div className="flex flex-wrap gap-2 mt-3">
        {PRESETS.map((p) => (
          <button
            key={p.expr}
            onClick={() => setExpr(p.expr)}
            className="schematic-label border border-ink/30 px-3 py-1.5 hover:border-cron hover:text-cron transition-colors"
          >
            {p.label}
          </button>
        ))}
      </div>

      {!parsed && (
        <p className="mt-6 border-2 border-regex px-4 py-3 text-regex font-mono text-sm">
          Couldn&apos;t parse that — cron expressions need exactly 5
          space-separated fields: minute hour day-of-month month
          day-of-week.
        </p>
      )}

      {parsed && (
        <>
          <p className="mt-6 font-mono text-sm text-ink-soft">
            {description}
          </p>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div>
              <h2 className="schematic-label mb-3" style={{ color: "var(--cron)" }}>
                next 28 days
              </h2>
              <div className="grid grid-cols-7 gap-1.5">
                {calendarDays.map((d, i) => (
                  <div
                    key={i}
                    className="aspect-square flex flex-col items-center justify-center text-xs font-mono border"
                    style={{
                      borderColor: d.matches ? "var(--cron)" : "var(--paper-line)",
                      backgroundColor: d.matches ? "var(--cron)" : "transparent",
                      color: d.matches ? "white" : "var(--slate)",
                    }}
                    title={d.date.toDateString()}
                  >
                    {d.date.getDate()}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="schematic-label mb-3" style={{ color: "var(--cron)" }}>
                next 12 run times
              </h2>
              <ul className="font-mono text-sm space-y-1.5 border-2 border-ink p-4 bg-white max-h-72 overflow-y-auto">
                {upcoming.length === 0 && (
                  <li className="text-slate">
                    No matches found in the next 2 years — check your
                    expression.
                  </li>
                )}
                {upcoming.map((d, i) => (
                  <li key={i} className="flex justify-between">
                    <span>{d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}</span>
                    <span className="text-slate">
                      {d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}

      <AdSlot label="in-tool" className="w-full mt-12" />

      <section className="mt-14 border-t-2 border-ink pt-8">
        <h2 className="font-display font-bold text-xl mb-3">
          Cron field reference
        </h2>
        <div className="overflow-x-auto">
          <table className="font-mono text-sm w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-ink text-left">
                <th className="py-2 pr-4">field</th>
                <th className="py-2 pr-4">allowed values</th>
                <th className="py-2">special characters</th>
              </tr>
            </thead>
            <tbody className="text-ink-soft">
              <tr className="border-b border-paper-line">
                <td className="py-2 pr-4">minute</td>
                <td className="py-2 pr-4">0–59</td>
                <td className="py-2">, - * /</td>
              </tr>
              <tr className="border-b border-paper-line">
                <td className="py-2 pr-4">hour</td>
                <td className="py-2 pr-4">0–23</td>
                <td className="py-2">, - * /</td>
              </tr>
              <tr className="border-b border-paper-line">
                <td className="py-2 pr-4">day of month</td>
                <td className="py-2 pr-4">1–31</td>
                <td className="py-2">, - * /</td>
              </tr>
              <tr className="border-b border-paper-line">
                <td className="py-2 pr-4">month</td>
                <td className="py-2 pr-4">1–12 or jan–dec</td>
                <td className="py-2">, - * /</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">day of week</td>
                <td className="py-2 pr-4">0–6 (0 = Sunday) or sun–sat</td>
                <td className="py-2">, - * /</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
