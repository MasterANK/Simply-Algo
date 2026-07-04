export function CronIcon({ color }: { color: string }) {
  const cells = Array.from({ length: 28 });
  const filled = new Set([3, 10, 17, 24, 6]);
  return (
    <svg viewBox="0 0 120 100" className="w-full h-full">
      {cells.map((_, i) => {
        const col = i % 7;
        const row = Math.floor(i / 7);
        const x = 4 + col * 16;
        const y = 4 + row * 22;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={13}
            height={18}
            rx={2}
            fill={filled.has(i) ? color : "none"}
            stroke={color}
            strokeOpacity={filled.has(i) ? 0 : 0.35}
            strokeWidth={1}
          />
        );
      })}
    </svg>
  );
}

export function BitwiseIcon({ color }: { color: string }) {
  const bitsA = [1, 0, 1, 1, 0, 0, 1, 0];
  const bitsB = [0, 1, 1, 0, 0, 1, 1, 0];
  const rows = [bitsA, bitsB, bitsA.map((b, i) => b & bitsB[i])];
  return (
    <svg viewBox="0 0 120 100" className="w-full h-full">
      {rows.map((row, r) =>
        row.map((bit, c) => (
          <rect
            key={`${r}-${c}`}
            x={4 + c * 14}
            y={10 + r * 26}
            width={11}
            height={20}
            rx={2}
            fill={bit ? color : "none"}
            stroke={color}
            strokeOpacity={bit ? 0 : 0.35}
            strokeWidth={1}
          />
        ))
      )}
    </svg>
  );
}

export function BigOIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 120 100" className="w-full h-full">
      <line
        x1="8"
        y1="90"
        x2="112"
        y2="90"
        stroke={color}
        strokeOpacity="0.35"
      />
      <line
        x1="8"
        y1="10"
        x2="8"
        y2="90"
        stroke={color}
        strokeOpacity="0.35"
      />
      <path
        d="M8,88 Q40,86 112,80"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeOpacity="0.5"
      />
      <path
        d="M8,88 Q60,70 112,20"
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
      <path
        d="M8,88 C 30,88 40,10 45,10 L 112,10"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeOpacity="0.75"
        strokeDasharray="3 3"
      />
    </svg>
  );
}

export function RegexIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 120 100" className="w-full h-full font-mono">
      <rect
        x="10"
        y="30"
        width="26"
        height="20"
        rx="3"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
      />
      <rect
        x="46"
        y="30"
        width="64"
        height="20"
        rx="3"
        fill="none"
        stroke={color}
        strokeOpacity="0.35"
      />
      <rect
        x="70"
        y="30"
        width="18"
        height="20"
        rx="3"
        fill={color}
        fillOpacity="0.35"
        stroke={color}
      />
      <text
        x="60"
        y="72"
        textAnchor="middle"
        fontSize="11"
        fill={color}
        fillOpacity="0.7"
      >
        {"^[a-z]+$"}
      </text>
    </svg>
  );
}
