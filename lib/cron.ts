export type CronField = { values: Set<number>; raw: string };
export type ParsedCron = {
  minute: CronField;
  hour: CronField;
  dayOfMonth: CronField;
  month: CronField;
  dayOfWeek: CronField;
};

const RANGES: Record<keyof ParsedCron, [number, number]> = {
  minute: [0, 59],
  hour: [0, 23],
  dayOfMonth: [1, 31],
  month: [1, 12],
  dayOfWeek: [0, 6],
};

const MONTH_NAMES = [
  "jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec",
];
const DOW_NAMES = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

function normalize(raw: string, field: keyof ParsedCron): string {
  let s = raw.toLowerCase();
  if (field === "month") {
    MONTH_NAMES.forEach((name, i) => {
      s = s.replace(new RegExp(name, "g"), String(i + 1));
    });
  }
  if (field === "dayOfWeek") {
    DOW_NAMES.forEach((name, i) => {
      s = s.replace(new RegExp(name, "g"), String(i));
    });
  }
  return s;
}

function parseField(raw: string, field: keyof ParsedCron): CronField {
  const [min, max] = RANGES[field];
  const normalized = normalize(raw.trim(), field);
  const values = new Set<number>();

  for (const part of normalized.split(",")) {
    let step = 1;
    let rangePart = part;
    if (part.includes("/")) {
      const [r, s] = part.split("/");
      rangePart = r;
      step = parseInt(s, 10) || 1;
    }

    let start = min;
    let end = max;
    if (rangePart === "*") {
      // full range
    } else if (rangePart.includes("-")) {
      const [a, b] = rangePart.split("-").map((n) => parseInt(n, 10));
      start = a;
      end = b;
    } else {
      const n = parseInt(rangePart, 10);
      if (!Number.isNaN(n)) {
        start = n;
        end = n;
      }
    }

    for (let v = start; v <= end; v += step) {
      if (v >= min && v <= max) values.add(v);
    }
  }

  return { values, raw };
}

export function parseCron(expression: string): ParsedCron | null {
  const parts = expression.trim().split(/\s+/);
  if (parts.length !== 5) return null;
  const [m, h, dom, mon, dow] = parts;
  try {
    return {
      minute: parseField(m, "minute"),
      hour: parseField(h, "hour"),
      dayOfMonth: parseField(dom, "dayOfMonth"),
      month: parseField(mon, "month"),
      dayOfWeek: parseField(dow, "dayOfWeek"),
    };
  } catch {
    return null;
  }
}

/** Brute-force forward search for the next N matching times, capped to avoid runaway loops. */
export function nextRuns(
  cron: ParsedCron,
  from: Date,
  count: number,
  maxMinutesToScan = 60 * 24 * 366 * 2
): Date[] {
  const results: Date[] = [];
  const cursor = new Date(from);
  cursor.setSeconds(0, 0);
  cursor.setMinutes(cursor.getMinutes() + 1);

  let scanned = 0;
  while (results.length < count && scanned < maxMinutesToScan) {
    const minute = cursor.getMinutes();
    const hour = cursor.getHours();
    const dom = cursor.getDate();
    const month = cursor.getMonth() + 1;
    const dow = cursor.getDay();

    const domRestricted = cron.dayOfMonth.raw.trim() !== "*";
    const dowRestricted = cron.dayOfWeek.raw.trim() !== "*";
    // Standard cron OR-semantics when both day fields are restricted.
    const dayMatches =
      domRestricted && dowRestricted
        ? cron.dayOfMonth.values.has(dom) || cron.dayOfWeek.values.has(dow)
        : cron.dayOfMonth.values.has(dom) && cron.dayOfWeek.values.has(dow);

    if (
      cron.minute.values.has(minute) &&
      cron.hour.values.has(hour) &&
      cron.month.values.has(month) &&
      dayMatches
    ) {
      results.push(new Date(cursor));
    }

    cursor.setMinutes(cursor.getMinutes() + 1);
    scanned++;
  }

  return results;
}

export function describeCron(cron: ParsedCron): string {
  const isFull = (f: CronField, field: keyof ParsedCron) =>
    f.values.size === RANGES[field][1] - RANGES[field][0] + 1;

  if (
    isFull(cron.minute, "minute") &&
    isFull(cron.hour, "hour") &&
    isFull(cron.dayOfMonth, "dayOfMonth") &&
    isFull(cron.month, "month") &&
    isFull(cron.dayOfWeek, "dayOfWeek")
  ) {
    return "Runs every minute.";
  }

  const minuteDesc = isFull(cron.minute, "minute")
    ? "every minute"
    : cron.minute.values.size === 1
    ? `at minute ${[...cron.minute.values][0]}`
    : `at minutes ${[...cron.minute.values].join(", ")}`;

  const hourDesc = isFull(cron.hour, "hour")
    ? "every hour"
    : cron.hour.values.size === 1
    ? `during hour ${[...cron.hour.values][0]}`
    : `during hours ${[...cron.hour.values].join(", ")}`;

  const dayDesc = isFull(cron.dayOfMonth, "dayOfMonth")
    ? isFull(cron.dayOfWeek, "dayOfWeek")
      ? "every day"
      : `on ${[...cron.dayOfWeek.values]
          .map((d) => DOW_NAMES[d])
          .join(", ")}`
    : `on day(s) ${[...cron.dayOfMonth.values].join(", ")} of the month`;

  const monthDesc = isFull(cron.month, "month")
    ? "every month"
    : `in ${[...cron.month.values].map((m) => MONTH_NAMES[m - 1]).join(", ")}`;

  return `Runs ${minuteDesc}, ${hourDesc}, ${dayDesc}, ${monthDesc}.`;
}
