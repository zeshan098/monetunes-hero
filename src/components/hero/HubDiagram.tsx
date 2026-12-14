import { HUB_NODES, type HubNode } from '@/config/societies';
import { Mark } from '../brand/Logo';

const VIEWBOX = { x: 360, y: 150, width: 532, height: 336 } as const;
const TILE = { cx: 626, cy: 318, size: 132, radius: 12, markSize: 66, linkInset: 10, linkSpread: 41.5 } as const;
const NODE = { radius: 48, lineGap: 8 } as const;
const COLUMN_X = { left: 410, right: 842 } as const;
const ROW_Y = [200, 318, 436] as const;
const RAIL_GRADIENT_ID = 'hub-rail';
const GLOW_FILTER_ID = 'hub-glow';

type Side = keyof typeof COLUMN_X;
type Row = 0 | 1 | 2;
type Point = { x: number; y: number };
type Spoke = { id: string; node: HubNode; center: Point; path: string };

function buildSpoke(side: Side, row: Row): Spoke {
  const center = { x: COLUMN_X[side], y: ROW_Y[row] };
  const direction = side === 'left' ? -1 : 1;
  const attach = {
    x: TILE.cx + direction * (TILE.size / 2 + TILE.linkInset),
    y: TILE.cy + (row - 1) * TILE.linkSpread,
  };
  const dx = attach.x - center.x;
  const dy = attach.y - center.y;
  const reach = (NODE.radius + NODE.lineGap) / Math.hypot(dx, dy);
  const start = { x: center.x + dx * reach, y: center.y + dy * reach };
  return {
    id: `${side}-${row}`,
    node: HUB_NODES[side][row],
    center,
    path: `M${start.x.toFixed(1)} ${start.y.toFixed(1)}L${attach.x.toFixed(1)} ${attach.y.toFixed(1)}`,
  };
}

const ROWS: readonly Row[] = [0, 1, 2];
const SPOKES: readonly Spoke[] = [
  ...ROWS.map((row) => buildSpoke('left', row)),
  ...ROWS.map((row) => buildSpoke('right', row)),
];

const TILE_RECT = {
  x: TILE.cx - TILE.size / 2,
  y: TILE.cy - TILE.size / 2,
  width: TILE.size,
  height: TILE.size,
  rx: TILE.radius,
} as const;

export function HubDiagram() {
  return (
    <svg
      viewBox={`${VIEWBOX.x} ${VIEWBOX.y} ${VIEWBOX.width} ${VIEWBOX.height}`}
      width={VIEWBOX.width}
      height={VIEWBOX.height}
      preserveAspectRatio="xMaxYMid meet"
      aria-hidden="true"
      focusable="false"
      className="block h-auto w-full"
      fill="none"
    >
      <defs>
        <linearGradient id={RAIL_GRADIENT_ID} gradientUnits="userSpaceOnUse" x1="459" y1="0" x2="787" y2="0">
          <stop offset="0" stopColor="#FAFAFA" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#FAFAFA" stopOpacity="0.34" />
          <stop offset="1" stopColor="#FAFAFA" stopOpacity="0.14" />
        </linearGradient>
        <filter id={GLOW_FILTER_ID} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      <g stroke={`url(#${RAIL_GRADIENT_ID})`} strokeWidth="1.5" strokeLinecap="round">
        {SPOKES.map((spoke) => (
          <path key={spoke.id} d={spoke.path} />
        ))}
      </g>

      {SPOKES.map((spoke) => (
        <g key={spoke.id} transform={`translate(${spoke.center.x} ${spoke.center.y})`}>
          <circle r={NODE.radius} className="fill-fg-primary/[0.04] stroke-fg-primary/[0.18]" strokeWidth="1" />
          <NodeContent node={spoke.node} />
        </g>
      ))}

      <g>
        <rect {...TILE_RECT} className="fill-accent-brand opacity-40" filter={`url(#${GLOW_FILTER_ID})`} />
        <rect
          x={TILE_RECT.x - 8}
          y={TILE_RECT.y - 8}
          width={TILE.size + 16}
          height={TILE.size + 16}
          rx={TILE.radius + 6}
          className="stroke-accent-brand/40"
          strokeWidth="1.5"
        />
        <rect {...TILE_RECT} className="fill-accent-brand" />
        <Mark x={TILE.cx - TILE.markSize / 2} y={TILE.cy - TILE.markSize / 2} size={TILE.markSize} className="fill-white" />
      </g>
    </svg>
  );
}

function NodeContent({ node }: { node: HubNode }) {
  if (node.kind === 'count') {
    return (
      <text
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="23"
        fontWeight="700"
        letterSpacing="-0.5"
        className="fill-accent-brand [font-variant-numeric:tabular-nums]"
      >
        {node.label}
      </text>
    );
  }
  const offset = -node.logoSize / 2;
  return <image href={node.src} x={offset} y={offset} width={node.logoSize} height={node.logoSize} />;
}
