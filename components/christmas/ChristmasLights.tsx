// Twinkling string of lights hanging along a wavy wire. Pure SVG + CSS (server-safe).
const COLORS = ["#C7AA7A", "#A63D40", "#7E9B78", "#F3E3C3", "#C7AA7A", "#A63D40", "#7E9B78"];

export default function ChristmasLights({
  count = 28,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  const width = 1200;
  const step = width / count;
  const wire = Array.from({ length: count }, (_, i) => {
    const x0 = i * step;
    return `Q ${x0 + step / 2} 26 ${x0 + step} 6`;
  }).join(" ");

  return (
    <div aria-hidden className={`pointer-events-none w-full overflow-hidden ${className}`}>
      <svg viewBox={`0 0 ${width} 48`} preserveAspectRatio="none" className="w-full h-10 md:h-12">
        <path d={`M 0 6 ${wire}`} fill="none" stroke="#6F6963" strokeOpacity="0.45" strokeWidth="1.2" />
        {Array.from({ length: count }, (_, i) => {
          const cx = i * step + step / 2;
          const color = COLORS[i % COLORS.length];
          return (
            <g key={i}>
              <rect x={cx - 2.5} y={14} width={5} height={4} rx={1} fill="#6F6963" fillOpacity="0.6" />
              <ellipse
                className="xmas-bulb"
                style={{ animationDelay: `${(i * 0.37) % 1.8}s`, filter: `drop-shadow(0 0 5px ${color})` }}
                cx={cx}
                cy={25}
                rx={4.5}
                ry={7}
                fill={color}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
