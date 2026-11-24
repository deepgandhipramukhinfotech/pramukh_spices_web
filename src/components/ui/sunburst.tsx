/**
 * Sunburst rays taken from the Pramukh logo, used as a brand backdrop.
 * Pure decoration: hidden from assistive tech.
 */
export function Sunburst({
  className = "",
  rays = 18,
  color = "currentColor",
}: {
  className?: string;
  rays?: number;
  color?: string;
}) {
  const step = 360 / rays;
  const half = step / 4;
  const r = 1000;
  const pt = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  };
  return (
    <svg viewBox="-1000 -1000 2000 2000" aria-hidden="true" className={className} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="pk-sun-fade">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="pk-sun-mask">
          <circle r="1000" fill="url(#pk-sun-fade)" />
        </mask>
      </defs>
      <g mask="url(#pk-sun-mask)" fill={color}>
        {Array.from({ length: rays }, (_, i) => {
          const c = i * step;
          return <polygon key={i} points={`0,0 ${pt(c - half)} ${pt(c + half)}`} />;
        })}
      </g>
    </svg>
  );
}
