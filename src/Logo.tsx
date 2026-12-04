// The Aviva sun, redrawn as a vector from the brand artwork (deck, image4): a terracotta half sun
// with 15 hand-drawn ochre rays. Coordinates follow the original 1020-wide drawing.

export const SUN = "#c77628";
export const RAY = "#ca972a";
export const COCOA = "#60453e";

// [x1, y1, x2, y2] for each ray, inner end first, left to right as in the artwork.
export const RAYS: [number, number, number, number][] = [
  [185, 470, 4, 463],
  [208, 445, 20, 378],
  [217, 380, 60, 293],
  [271, 316, 129, 190],
  [316, 272, 209, 107],
  [377, 238, 300, 42],
  [441, 203, 385, 8],
  [517, 183, 520, 6],
  [592, 203, 650, 20],
  [657, 240, 736, 64],
  [720, 275, 826, 133],
  [760, 320, 886, 209],
  [812, 385, 953, 325],
  [818, 453, 988, 405],
  [843, 481, 1015, 476],
];

// The half sun, with the slight irregularity of the hand-drawn original.
export const SUN_PATH =
  "M220 494C224 420 262 352 330 300C380 264 440 250 512 248C590 250 652 270 704 310C762 356 798 420 805 492C806 500 798 504 788 504L236 503C226 503 219 500 220 494Z";

export function Sun({ className = "", rays = true }: { className?: string; rays?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 1020 510" aria-hidden="true">
      {rays && (
        <g className="sun-rays" stroke={RAY} strokeWidth="11" strokeLinecap="round" fill="none">
          {RAYS.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} pathLength={1} />
          ))}
        </g>
      )}
      <path className="sun-disc" d={SUN_PATH} fill={SUN} />
    </svg>
  );
}

// Sun over the AVIVA wordmark. `tone` switches the wordmark to cream on dark backgrounds.
export function Logo({ className = "", tone = "cocoa" }: { className?: string; tone?: "cocoa" | "cream" }) {
  return (
    <span className={`logo logo-${tone} ${className}`} aria-label="Aviva">
      <Sun className="logo-sun" />
      <span className="logo-word">AVIVA</span>
    </span>
  );
}
