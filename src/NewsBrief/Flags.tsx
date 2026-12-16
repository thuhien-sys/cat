import React from "react";

export type FlagCode = "vn" | "us";

/** Simple flag discs: Viet Nam's gold star on red, and stars and stripes for the United States. */
const Star: React.FC<{ x: number; y: number; r: number; color: string }> = ({ x, y, r, color }) => {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.42 : r;
    return `${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}`;
  }).join(" ");
  return <polygon points={points} fill={color} />;
};

export const FlagDisc: React.FC<{ country: FlagCode; size: number }> = ({ country, size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ borderRadius: "50%", boxShadow: "0 8px 22px rgba(0,0,0,0.45)" }}>
    <defs>
      <clipPath id={`disc-${country}`}>
        <circle cx={50} cy={50} r={50} />
      </clipPath>
    </defs>
    <g clipPath={`url(#disc-${country})`}>
      {country === "vn" ? (
        <>
          <rect width={100} height={100} fill="#da251d" />
          <Star x={50} y={53} r={30} color="#ffcd00" />
        </>
      ) : (
        <>
          {Array.from({ length: 13 }, (_, i) => (
            <rect key={i} y={(i * 100) / 13} width={100} height={100 / 13 + 0.5} fill={i % 2 ? "#ffffff" : "#b22234"} />
          ))}
          <rect width={52} height={54} fill="#3c3b6e" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => <Star key={`${r}-${c}`} x={12 + c * 14 + (r % 2) * 5} y={12 + r * 15} r={5} color="#ffffff" />),
          )}
        </>
      )}
    </g>
    <circle cx={50} cy={50} r={48.5} fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth={3} />
  </svg>
);
