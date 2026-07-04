# SimplyAlgo

**See how it works, not just what it means.**

SimplyAlgo is a small collection of technical visualizers for developers. Instead of another wall of text explaining a concept, each tool starts from a live, interactive diagram — a cron expression becomes an actual calendar, a bitwise operation becomes a bit grid you can watch resolve, algorithmic complexity becomes a chart you can drag a slider through.

🔗 **Live:** [simplyalgo.vercel.app](https://simplyalgo.vercel.app/) <!-- update once live -->

---

## Tools

### 🗓️ Cron Visualizer
Paste a 5-field cron expression and see the actual dates and times it fires on, plotted on a real calendar — not another paragraph parsing `*/15 9-17 * * 1-5` into words.

### 🔢 Bitwise Visualizer
AND, OR, XOR, NOT, and bit shifts, rendered as live 8-bit grids so "the mask clears bit 3" actually means something visually.

### 📈 Big-O Visualizer
Drag a slider to a real input size and watch what O(1) through O(2ⁿ) actually cost, plotted on a log-scale chart that keeps every growth rate readable on one graph.

### 🔍 Regex Explainer
Live match highlighting against your own test text, plus a plain-English breakdown of every token in the pattern — quantifiers, character classes, groups, and anchors explained individually.

---

## Why

Most reference sites for these topics are text-first: a definition, a table, maybe an example. That's fine once you already understand the concept, but it's a slow way to build the understanding in the first place. Every tool here inverts that — the diagram comes first, and it's something you can manipulate, not just read.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- No backend, no database, no accounts — everything runs client-side in the browser

## Project structure

```
app/
  cron/       Cron Visualizer
  bitwise/    Bitwise Visualizer
  big-o/      Big-O Visualizer
  regex/      Regex Explainer
components/   Shared UI (ad slot, homepage icons)
lib/          Pure logic: cron parsing, complexity math, regex tokenizing
```

## Contributing

Ideas for new visualizers, bug reports, and pull requests are welcome. If you're adding a tool, try to keep the same spirit: the diagram should be the primary way of understanding the concept, with explanatory text supporting it rather than the other way around.

## License
