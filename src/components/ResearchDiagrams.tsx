import { ReactNode } from "react";

/* Schematic drawings of the ideas. They illustrate the text and are not results. */

const T = { fontSize: 15, fontWeight: 600, fill: "var(--ink)" } as const;

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 250" role="img" aria-label={label} className="w-full h-auto rounded-lg bg-[var(--tint)]">
      {children}
    </svg>
  );
}

const CAR =
  "M4 34 C4 26 8 24 16 23 L28 22 L40 8 C42 5 45 4 49 4 L80 4 C84 4 87 5 90 8 L102 22 L116 25 C122 26 124 29 124 34 L124 42 C124 45 122 46 119 46 L9 46 C6 46 4 45 4 42 Z";

const iso = (x: number, y: number, z: number): [number, number] => [(x - y) * 0.87, (x + y) * 0.42 - z];
const pts = (list: [number, number, number][]) => list.map((p) => iso(...p).map((n) => n.toFixed(1)).join(",")).join(" ");

/** Raw data block straight to a 3D image; the detection step is bypassed. */
export function ImagingDiagram() {
  const n = 6;
  const s = 72;
  const grid = [];
  for (let i = 0; i <= n; i++) {
    const k = (i * s) / n;
    grid.push(pts([[k, 0, s], [k, s, s], [k, s, 0]]), pts([[0, k, s], [s, k, s], [s, k, 0]]), pts([[0, s, k], [s, s, k], [s, 0, k]]));
  }
  const cells: [number, number, number][] = [[1, 5, 4], [2, 5, 2], [4, 5, 3], [3, 5, 5], [5, 5, 1]];
  // the car: side view with depth, drawn as measured points
  const L = 108;
  const W = 40;
  const roof = (x: number) => {
    if (x < 28) return 20 + x * 0.1;
    if (x < 44) return 23 + (x - 28) * 1.3;
    if (x < 80) return 44;
    if (x < 96) return 44 - (x - 80) * 1.2;
    return 25;
  };
  const side = (x: number, y: number, z: number): [number, number] => [x + y * 0.62, -z - y * 0.42];
  const cloud: [number, number][] = [];
  for (let x = 0; x <= L; x += 5.4) {
    for (let y = 10; y <= W; y += 10) cloud.push(side(x, y, roof(x)));
    for (let z = roof(x); z >= 6; z -= 5.4) {
      if (Math.hypot(x - 24, z - 6) > 12 && Math.hypot(x - 85, z - 6) > 12) cloud.push(side(x, 0, z));
    }
  }
  for (const y of [10, 20, 30, 40]) for (const z of [7, 13, 19]) cloud.push(side(L, y, z));
  for (const cx of [24, 85])
    for (let k = 0; k < 10; k++) cloud.push(side(cx + 7.5 * Math.cos((k * Math.PI) / 5), 0, 6 + 7.5 * Math.sin((k * Math.PI) / 5)));
  const plane = [side(-14, -12, -2), side(L + 10, -12, -2), side(L + 10, W + 8, -2), side(-14, W + 8, -2)];
  return (
    <Frame label="Raw radar data goes directly to a 3D image, without the usual detection step">
      <g transform="translate(88 92)">
        <polygon points={pts([[0, 0, s], [s, 0, s], [s, s, s], [0, s, s]])} fill="var(--bg)" />
        <polygon points={pts([[0, s, s], [s, s, s], [s, s, 0], [0, s, 0]])} fill="var(--bg)" />
        <polygon points={pts([[s, 0, s], [s, s, s], [s, s, 0], [s, 0, 0]])} fill="var(--line)" opacity="0.6" />
        {cells.map(([a, , c], i) => {
          const w = s / n;
          return (
            <polygon
              key={i}
              points={pts([[a * w, s, c * w], [(a + 1) * w, s, c * w], [(a + 1) * w, s, (c + 1) * w], [a * w, s, (c + 1) * w]])}
              fill="var(--mid)"
            />
          );
        })}
        {grid.map((g, i) => (
          <polyline key={i} points={g} fill="none" stroke="var(--accent)" strokeWidth="1" />
        ))}
      </g>
      <g fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M166 104 H204 M196 96 L204 104 L196 112" />
      </g>
      <g transform="translate(234 136)" fill="var(--accent)">
        <polygon points={plane.map((q) => q.map((n) => n.toFixed(1)).join(",")).join(" ")} fill="var(--bg)" stroke="var(--mid)" strokeWidth="1.2" />
        {cloud.map(([x, y], i) => (
          <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r="1.8" />
        ))}
      </g>
      <g>
        <path d="M108 172 V190 H148 M256 190 H302 V172" fill="none" stroke="var(--mid)" strokeWidth="1.5" strokeDasharray="4 5" />
        <rect x="148" y="174" width="108" height="32" rx="5" fill="none" stroke="var(--mid)" strokeWidth="1.5" strokeDasharray="4 5" />
        <text x="202" y="195" textAnchor="middle" fontSize="15" fill="var(--muted)" textDecoration="line-through">
          detection
        </text>
      </g>
      <text x="88" y="232" textAnchor="middle" {...T}>
        raw radar data
      </text>
      <text x="302" y="232" textAnchor="middle" {...T}>
        3D image
      </text>
    </Frame>
  );
}

function Street({ mode }: { mode: "photo" | "radar" }) {
  const radar = mode === "radar";
  const f = (o: number) => (radar ? { fill: "var(--accent)", fillOpacity: o } : { fill: "var(--bg)", stroke: "var(--accent)", strokeWidth: 1.5 });
  return (
    <g>
      <rect width="168" height="126" rx="5" fill="var(--bg)" />
      <path d="M62 60 L106 60 L160 126 L8 126 Z" {...f(0.06)} />
      {!radar && <path d="M84 66 V74 M84 104 V120" stroke="var(--accent)" strokeWidth="1.5" />}
      <path d="M0 22 L40 40 V62 L0 88 Z" {...f(0.28)} />
      <path d="M168 78 L110 58 V64 L168 94 Z" {...f(0.85)} />
      {[122, 136, 152].map((x) => (
        <path key={x} d={`M${x} ${62 + (x - 110) * 0.35} V${76 + (x - 110) * 0.55}`} stroke="var(--accent)" strokeWidth={radar ? 3 : 1.5} strokeOpacity={radar ? 0.85 : 1} />
      ))}
      <g transform="translate(60 66) scale(.8)">
        <path d="M4 20 C4 15 7 13 11 12 L17 3 C18 1 20 0 23 0 H41 C44 0 46 1 47 3 L53 12 C57 13 60 15 60 20 V36 H4 Z" {...f(1)} />
        <path d="M17 12 L21 5 H43 L47 12 Z" fill={radar ? "var(--bg)" : "var(--tint)"} fillOpacity={radar ? 0.75 : 1} stroke="var(--accent)" strokeWidth={radar ? 0 : 1.2} />
        <path d="M8 36 V42 H16 V36 M48 36 V42 H56 V36" {...f(0.5)} />
        {!radar && <path d="M9 20 H17 M47 20 H55" stroke="var(--accent)" strokeWidth="3" />}
      </g>
      <rect width="168" height="126" rx="5" fill="none" stroke="var(--mid)" strokeWidth="1.5" />
    </g>
  );
}

/** One image in, one strength per surface out. */
export function ReflectivityDiagram() {
  return (
    <Frame label="From one camera image, the model predicts how strongly each surface reflects radar">
      <g transform="translate(14 48)">
        <Street mode="photo" />
      </g>
      <g transform="translate(218 48)">
        <Street mode="radar" />
      </g>
      <path d="M188 111 H212 M206 105 L212 111 L206 117" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="98" y="206" textAnchor="middle" {...T}>
        camera image
      </text>
      <text x="302" y="206" textAnchor="middle" {...T}>
        radar reflectivity
      </text>
      <g transform="translate(236 220)">
        {[0.08, 0.28, 0.5, 0.75, 1].map((o, i) => (
          <rect key={o} x={36 + i * 12} width="12" height="9" fill="var(--accent)" fillOpacity={o} />
        ))}
        <text x="30" y="9" textAnchor="end" fontSize="13" fill="var(--muted)">
          weak
        </text>
        <text x="102" y="9" fontSize="13" fill="var(--muted)">
          strong
        </text>
      </g>
    </Frame>
  );
}

/** A camera detection sets the directions the radar examines. */
export function GuidedDiagram() {
  const O: [number, number] = [278, 212];
  const ray = (deg: number, r: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(O[0] + r * Math.sin(a)).toFixed(1)} ${(O[1] - r * Math.cos(a)).toFixed(1)}`;
  };
  const arc = (r: number) => `M${ray(-43, r)} A${r} ${r} 0 0 1 ${ray(43, r)}`;
  return (
    <Frame label="A car detected by the camera tells the radar which directions to examine">
      <g transform="translate(14 66)">
        <rect width="126" height="100" rx="5" fill="var(--bg)" stroke="var(--mid)" strokeWidth="1.5" />
        <path d="M0 62 H126" stroke="var(--line)" strokeWidth="1.5" />
        <g transform="translate(52 42) scale(.46)">
          <path d={CAR} fill="var(--mid)" />
          <circle cx="32" cy="46" r="11" fill="var(--accent)" />
          <circle cx="98" cy="46" r="11" fill="var(--accent)" />
        </g>
        <rect x="47" y="35" width="68" height="40" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
      </g>
      <path d="M146 116 H168 M161 109 L168 116 L161 123" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <g>
        <path d={`M${O[0]} ${O[1]} L${ray(-43, 158)} A158 158 0 0 1 ${ray(43, 158)} Z`} fill="var(--bg)" />
        <path d={`M${O[0]} ${O[1]} L${ray(8, 158)} A158 158 0 0 1 ${ray(28, 158)} Z`} fill="var(--accent)" fillOpacity="0.22" />
        {[40, 79, 119, 158].map((r) => (
          <path key={r} d={arc(r)} fill="none" stroke="var(--mid)" strokeWidth="1" />
        ))}
        {[-43, -32, -16, 0, 43].map((d) => (
          <path key={d} d={`M${O[0]} ${O[1]} L${ray(d, 158)}`} stroke="var(--line)" strokeWidth="1" />
        ))}
        {[8, 13, 18, 23, 28].map((d) => (
          <path key={d} d={`M${O[0]} ${O[1]} L${ray(d, 158)}`} stroke="var(--accent)" strokeWidth="1.8" />
        ))}
        <circle cx={ray(18, 110).split(" ")[0]} cy={ray(18, 110).split(" ")[1]} r="8" fill="var(--accent)" />
        <circle cx={O[0]} cy={O[1]} r="5" fill="var(--accent)" />
      </g>
      <text x="77" y="192" textAnchor="middle" {...T}>
        camera detection
      </text>
      <text x={O[0]} y="239" textAnchor="middle" {...T}>
        radar
      </text>
    </Frame>
  );
}
