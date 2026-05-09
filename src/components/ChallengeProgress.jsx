// ─── Illustrated progress components ───────────────────────────────────────
// Each challenge gets a unique SVG scene. Progress (0–100) drives animation.

// ── 1. MOUNTAIN — climber ascends slope to summit ──────────────────────────
export function MountainProgress({ pct = 0, current = '', target = '' }) {
  const p = Math.min(100, Math.max(0, pct));
  const cx = 28 + (92 * p / 100);
  const cy = 82 - (70 * p / 100);

  return (
    <div className="illus-wrap">
      <svg viewBox="0 0 280 95" style={{ width: '100%', display: 'block', borderRadius: 12 }}>
        <rect width="280" height="95" fill="#ddeeff" rx="12" />
        <circle cx="250" cy="17" r="13" fill="#fff9c4" opacity="0.85" />
        <circle cx="250" cy="17" r="9"  fill="#ffe082" />

        {/* Clouds */}
        <ellipse cx="62"  cy="22" rx="15" ry="6"  fill="white" opacity="0.75" />
        <ellipse cx="75"  cy="19" rx="10" ry="7"  fill="white" opacity="0.75" />
        <ellipse cx="51"  cy="20" rx="8"  ry="5"  fill="white" opacity="0.75" />
        <ellipse cx="190" cy="26" rx="11" ry="5"  fill="white" opacity="0.5"  />
        <ellipse cx="201" cy="23" rx="8"  ry="5"  fill="white" opacity="0.5"  />

        {/* Background mountain */}
        <polygon points="155,90 228,32 300,90" fill="#90a4ae" opacity="0.45" />
        <polygon points="214,48 228,32 242,48"  fill="#eceff1" opacity="0.65" />

        {/* Main mountain */}
        <polygon points="20,92 120,12 220,92" fill="#546e7a" />
        <polygon points="105,37 120,12 135,37" fill="#eceff1" />

        {/* Ground */}
        <rect x="0" y="89" width="280" height="6" fill="#66bb6a" />

        {/* Trees at base */}
        <polygon points="6,89  13,73 20,89" fill="#2e7d32" />
        <polygon points="14,89 21,76 28,89" fill="#388e3c" />
        <polygon points="200,89 207,74 214,89" fill="#2e7d32" />
        <polygon points="209,89 215,78 221,89" fill="#388e3c" />

        {/* Dotted path up slope */}
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={28 + 92 * (i / 11)} cy={82 - 70 * (i / 11)} r="1.8" fill="white" opacity="0.5" />
        ))}

        {/* Milestone flags */}
        {[33, 66].map((ms) => {
          if (p < ms) return null;
          const fx = 28 + (92 * ms) / 100;
          const fy = 82 - (70 * ms) / 100;
          return (
            <g key={ms}>
              <line x1={fx} y1={fy} x2={fx} y2={fy - 11} stroke="#ff9800" strokeWidth="1.5" strokeLinecap="round" />
              <polygon points={`${fx},${fy - 11} ${fx + 7},${fy - 8} ${fx},${fy - 5}`} fill="#ff9800" />
            </g>
          );
        })}

        {/* Summit flag */}
        <line x1="120" y1="12" x2="120" y2="0" stroke="#e53935" strokeWidth="1.5" strokeLinecap="round" />
        <polygon points="120,0 130,3 120,7" fill="#e53935" />

        {/* Climber */}
        <g transform={`translate(${cx},${cy})`}>
          <circle cy="-11" r="3.8" fill="#ff7043" />
          <line x1="0"  y1="-7" x2="0"   y2="-1" stroke="#ff7043" strokeWidth="4"   strokeLinecap="round" />
          <line x1="-2" y1="-5" x2="-8"  y2="-2" stroke="#ff7043" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="-8" y1="-2" x2="-10" y2="4"  stroke="#ff7043" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="2"  y1="-5" x2="8"   y2="-7" stroke="#ff7043" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="-1" y1="-1" x2="-4"  y2="5"  stroke="#ff7043" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="1"  y1="-1" x2="4"   y2="4"  stroke="#ff7043" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
      <div className="illus-meta">
        <span className="illus-current">{current}</span>
        <span className="illus-target">{target}</span>
      </div>
    </div>
  );
}

// ── 2. RUNNER — figure runs along a winding trail ──────────────────────────
export function RunnerProgress({ pct = 0, current = '', target = '' }) {
  const p = Math.min(100, Math.max(0, pct));
  const rx = 18 + (234 * p / 100);

  return (
    <div className="illus-wrap">
      <svg viewBox="0 0 280 82" style={{ width: '100%', display: 'block', borderRadius: 12 }}>
        <rect width="280" height="82" fill="#e8f5e9" rx="12" />
        <circle cx="256" cy="16" r="10" fill="#ffe082" />

        {/* Clouds */}
        <ellipse cx="108" cy="16" rx="15" ry="6"  fill="white" opacity="0.75" />
        <ellipse cx="121" cy="13" rx="10" ry="6"  fill="white" opacity="0.75" />
        <ellipse cx="97"  cy="14" rx="7"  ry="5"  fill="white" opacity="0.75" />

        {/* Hills */}
        <ellipse cx="70"  cy="68" rx="85" ry="26" fill="#c8e6c9" />
        <ellipse cx="210" cy="72" rx="95" ry="22" fill="#a5d6a7" />
        <rect x="0" y="72" width="280" height="10" fill="#4caf50" />

        {/* Track */}
        <path d="M10,69 Q70,59 140,66 Q200,73 270,66" stroke="#81c784" strokeWidth="2.5" fill="none" strokeDasharray="6,4" />

        {/* Trees */}
        <polygon points="16,72  22,57 28,72" fill="#2e7d32" />
        <polygon points="23,72  29,60 35,72" fill="#388e3c" />
        <polygon points="233,72 239,57 245,72" fill="#2e7d32" />
        <polygon points="241,72 247,60 253,72" fill="#388e3c" />

        {/* Finish flag */}
        <line x1="262" y1="65" x2="262" y2="52" stroke="#555" strokeWidth="1.5" strokeLinecap="round" />
        <polygon points="262,52 272,55 262,59" fill="#f44336" />

        {/* Quarter markers */}
        {[25, 50, 75].map((ms) => (
          <circle
            key={ms}
            cx={18 + (234 * ms) / 100}
            cy={67}
            r="3"
            fill={p >= ms ? '#ff9800' : '#c8e6c9'}
            stroke="white"
            strokeWidth="1"
          />
        ))}

        {/* Runner */}
        <g transform={`translate(${rx}, 64)`}>
          <circle cy="-16" r="3.8" fill="#1565c0" />
          <line x1="0"  y1="-12" x2="0"  y2="-5"  stroke="#1565c0" strokeWidth="4"   strokeLinecap="round" />
          <line x1="-1" y1="-10" x2="-6" y2="-14" stroke="#1565c0" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="1"  y1="-10" x2="6"  y2="-7"  stroke="#1565c0" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="-1" y1="-5"  x2="-5" y2="0"   stroke="#1565c0" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="1"  y1="-5"  x2="4"  y2="-1"  stroke="#1565c0" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
      <div className="illus-meta">
        <span className="illus-current">{current}</span>
        <span className="illus-target">{target}</span>
      </div>
    </div>
  );
}

// ── 3. GARDEN — plants grow taller as progress increases ───────────────────
export function GardenProgress({ pct = 0, current = '', target = '' }) {
  const p = Math.min(100, Math.max(0, pct));

  const plants = [
    { x: 38,  maxH: 34, delay: 0  },
    { x: 78,  maxH: 44, delay: 18 },
    { x: 120, maxH: 54, delay: 35 },
    { x: 162, maxH: 44, delay: 55 },
    { x: 202, maxH: 34, delay: 72 },
  ];

  return (
    <div className="illus-wrap">
      <svg viewBox="0 0 260 88" style={{ width: '100%', display: 'block', borderRadius: 12 }}>
        <rect width="260" height="88" fill="#f1f8e9" rx="12" />
        <circle cx="238" cy="17" r="10" fill="#ffe082" />

        {/* Clouds */}
        <ellipse cx="68"  cy="17" rx="16" ry="6"  fill="white" opacity="0.8" />
        <ellipse cx="81"  cy="14" rx="10" ry="6"  fill="white" opacity="0.8" />
        <ellipse cx="57"  cy="15" rx="7"  ry="5"  fill="white" opacity="0.8" />

        {/* Soil */}
        <rect x="0" y="73" width="260" height="15" fill="#795548" />
        <rect x="0" y="76" width="260" height="12" fill="#6d4c41" />
        {[22, 60, 100, 140, 180, 220].map((sx) => (
          <ellipse key={sx} cx={sx} cy="79" rx="9" ry="2.5" fill="#5d4037" opacity="0.45" />
        ))}

        {/* Plants */}
        {plants.map((plant, i) => {
          const range = 100 - plant.delay;
          const local = range > 0 ? Math.min(1, Math.max(0, (p - plant.delay) / range)) : 0;
          const stemH = plant.maxH * local;
          const lw    = 9 * local;
          return (
            <g key={i} transform={`translate(${plant.x}, 73)`}>
              {stemH > 0 && (
                <line x1="0" y1="0" x2="0" y2={-stemH} stroke="#4caf50" strokeWidth="2.5" strokeLinecap="round" />
              )}
              {stemH > 8 && (
                <ellipse
                  cx={-lw} cy={-stemH * 0.35} rx={lw} ry={lw * 0.45}
                  fill="#66bb6a" transform={`rotate(-30 ${-lw} ${-stemH * 0.35})`}
                />
              )}
              {stemH > 18 && (
                <ellipse
                  cx={lw} cy={-stemH * 0.62} rx={lw} ry={lw * 0.45}
                  fill="#81c784" transform={`rotate(30 ${lw} ${-stemH * 0.62})`}
                />
              )}
              {stemH > 26 && (
                <>
                  <circle cy={-stemH - 5} r={lw * 0.85} fill="#a5d6a7" />
                  <circle cy={-stemH - 5} r={lw * 0.45} fill="#c8e6c9" />
                </>
              )}
            </g>
          );
        })}
      </svg>
      <div className="illus-meta">
        <span className="illus-current">{current}</span>
        <span className="illus-target">{target}</span>
      </div>
    </div>
  );
}

// ── 4. WATER GLASS — glass fills up with water ─────────────────────────────
export function WaterProgress({ pct = 0, current = '', target = '' }) {
  const p   = Math.min(100, Math.max(0, pct));
  const gx  = 115; // glass left x
  const gy  = 18;  // glass top y
  const gw  = 50;  // glass width
  const gh  = 54;  // glass height
  const gb  = gy + gh; // glass bottom y = 72

  const waterH = gh * p / 100;
  const waterY = gb - waterH;

  // 6 floating droplets
  const drops = [
    { x: 38,  y: 28 }, { x: 60,  y: 18 },
    { x: 200, y: 22 }, { x: 228, y: 35 },
    { x: 72,  y: 52 }, { x: 215, y: 55 },
  ];

  return (
    <div className="illus-wrap">
      <svg viewBox="0 0 280 88" style={{ width: '100%', display: 'block', borderRadius: 12 }}>
        <rect width="280" height="88" fill="#e3f2fd" rx="12" />
        <circle cx="250" cy="16" r="10" fill="#ffe082" />

        {/* Decorative droplets */}
        {drops.map((d, i) => (
          <g key={i} opacity={p > i * 16 ? 0.85 : 0.18}>
            <ellipse cx={d.x} cy={d.y + 2}  rx="4.5" ry="6" fill="#64b5f6" />
            <ellipse cx={d.x} cy={d.y - 3} rx="2"   ry="1.5" fill="#90caf9" />
          </g>
        ))}

        {/* Glass background (empty) */}
        <rect x={gx} y={gy} width={gw} height={gh} fill="white" opacity="0.35" rx="5" />

        {/* Water fill */}
        {waterH > 0 && (
          <rect
            x={gx + 2}
            y={waterY}
            width={gw - 4}
            height={waterH}
            fill="#42a5f5"
            opacity="0.82"
            rx="3"
          />
        )}

        {/* Wave on water surface */}
        {waterH > 5 && (
          <path
            d={`M${gx + 2},${waterY + 3} Q${gx + gw / 4},${waterY - 2} ${gx + gw / 2},${waterY + 3} Q${gx + 3 * gw / 4},${waterY + 8} ${gx + gw - 2},${waterY + 3}`}
            fill="none"
            stroke="#64b5f6"
            strokeWidth="2"
            strokeLinecap="round"
          />
        )}

        {/* Glass outline */}
        <rect x={gx} y={gy} width={gw} height={gh} fill="none" stroke="#90caf9" strokeWidth="2.5" rx="5" />

        {/* Glass rim */}
        <line x1={gx - 4} y1={gy + 2} x2={gx + gw + 4} y2={gy + 2} stroke="#90caf9" strokeWidth="2" strokeLinecap="round" />

        {/* Tick marks */}
        {[25, 50, 75].map((tick) => {
          const ty = gb - gh * tick / 100;
          return <line key={tick} x1={gx + gw} y1={ty} x2={gx + gw + 7} y2={ty} stroke="#90caf9" strokeWidth="1.5" strokeLinecap="round" />;
        })}

        {/* % inside glass */}
        <text
          x={gx + gw / 2}
          y={gb - 7}
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill={p > 55 ? 'white' : '#1976d2'}
        >
          {p}%
        </text>

        {/* Straw */}
        <line x1={gx + gw - 8} y1={gy - 10} x2={gx + gw - 10} y2={gb} stroke="#ef9a9a" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div className="illus-meta">
        <span className="illus-current">{current}</span>
        <span className="illus-target">{target}</span>
      </div>
    </div>
  );
}

// ── 5. MOON — crescent grows to full moon as progress increases ─────────────
export function MoonProgress({ pct = 0, current = '', target = '' }) {
  const p  = Math.min(100, Math.max(0, pct));
  const cx = 140;
  const cy = 42;
  const r  = 28;

  // Shadow circle starts overlapping moon (p=0 = new moon), retreats to full moon (p=100)
  // shadowCX: at p=0 coincides with moon center → full dark; at p=100 → 2r away → full light
  const shadowCX = cx - r * 2 * (1 - p / 100);

  const stars = [
    { x: 38,  y: 18, r: 2   }, { x: 65,  y: 10, r: 1.5 },
    { x: 215, y: 13, r: 2   }, { x: 245, y: 24, r: 1.5 },
    { x: 28,  y: 52, r: 1   }, { x: 258, y: 48, r: 1.5 },
    { x: 78,  y: 62, r: 1   }, { x: 200, y: 58, r: 1   },
  ];

  return (
    <div className="illus-wrap">
      <svg viewBox="0 0 280 88" style={{ width: '100%', display: 'block', borderRadius: 12 }}>
        <rect width="280" height="88" fill="#1a237e" rx="12" />

        {/* Stars */}
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="white" opacity={p > i * 12 ? 0.9 : 0.15} />
        ))}

        {/* Moon glow rings */}
        <circle cx={cx} cy={cy} r={r + 12} fill="#fff9c4" opacity={0.05 + 0.1 * (p / 100)} />
        <circle cx={cx} cy={cy} r={r + 6}  fill="#fff9c4" opacity={0.07 + 0.1 * (p / 100)} />

        {/* Moon (light) */}
        <circle cx={cx} cy={cy} r={r} fill="#fff9c4" />

        {/* Shadow crescent — retreats as p increases */}
        <circle cx={shadowCX} cy={cy} r={r * 0.97} fill="#1a237e" />

        {/* Craters (appear as moon reveals) */}
        {p > 45 && <circle cx={cx - 8} cy={cy - 5} r="4"   fill="#fff176" opacity="0.35" />}
        {p > 65 && <circle cx={cx + 9} cy={cy + 8} r="3"   fill="#fff176" opacity="0.28" />}
        {p > 82 && <circle cx={cx - 3} cy={cy + 11} r="2.5" fill="#fff176" opacity="0.32" />}

        {/* Meditating silhouette */}
        <g transform="translate(140, 79)" opacity="0.7">
          <ellipse cx="0" cy="0"   rx="15" ry="5"  fill="#283593" />
          <circle  cx="0" cy="-13" r="5"   fill="#283593" />
          <line x1="-15" y1="-2" x2="15" y2="-2" stroke="#283593" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Horizon glow */}
        <rect x="0" y="80" width="280" height="8" fill="#283593" rx="0" />
        <ellipse cx="140" cy="80" rx="80" ry="6" fill="#303f9f" opacity="0.6" />
      </svg>
      <div className="illus-meta" style={{ color: 'var(--text)' }}>
        <span className="illus-current">{current}</span>
        <span className="illus-target">{target}</span>
      </div>
    </div>
  );
}

// ── Illustration picker for today's challenge card ─────────────────────────
const ILLUS_BY_ID = {
  water:      (p) => <WaterProgress    pct={p} />,
  jog:        (p) => <RunnerProgress   pct={p} />,
  meditation: (p) => <MoonProgress     pct={p} />,
  veggies:    (p) => <GardenProgress   pct={p} />,
  mountain:   (p) => <MountainProgress pct={p} />,
};

export function ChallengeIllus({ id, done }) {
  const fn = ILLUS_BY_ID[id] || ILLUS_BY_ID.jog;
  return fn(done ? 100 : 0);
}
