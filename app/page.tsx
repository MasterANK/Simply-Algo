import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import {
  CronIcon,
  BitwiseIcon,
  BigOIcon,
  RegexIcon,
} from "@/components/ToolIcon";

const tools = [
  {
    href: "/cron",
    name: "Cron Visualizer",
    spec: "IN: cron expr → OUT: calendar",
    desc: "Paste a cron expression, see the actual dates it fires on — not another paragraph of text explaining 'every 5 minutes'.",
    color: "var(--cron)",
    Icon: CronIcon,
  },
  {
    href: "/bitwise",
    name: "Bitwise Visualizer",
    spec: "IN: two ints → OUT: bit grid",
    desc: "Watch AND, OR, XOR, NOT, and shifts happen bit by bit, so 'the mask clears bit 3' actually means something.",
    color: "var(--bitwise)",
    Icon: BitwiseIcon,
  },
  {
    href: "/big-o",
    name: "Big-O Visualizer",
    spec: "IN: n, algorithms → OUT: growth graph",
    desc: "Plug in your actual input size and watch why O(n²) is fine at 100 and catastrophic at 100,000.",
    color: "var(--bigo)",
    Icon: BigOIcon,
  },
  {
    href: "/regex",
    name: "Regex Explainer",
    spec: "IN: pattern + text → OUT: matches + breakdown",
    desc: "Live match highlighting plus a plain-English breakdown of every token in your pattern.",
    color: "var(--regex)",
    Icon: RegexIcon,
  },
];

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* Hero: thesis */}
      <section className="pt-16 pb-14 border-b-2 border-ink">
        <p className="schematic-label text-slate mb-4">
          four tools / zero accounts / zero signup
        </p>
        <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.1] max-w-2xl">
          Some things are easier to see than to read.
        </h1>
        <p className="mt-5 max-w-xl text-ink-soft leading-relaxed">
          Simply Algo renders the concepts other reference sites only describe
          in prose — cron schedules as calendars, bitwise ops as bit grids,
          complexity as an actual curve. Pick a tool below.
        </p>
      </section>

      {/* Signature: pegboard tool index */}
      <section className="py-14 grid sm:grid-cols-2 gap-6">
        {tools.map(({ href, name, spec, desc, color, Icon }) => (
          <Link
            key={href}
            href={href}
            className="group border-2 border-ink p-5 flex flex-col gap-4 bg-paper hover:-translate-y-0.5 transition-transform"
            style={{ boxShadow: "4px 4px 0 var(--ink)" }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display font-bold text-xl">{name}</h2>
                <p className="schematic-label mt-1" style={{ color }}>
                  {spec}
                </p>
              </div>
              <div className="w-20 h-16 shrink-0">
                <Icon color={color} />
              </div>
            </div>
            <p className="text-sm text-ink-soft leading-relaxed">{desc}</p>
            <span
              className="schematic-label mt-auto pt-2 group-hover:underline"
              style={{ color }}
            >
              open tool →
            </span>
          </Link>
        ))}
      </section>

      <AdSlot label="homepage banner" className="w-full my-4" />

      <section className="py-14 border-t-2 border-ink">
        <h2 className="font-display font-bold text-2xl mb-4">
          Why visualize instead of explain?
        </h2>
        <p className="max-w-2xl text-ink-soft leading-relaxed">
          Most reference sites for these topics give you a wall of text and
          a table of examples. That works once you already understand the
          concept — it&apos;s a poor way to build the understanding in the
          first place. Every tool here starts from a live, editable diagram, and
          the explanation follows the diagram instead of the other way
          around.
        </p>
      </section>
    </div>
  );
}
