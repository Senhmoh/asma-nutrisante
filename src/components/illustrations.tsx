import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

/** Les trois points du logo, repris comme signature graphique. */
export function TroisPoints(props: Props) {
  return (
    <svg viewBox="0 0 104 48" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="21" cy="27" r="21" />
      <circle cx="62" cy="16" r="15" />
      <circle cx="93" cy="30" r="11" />
    </svg>
  );
}

/** Rameau feuillu, dans l'esprit de la feuille du logo. */
export function Rameau(props: Props) {
  const leaf = "M60 0c22-2 34-16 36-34-20 2-32 14-36 34Z";
  const leafLeft = "M60 0C38-2 26-16 24-34c20 2 32 14 36 34Z";
  const leaves = [
    { y: 142, scale: 1, left: false },
    { y: 124, scale: 1, left: true },
    { y: 102, scale: 0.92, left: false },
    { y: 84, scale: 0.86, left: true },
    { y: 64, scale: 0.74, left: false },
    { y: 48, scale: 0.64, left: true },
  ];
  return (
    <svg viewBox="0 0 120 170" fill="none" aria-hidden="true" {...props}>
      <path
        d="M60 166C57 120 63 70 60 22"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g fill="currentColor">
        {leaves.map(({ y, scale, left }) => (
          <path
            key={y}
            d={left ? leafLeft : leaf}
            transform={`translate(${60 - 60 * scale} ${y}) scale(${scale})`}
          />
        ))}
        <path d="M60 30c-9-9-9-20 0-29 9 9 9 20 0 29Z" />
      </g>
    </svg>
  );
}

/** Glyphe Instagram (carré arrondi, objectif, point), au trait. */
export function GlypheInstagram(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5.2" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.25" fill="currentColor" />
    </svg>
  );
}
