// חותמת: טקסט סביב עיגול כפול, סמל באמצע, ודיו של חותמת גומי (קצוות שחוקים, לא מושלם).
// craft.md §2 (אלמנט סוגר) ו-§3 (מיתוג), החלטה 2026-12-02: "חותמות איפה שאפשר".
// דוגמאות: "UMAMIYA TLV · REFINED CRAFT" עם קאנג'י, "BOUTIQUE WINERY · OR HAGANUZ" עם ענבים, סמל המוסד.
//
//   <Stamp text="מאיה רז · שפית פרטית · אש חיה · " center={<Seal size={40} />} size={140} rotate={-12} />
//   <Stamp text="TEL AVIV · EST 2024 · " center="衣類" color="#c8102e" spin />
//
// עברית על עיגול: הטקסט רץ עם כיוון השעון, וזה נקרא נכון. בודקים בעין, כי גופנים מסוימים מתהפכים.
// spin: מסתובבת לאט (40s), נעצרת ב-reduced-motion. אלמנט דקורטיבי: aria-hidden.
import { useId, type CSSProperties, type ReactNode } from "react";

type Props = {
  text: string;
  center?: ReactNode;
  size?: number;
  color?: string;
  rotate?: number;
  spin?: boolean;
  worn?: boolean;
  fontSize?: number;
  /** circle (default) or a vertical oval, like a butcher's or a dairy's stamp */
  shape?: "circle" | "oval";
  className?: string;
  style?: CSSProperties;
};

export default function Stamp({ text, center, size = 140, color = "currentColor", rotate = -8, spin = false, worn = true, fontSize = 11, shape = "circle", className, style }: Props) {
  const id = useId().replace(/:/g, "");
  const oval = shape === "oval";
  // the shape lives in a 100 x H box; the text runs on an ellipse between the two rings
  const H = oval ? 140 : 100;
  const rx = 41, ry = oval ? 61 : 41;
  const circ = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry))); // Ramanujan
  const reps = Math.max(1, Math.round(circ / (text.length * fontSize * 0.55)));
  const cy = H / 2;
  const w = size, h = size * (H / 100);
  return (
    <span aria-hidden="true" className={className} style={{ display: "inline-grid", placeItems: "center", width: w, height: h, color, rotate: `${rotate}deg`, ...style }}>
      <svg viewBox={`0 0 100 ${H}`} width={w} height={h} style={{ gridArea: "1/1", overflow: "visible" }} className={spin && !oval ? "stamp-spin" : undefined}>
        <defs>
          <path id={`p${id}`} d={`M50,${cy} m-${rx},0 a${rx},${ry} 0 1,1 ${rx * 2},0 a${rx},${ry} 0 1,1 -${rx * 2},0`} />
          {worn && (
            <filter id={`w${id}`} x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="0.9" result="d" />
              <feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" seed="3" result="speck" />
              <feColorMatrix in="speck" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 1.55" result="holes" />
              <feComposite in="d" in2="holes" operator="in" />
            </filter>
          )}
        </defs>
        <g filter={worn ? `url(#w${id})` : undefined} fill="none" stroke="currentColor">
          <ellipse cx="50" cy={cy} rx="48" ry={oval ? 68 : 48} strokeWidth="1.6" />
          <ellipse cx="50" cy={cy} rx="34" ry={oval ? 54 : 34} strokeWidth="0.8" />
          <text fill="currentColor" stroke="none" fontSize={fontSize * 0.62} fontWeight={700} letterSpacing="0.6" style={{ fontFamily: "inherit" }}>
            <textPath href={`#p${id}`} startOffset="0">
              {text.repeat(reps)}
            </textPath>
          </text>
        </g>
      </svg>
      {center && <span style={{ gridArea: "1/1", display: "grid", placeItems: "center", filter: worn ? `url(#w${id})` : undefined }}>{center}</span>}
    </span>
  );
}

/* globals.css:
@keyframes stamp-spin { to { rotate: 360deg; } }
.stamp-spin { animation: stamp-spin 40s linear infinite; transform-origin: 50% 50%; }
@media (prefers-reduced-motion: reduce) { .stamp-spin { animation: none; } }
*/
