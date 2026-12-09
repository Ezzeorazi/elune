// Decorative Christmas SVGs (server-safe; animation via CSS classes in globals.css).

export function Bauble({ color = "#C7AA7A", size = 34 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 40 50" aria-hidden>
      <rect x="15" y="2" width="10" height="7" rx="1.5" fill="#C7AA7A" />
      <circle cx="20" cy="30" r="18" fill={color} />
      <ellipse cx="13" cy="23" rx="4" ry="6" fill="#fff" fillOpacity="0.35" transform="rotate(-25 13 23)" />
      <path d="M4 30 Q20 38 36 30" stroke="#fff" strokeOpacity="0.4" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function Star({ size = 22, color = "#C7AA7A" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path
        d="M12 1.5l2.6 6.9 7.4.4-5.8 4.6 2 7.1L12 16.4l-6.2 4.1 2-7.1L2 8.8l7.4-.4z"
        fill={color}
      />
    </svg>
  );
}

export function Snowflake({ size = 26, color = "#C7AA7A" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round">
      {[0, 60, 120].map((r) => (
        <g key={r} transform={`rotate(${r} 12 12)`}>
          <line x1="12" y1="1.5" x2="12" y2="22.5" />
          <path d="M9.5 4l2.5 2.5L14.5 4M9.5 20l2.5-2.5 2.5 2.5" />
        </g>
      ))}
    </svg>
  );
}

// Baubles hanging on strings from the top edge of a section, gently swinging.
const HANGING = [
  { left: "4%", len: 70, color: "#A63D40", size: 30, delay: "0s" },
  { left: "11%", len: 120, color: "#C7AA7A", size: 38, delay: "0.6s" },
  { left: "18%", len: 50, color: "#7E9B78", size: 24, delay: "1.2s" },
  { left: "82%", len: 60, color: "#7E9B78", size: 26, delay: "0.3s" },
  { left: "89%", len: 130, color: "#A63D40", size: 36, delay: "0.9s" },
  { left: "95%", len: 80, color: "#C7AA7A", size: 30, delay: "1.5s" },
];

export function HangingOrnaments({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 top-0 h-60 ${className}`}>
      {HANGING.map((o, i) => (
        <div
          key={i}
          className={`xmas-swing absolute top-0 flex flex-col items-center ${i % 3 === 2 ? "hidden sm:flex" : ""}`}
          style={{ left: o.left, animationDelay: o.delay }}
        >
          <div className="w-px bg-taupe/40" style={{ height: o.len }} />
          <Bauble color={o.color} size={o.size} />
        </div>
      ))}
    </div>
  );
}

// Stars and snowflakes floating softly in a section background.
const FLOATING = [
  { top: "8%", left: "6%", kind: "star", size: 18, delay: "0s" },
  { top: "22%", left: "92%", kind: "flake", size: 28, delay: "1s" },
  { top: "48%", left: "3%", kind: "flake", size: 22, delay: "2s" },
  { top: "64%", left: "95%", kind: "star", size: 16, delay: "0.5s" },
  { top: "84%", left: "8%", kind: "star", size: 20, delay: "1.6s" },
  { top: "12%", left: "70%", kind: "star", size: 12, delay: "2.4s" },
  { top: "90%", left: "80%", kind: "flake", size: 24, delay: "3s" },
  { top: "36%", left: "50%", kind: "star", size: 10, delay: "1.2s" },
];

export function FloatingOrnaments({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {FLOATING.map((o, i) => (
        <div
          key={i}
          className="xmas-float absolute opacity-60"
          style={{ top: o.top, left: o.left, animationDelay: o.delay }}
        >
          {o.kind === "star" ? (
            <span className="xmas-bulb inline-block" style={{ animationDelay: o.delay }}>
              <Star size={o.size} />
            </span>
          ) : (
            <span className="xmas-spin-slow inline-block">
              <Snowflake size={o.size} />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
