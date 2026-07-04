"use client";

import { useMemo, useState } from "react";
import { tokenizePattern, runMatch } from "@/lib/regex";
import { AdSlot } from "@/components/AdSlot";

const PRESETS = [
  { label: "Email", pattern: "[\\w.-]+@[\\w.-]+\\.\\w+" },
  { label: "US phone", pattern: "\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}" },
  { label: "Hex color", pattern: "#[0-9a-fA-F]{6}" },
  { label: "Whitespace runs", pattern: "\\s+" },
];

export function RegexTool() {
  const [pattern, setPattern] = useState("[\\w.-]+@[\\w.-]+\\.\\w+");
  const [flags, setFlags] = useState("i");
  const [text, setText] = useState(
    "Contact us at hello@simplyalgo.dev or support@example.co.in for help."
  );

  const tokens = useMemo(() => {
    try {
      return tokenizePattern(pattern);
    } catch {
      return [];
    }
  }, [pattern]);

  const { matches, error } = useMemo(
    () => runMatch(pattern, flags, text),
    [pattern, flags, text]
  );

  const highlighted = useMemo(() => {
    if (error || matches.length === 0) return null;
    const parts: { text: string; isMatch: boolean }[] = [];
    let cursor = 0;
    for (const m of matches) {
      if (m.index > cursor) parts.push({ text: text.slice(cursor, m.index), isMatch: false });
      parts.push({ text: m.match, isMatch: true });
      cursor = m.index + m.match.length;
    }
    if (cursor < text.length) parts.push({ text: text.slice(cursor), isMatch: false });
    return parts;
  }, [matches, error, text]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <p className="schematic-label mb-2" style={{ color: "var(--regex)" }}>
        IN: pattern + text → OUT: matches + breakdown
      </p>
      <h1 className="font-display font-bold text-3xl sm:text-4xl mb-3">
        Regex Explainer
      </h1>
      <p className="text-ink-soft max-w-2xl mb-8 leading-relaxed">
        Live match highlighting on your own test text, plus a plain-English
        breakdown of every piece of the pattern — so you&apos;re not guessing
        what each symbol does.
      </p>

      <div className="grid sm:grid-cols-[1fr_auto] gap-3 mb-3">
        <input
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          spellCheck={false}
          className="font-mono border-2 border-ink px-4 py-3 bg-white"
          placeholder="pattern"
        />
        <input
          value={flags}
          onChange={(e) => setFlags(e.target.value.replace(/[^a-z]/gi, ""))}
          spellCheck={false}
          className="font-mono border-2 border-ink px-4 py-3 bg-white w-24 text-center"
          placeholder="flags"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => setPattern(p.pattern)}
            className="schematic-label border border-ink/30 px-3 py-1.5 hover:border-regex hover:text-regex transition-colors"
          >
            {p.label}
          </button>
        ))}
      </div>

      <label className="schematic-label block mb-2 text-slate">test text</label>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        spellCheck={false}
        className="w-full font-mono border-2 border-ink px-4 py-3 bg-white mb-2"
      />

      {error && (
        <p className="mt-2 border-2 border-regex px-4 py-3 text-regex font-mono text-sm">
          {error}
        </p>
      )}

      {!error && (
        <div className="mt-4 border-2 border-ink p-4 bg-white font-mono text-sm whitespace-pre-wrap leading-relaxed">
          {highlighted
            ? highlighted.map((p, i) =>
                p.isMatch ? (
                  <mark
                    key={i}
                    style={{ backgroundColor: "var(--regex)", color: "white" }}
                    className="px-0.5"
                  >
                    {p.text}
                  </mark>
                ) : (
                  <span key={i}>{p.text}</span>
                )
              )
            : text || <span className="text-slate">(no matches)</span>}
        </div>
      )}

      <p className="mt-2 font-mono text-xs text-slate">
        {matches.length} match{matches.length === 1 ? "" : "es"}
      </p>

      <section className="mt-10">
        <h2 className="schematic-label mb-3" style={{ color: "var(--regex)" }}>
          pattern breakdown
        </h2>
        <div className="flex flex-col gap-2">
          {tokens.map((t, i) => (
            <div
              key={i}
              className="flex flex-wrap items-baseline gap-3 border border-paper-line px-3 py-2"
            >
              <code
                className="font-mono text-sm px-2 py-0.5 shrink-0"
                style={{ backgroundColor: "var(--regex)", color: "white" }}
              >
                {t.text}
              </code>
              <span className="text-sm text-ink-soft">{t.desc}</span>
            </div>
          ))}
        </div>
      </section>

      <AdSlot label="in-tool" className="w-full mt-12" />

      <section className="mt-14 border-t-2 border-ink pt-8">
        <h2 className="font-display font-bold text-xl mb-3">Common flags</h2>
        <ul className="font-mono text-sm text-ink-soft space-y-2">
          <li><strong>g</strong> — global: find all matches, not just the first.</li>
          <li><strong>i</strong> — case-insensitive.</li>
          <li><strong>m</strong> — multiline: ^ and $ match line boundaries too.</li>
          <li><strong>s</strong> — dot matches newlines too.</li>
        </ul>
      </section>
    </div>
  );
}
