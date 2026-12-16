import type { CSSProperties } from "react";

interface BlsMarkProps {
  monogramColor?: string;
  deviceColor?: string;
  accentColor?: string;
  showDevices?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Core geometric BLS vector mark derived directly from the owner's business-card emblem:
 * - Four-device precision outline (Desktop monitor, Laptop, Smartphone, Tablet)
 * - Slanted geometric BLS monogram with horizontal B-bar speed extension and angled L-S flow
 */
export function BlsMark({
  monogramColor = "#F4F6FA",
  deviceColor = "#F2C924",
  accentColor = "#0095D9",
  showDevices = true,
  className,
  style,
}: BlsMarkProps) {
  return (
    <svg
      viewBox={showDevices ? "0 0 220 132" : "0 48 220 78"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {showDevices && (
        <g
          stroke={deviceColor}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Rear Desktop Monitor */}
          <rect x="74" y="6" width="84" height="50" rx="2.5" />
          <line x1="74" y1="45" x2="158" y2="45" strokeOpacity="0.55" strokeWidth="1.8" />
          <path d="M108 56 L104 65 H128 L124 56" />
          <line x1="99" y1="65" x2="133" y2="65" />

          {/* Left Foreground Laptop (overlapping monitor lower-left) */}
          <rect
            x="38"
            y="28"
            width="58"
            height="36"
            rx="2"
            fill="#060911"
            fillOpacity="0.72"
          />
          <rect x="38" y="28" width="58" height="36" rx="2" />
          <path d="M31 64 H103 L100 69 H34 Z" fill="#060911" fillOpacity="0.72" />
          <path d="M31 64 H103 L100 69 H34 Z" />

          {/* Right Midground Tablet */}
          <rect
            x="146"
            y="31"
            width="30"
            height="38"
            rx="2.5"
            fill="#060911"
            fillOpacity="0.72"
          />
          <rect x="146" y="31" width="30" height="38" rx="2.5" />
          <circle cx="161" cy="65" r="1.2" fill={deviceColor} stroke="none" />

          {/* Right Foreground Smartphone */}
          <rect
            x="133"
            y="41"
            width="18"
            height="31"
            rx="2.5"
            fill="#060911"
            fillOpacity="0.88"
          />
          <rect x="133" y="41" width="18" height="31" rx="2.5" />
          <line x1="139" y1="45" x2="145" y2="45" strokeWidth="1.8" />
          <circle cx="142" cy="68.5" r="1.1" fill={deviceColor} stroke="none" />
        </g>
      )}

      {/* Slanted Geometric BLS Monogram */}
      <g fill={monogramColor}>
        {/* B — extended upper speed bar + rounded right chambers + crisp inner cuts */}
        <path d="M18 74 H82 C92 74 97 79 95 87 C93.5 93 88.5 96.5 80 97.5 C89.5 99 94.5 104 92.5 112.5 C90 122 80 127 66 127 H20 L25 105 H64 C69 105 72.5 102.5 73 99 C73.5 95.5 70 93.5 64 93.5 H12 L18 74 Z M41 107 L38.5 117.5 H63.5 C68.5 117.5 72 115.5 72.5 112 C73 108.5 69.5 107 64 107 H41 Z" />
        {/* L — diagonal stem flowing into angled foot */}
        <path d="M104 74 H122 L113.5 111 H142 L132 127 H91.5 L104 74 Z" />
        {/* S — matching slanted geometric ribbon with clean diagonal terminals */}
        <path d="M148 74 H204 L199 86.5 H161.5 C158.5 86.5 156.5 88 156 90.5 C155.5 93 157.5 94.5 161 94.5 H188 C199 94.5 204.5 100.5 202.5 110.5 C200.5 120.5 190 127 175.5 127 H135 L143.5 114.5 H176.5 C180.5 114.5 183 112.5 183.5 109.5 C184 106.5 181.5 105 177.5 105 H152.5 C141.5 105 136 98.5 138 89 C139.5 80 144.5 74 148 74 Z" />
      </g>

      {/* Subtle cobalt/cyan structural underline accent */}
      <path d="M18 130 H198" stroke={accentColor} strokeWidth="2" strokeOpacity="0.65" />
    </svg>
  );
}
