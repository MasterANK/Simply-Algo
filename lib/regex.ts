export type Token = { text: string; desc: string };

const ESCAPE_DESCS: Record<string, string> = {
  d: "a digit (0-9)",
  D: "anything that is not a digit",
  w: "a word character (letter, digit, or underscore)",
  W: "anything that is not a word character",
  s: "a whitespace character",
  S: "anything that is not whitespace",
  b: "a word boundary",
  B: "a position that is not a word boundary",
  n: "a newline",
  t: "a tab",
  ".": "a literal dot",
  "\\": "a literal backslash",
};

function describeQuantifier(q: string): string {
  if (q === "*") return "zero or more times";
  if (q === "+") return "one or more times";
  if (q === "?") return "zero or one time (optional)";
  const range = q.match(/^\{(\d+)(,)?(\d+)?\}$/);
  if (range) {
    const [, a, comma, b] = range;
    if (!comma) return `exactly ${a} times`;
    if (comma && !b) return `${a} or more times`;
    return `between ${a} and ${b} times`;
  }
  return "";
}

export function tokenizePattern(pattern: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const n = pattern.length;

  while (i < n) {
    const c = pattern[i];

    if (c === "^") {
      tokens.push({ text: "^", desc: "start of the string (or line, with the m flag)" });
      i++;
      continue;
    }
    if (c === "$") {
      tokens.push({ text: "$", desc: "end of the string (or line, with the m flag)" });
      i++;
      continue;
    }
    if (c === ".") {
      tokens.push({ text: ".", desc: "any character except a newline" });
      i++;
      continue;
    }
    if (c === "|") {
      tokens.push({ text: "|", desc: "OR — matches whatever is on either side" });
      i++;
      continue;
    }
    if (c === "\\") {
      const next = pattern[i + 1] ?? "";
      const desc = ESCAPE_DESCS[next] ?? `a literal "${next}"`;
      tokens.push({ text: `\\${next}`, desc });
      i += 2;
      continue;
    }
    if (c === "[") {
      const end = pattern.indexOf("]", i + 1);
      const close = end === -1 ? n : end + 1;
      const raw = pattern.slice(i, close);
      const negated = raw[1] === "^";
      tokens.push({
        text: raw,
        desc: `${negated ? "any character NOT" : "any one character"} in the set ${raw}`,
      });
      i = close;
      continue;
    }
    if (c === "(") {
      const isNonCapturing = pattern.slice(i, i + 3) === "(?:";
      const namedMatch = pattern.slice(i).match(/^\(\?<([^>]+)>/);
      let close = i + 1;
      let depth = 1;
      let j = i + 1;
      while (j < n && depth > 0) {
        if (pattern[j] === "(") depth++;
        if (pattern[j] === ")") depth--;
        j++;
      }
      close = j;
      const raw = pattern.slice(i, close);
      let desc = "a capturing group";
      if (isNonCapturing) desc = "a non-capturing group (groups characters without saving the match)";
      if (namedMatch) desc = `a named capturing group called "${namedMatch[1]}"`;
      tokens.push({ text: raw, desc });
      i = close;
      continue;
    }

    // plain literal char, possibly followed by a quantifier
    const literal = c;
    i++;
    tokens.push({ text: literal, desc: `a literal "${literal}"` });
    continue;
  }

  // second pass: attach quantifiers that follow a token to that token
  const merged: Token[] = [];
  for (let k = 0; k < tokens.length; k++) {
    const t = tokens[k];
    const nextText = tokens[k + 1]?.text ?? "";
    if (/^[*+?]$/.test(nextText) || /^\{\d+(,\d*)?\}$/.test(nextText)) {
      const qDesc = describeQuantifier(nextText);
      merged.push({ text: t.text + nextText, desc: `${t.desc}, ${qDesc}` });
      k++;
      // possessive/lazy modifier '?'
      if (tokens[k + 1]?.text === "?") {
        merged[merged.length - 1].text += "?";
        merged[merged.length - 1].desc += " (lazy — matches as few as possible)";
        k++;
      }
      continue;
    }
    merged.push(t);
  }

  return merged;
}

export type MatchResult = {
  index: number;
  match: string;
  groups: string[];
};

export function runMatch(
  pattern: string,
  flags: string,
  text: string
): { matches: MatchResult[]; error: string | null } {
  try {
    const safeFlags = flags.includes("g") ? flags : flags + "g";
    const re = new RegExp(pattern, safeFlags);
    const matches: MatchResult[] = [];
    let m: RegExpExecArray | null;
    let guard = 0;
    while ((m = re.exec(text)) !== null && guard < 1000) {
      matches.push({ index: m.index, match: m[0], groups: m.slice(1) as string[] });
      if (m[0] === "") re.lastIndex++;
      guard++;
    }
    return { matches, error: null };
  } catch (e) {
    return { matches: [], error: e instanceof Error ? e.message : "Invalid pattern" };
  }
}
