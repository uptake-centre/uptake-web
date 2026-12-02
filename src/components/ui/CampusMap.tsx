/*
  Hand-drawn campus map for the hero card, in place of the Google Maps embed.
  An illustration, not a survey: it shows the canal and bridge from Rampura,
  Aftabnagar's lettered blocks and the Main Road, with the pin on Block G.
  It always uses the light palette, also in dark mode, so it reads like a
  printed map; the tokens below pin the light values for this SVG only.
  The "Open in Google Maps" strip under it links to the real map.
*/

const COLS = [96, 168, 240, 312, 384];
const W = 62;

// Rows of blocks east of the canal, top to bottom. The Main Road runs between
// rows 2 and 3. Letters are illustrative; G is the campus block.
const ROWS: { y: number; h: number; letters: string[] }[] = [
  { y: 50, h: 44, letters: ["A", "B", "C", "D", ""] },
  { y: 102, h: 36, letters: ["", "", "", "", ""] },
  { y: 166, h: 40, letters: ["E", "F", "G", "H", ""] },
  { y: 214, h: 40, letters: ["J", "K", "", "L", ""] },
  { y: 262, h: 40, letters: ["", "", "", "", ""] },
];

const PARK = { col: 2, row: 3 };

// Light theme values from globals.css, scoped to the map.
const LIGHT = {
  "--page": "#fafafa",
  "--surface": "#ffffff",
  "--sunken": "#f2f3f2",
  "--ink": "#17191a",
  "--ink-soft": "#3f4447",
  "--ink-mute": "#63696d",
  "--line": "#e3e5e4",
  "--accent": "#0e8eb3",
  "--accent-soft": "#e3f6fb",
  "--accent-ink": "#0a6a8a",
} as React.CSSProperties;

export default function CampusMap({ label, className }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 400 290" role="img" aria-label={label} className={className} style={LIGHT} preserveAspectRatio="xMidYMid slice">
      <defs>
        <clipPath id="cm-clip">
          <rect width="400" height="290" />
        </clipPath>
        <filter id="cm-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#000" floodOpacity="0.18" />
        </filter>
      </defs>

      <g clipPath="url(#cm-clip)">
        {/* Ground */}
        <rect width="400" height="290" fill="var(--sunken)" />

        {/* Rampura, west of the canal */}
        <g fill="var(--surface)" stroke="var(--line)">
          <rect x="-10" y="12" width="38" height="52" rx="4" />
          <rect x="-10" y="72" width="44" height="64" rx="4" />
          <rect x="-10" y="170" width="44" height="54" rx="4" />
          <rect x="-10" y="232" width="50" height="70" rx="4" />
        </g>

        {/* Canal */}
        <path
          d="M52 -10 C 44 60, 70 110, 60 160 S 62 250, 80 300"
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.22"
          strokeWidth="24"
          strokeLinecap="round"
        />
        <path
          d="M52 -10 C 44 60, 70 110, 60 160 S 62 250, 80 300"
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="3 7"
        />

        {/* Banasree road along the top */}
        <path d="M70 32 L 410 26" stroke="var(--page)" strokeWidth="10" strokeLinecap="round" />
        <path d="M70 32 L 410 26" stroke="var(--line)" strokeWidth="1" strokeDasharray="4 6" />

        {/* Blocks */}
        <g>
          {ROWS.map((r, ri) =>
            COLS.map((x, ci) => {
              const park = ri === PARK.row && ci === PARK.col;
              const campus = r.letters[ci] === "G";
              return (
                <g key={`${ri}-${ci}`}>
                  <rect
                    x={x}
                    y={r.y}
                    width={W}
                    height={r.h}
                    rx="5"
                    fill={park ? "#7fbf8e" : campus ? "var(--accent-soft)" : "var(--surface)"}
                    fillOpacity={park ? 0.35 : 1}
                    stroke={campus ? "var(--accent)" : "var(--line)"}
                    strokeWidth={campus ? 1.5 : 1}
                  />
                  {r.letters[ci] ? (
                    <text
                      x={x + W - 8}
                      y={r.y + r.h - 8}
                      textAnchor="end"
                      fontSize="11"
                      fontWeight="700"
                      fill={campus ? "var(--accent-ink)" : "var(--ink-mute)"}
                      fillOpacity={campus ? 1 : 0.55}
                    >
                      {r.letters[ci]}
                    </text>
                  ) : null}
                  {park ? (
                    <g fill="#4f9a63" fillOpacity="0.55">
                      <circle cx={x + 16} cy={r.y + 14} r="6" />
                      <circle cx={x + 32} cy={r.y + 24} r="7" />
                      <circle cx={x + 48} cy={r.y + 13} r="5" />
                      <circle cx={x + 18} cy={r.y + 31} r="4.5" />
                    </g>
                  ) : null}
                </g>
              );
            }),
          )}
        </g>

        {/* Main Road, from the bridge east through Aftabnagar */}
        <path d="M30 152 L 410 152" stroke="var(--line)" strokeWidth="16" />
        <path d="M30 152 L 410 152" stroke="var(--surface)" strokeWidth="13" />
        <path d="M74 152 L 410 152" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="1.25" strokeDasharray="7 6" />

        {/* Bridge over the canal */}
        <rect x="46" y="142" width="28" height="20" rx="3" fill="var(--surface)" stroke="var(--ink-mute)" strokeOpacity="0.6" />
        <path d="M48 143 h24 M48 161 h24" stroke="var(--ink-mute)" strokeOpacity="0.6" strokeWidth="1.5" />

        {/* Labels */}
        <g fontWeight="600" fill="var(--ink-mute)">
          <text x="300" y="158.5" fontSize="9.5" letterSpacing="0.6">
            MAIN ROAD
          </text>
          <text x="40" y="282" fontSize="9" letterSpacing="1" transform="rotate(-72 40 282)">
            RAMPURA
          </text>
          <text x="330" y="20" fontSize="9" letterSpacing="1">
            BANASREE
          </text>
          <text x="108" y="128" fontSize="10.5" letterSpacing="1.6" fill="var(--ink-soft)" fontWeight="700">
            AFTABNAGAR
          </text>
        </g>

        {/* Compass */}
        <g transform="translate(372 70)">
          <circle r="13" fill="var(--surface)" stroke="var(--line)" />
          <path d="M0 -9 L 4 2 L 0 0 L -4 2 Z" fill="var(--accent)" />
          <text y="9.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--ink-mute)">
            N
          </text>
        </g>

        {/* Campus pin on Block G, at the Main Road */}
        <g transform="translate(266 168)">
          <ellipse cx="0" cy="2" rx="9" ry="3" fill="#000" fillOpacity="0.18" />
          <circle cx="0" cy="0" r="16" fill="var(--accent)" fillOpacity="0.16" className="motion-reduce:hidden">
            <animate attributeName="r" values="10;22;10" dur="2.6s" repeatCount="indefinite" />
            <animate attributeName="fill-opacity" values="0.28;0;0.28" dur="2.6s" repeatCount="indefinite" />
          </circle>
          <path
            d="M0 0 C -3 -8, -13 -15, -13 -26 A 13 13 0 1 1 13 -26 C 13 -15, 3 -8, 0 0 Z"
            fill="var(--accent)"
            stroke="var(--surface)"
            strokeWidth="2"
            filter="url(#cm-shadow)"
          />
          <circle cx="0" cy="-26" r="5" fill="var(--surface)" />
        </g>

        {/* Campus callout */}
        <g transform="translate(286 182)" filter="url(#cm-shadow)">
          <rect width="104" height="40" rx="10" fill="var(--surface)" stroke="var(--accent)" strokeOpacity="0.6" />
          <text x="10" y="17" fontSize="11" fontWeight="800" fill="var(--ink)">
            Uptake
          </text>
          <text x="10" y="31" fontSize="8.5" fontWeight="600" fill="var(--ink-mute)">
            House 13, Block G
          </text>
        </g>
      </g>
    </svg>
  );
}
