import { m } from 'framer-motion';
import type { CSSProperties } from 'react';
import { HUB_NODES, type HubNode } from '@/config/societies';
import { useMotionAllowed } from '@/hooks/useMotionAllowed';
import { Mark } from '../brand/Logo';

const VIEWBOX = { x: 360, y: 150, width: 532, height: 336 } as const;
const TILE = { cx: 626, cy: 318, size: 132, radius: 12, markSize: 66, linkInset: 10, linkSpread: 41.5 } as const;
const NODE = { radius: 48, lineGap: 8 } as const;
const COLUMN_X = { left: 410, right: 842 } as const;
const ROW_Y = [200, 318, 436] as const;
const RAIL_GRADIENT_ID = 'hub-rail';
const GLOW_FILTER_ID = 'hub-glow';

// Below the desktop layout the diagram renders smaller, so lines and pulses get heavier
// strokes and the rails more opacity to stay clearly visible.
const RAIL_WIDTH = '[stroke-width:2.75] md:[stroke-width:2] lg:[stroke-width:1.5]';
const RAIL_EDGE_OPACITY = '[stop-opacity:0.3] lg:[stop-opacity:0.14]';
const RAIL_MIDDLE_OPACITY = '[stop-opacity:0.5] lg:[stop-opacity:0.34]';
const NODE_RING_WIDTH = '[stroke-width:1.5] lg:[stroke-width:1]';
const PULSE_CORE_WIDTH = '[stroke-width:3] lg:[stroke-width:2]';
const PULSE_HALO_WIDTH = '[stroke-width:8] lg:[stroke-width:6]';

const PULSE_LENGTH = 0.22;
const PULSE_EASE = [0.45, 0, 0.3, 1] as const;
const FIRST_PULSE_DELAY_S = 1.2;
const FLOAT_PX = 3;
const NODE_FADE_STAGGER_MS = 60;
const LINE_DRAW_START_MS = 250;
const LINE_DRAW_STAGGER_MS = 70;

type Side = keyof typeof COLUMN_X;
type Row = 0 | 1 | 2;
type Point = { x: number; y: number };
/** One pulse cycle: travel along the spoke for `travel` of `cycleS`, then rest. */
type Flow = { cycleS: number; delayS: number; travel: number };
type Spoke = { id: string; order: number; node: HubNode; center: Point; path: string; flow: Flow };

const FLOWS: Record<Side, readonly [Flow, Flow, Flow]> = {
  left: [
    { cycleS: 3.4, delayS: 0, travel: 0.5 },
    { cycleS: 4.2, delayS: 1.3, travel: 0.42 },
    { cycleS: 3.1, delayS: 2.2, travel: 0.55 },
  ],
  right: [
    { cycleS: 3.8, delayS: 0.6, travel: 0.45 },
    { cycleS: 3.3, delayS: 2.8, travel: 0.52 },
    { cycleS: 4.6, delayS: 1.8, travel: 0.4 },
  ],
};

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
    order: (side === 'left' ? 0 : ROW_Y.length) + row,
    node: HUB_NODES[side][row],
    center,
    path: `M${start.x.toFixed(1)} ${start.y.toFixed(1)}L${attach.x.toFixed(1)} ${attach.y.toFixed(1)}`,
    flow: FLOWS[side][row],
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

const animationDelay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export function HubDiagram() {
  const motionAllowed = useMotionAllowed();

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
          <stop offset="0" stopColor="#FAFAFA" className={RAIL_EDGE_OPACITY} />
          <stop offset="0.5" stopColor="#FAFAFA" className={RAIL_MIDDLE_OPACITY} />
          <stop offset="1" stopColor="#FAFAFA" className={RAIL_EDGE_OPACITY} />
        </linearGradient>
        <filter id={GLOW_FILTER_ID} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      <g stroke={`url(#${RAIL_GRADIENT_ID})`} strokeLinecap="round" className={RAIL_WIDTH}>
        {SPOKES.map((spoke) => (
          <path
            key={spoke.id}
            d={spoke.path}
            pathLength={1}
            className="[stroke-dasharray:1] motion-safe:animate-line-draw"
            style={animationDelay(LINE_DRAW_START_MS + spoke.order * LINE_DRAW_STAGGER_MS)}
          />
        ))}
      </g>

      {motionAllowed && SPOKES.map((spoke) => <Pulse key={spoke.id} spoke={spoke} />)}

      {SPOKES.map((spoke) => (
        <g
          key={spoke.id}
          transform={`translate(${spoke.center.x} ${spoke.center.y})`}
          className="motion-safe:animate-fade-in"
          style={animationDelay(spoke.order * NODE_FADE_STAGGER_MS)}
        >
          <m.g
            animate={motionAllowed ? { y: [0, -FLOAT_PX, 0] } : undefined}
            transition={{ duration: 5 + spoke.order * 0.6, ease: 'easeInOut', repeat: Infinity, delay: spoke.order * 0.4 }}
          >
            <circle r={NODE.radius} className={`fill-fg-primary/[0.04] stroke-fg-primary/[0.18] ${NODE_RING_WIDTH}`} />
            {motionAllowed && <DepartFlash flow={spoke.flow} />}
            <NodeContent node={spoke.node} />
          </m.g>
        </g>
      ))}

      <g className="motion-safe:animate-fade-in">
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

      {motionAllowed && SPOKES.map((spoke) => <LandingRing key={spoke.id} flow={spoke.flow} />)}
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

function cycleTransition(flow: Flow) {
  return {
    duration: flow.cycleS,
    delay: FIRST_PULSE_DELAY_S + flow.delayS,
    repeat: Infinity,
    ease: 'linear' as const,
  };
}

function Pulse({ spoke }: { spoke: Spoke }) {
  const { flow } = spoke;
  const end = 1 - PULSE_LENGTH;
  const cycle = cycleTransition(flow);
  const travel = {
    initial: { pathLength: PULSE_LENGTH, pathOffset: 0 },
    animate: { pathOffset: [0, end, end] },
    transition: { ...cycle, times: [0, flow.travel, 1], ease: [PULSE_EASE, 'linear' as const] },
  };
  return (
    <m.g
      strokeLinecap="round"
      className="stroke-accent-brand"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0, 0] }}
      transition={{ ...cycle, times: [0, flow.travel * 0.2, flow.travel * 0.8, flow.travel, 1] }}
    >
      <m.path d={spoke.path} className={`opacity-25 ${PULSE_HALO_WIDTH}`} {...travel} />
      <m.path d={spoke.path} className={PULSE_CORE_WIDTH} {...travel} />
    </m.g>
  );
}

function DepartFlash({ flow }: { flow: Flow }) {
  return (
    <m.circle
      r={NODE.radius}
      strokeWidth="1"
      className="stroke-accent-brand"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.8, 0, 0] }}
      transition={{ ...cycleTransition(flow), times: [0, 0.05, 0.3, 1] }}
    />
  );
}

function LandingRing({ flow }: { flow: Flow }) {
  const land = flow.travel;
  return (
    <m.rect
      {...TILE_RECT}
      strokeWidth="1.5"
      className="stroke-accent-brand [transform-box:fill-box] [transform-origin:center]"
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: [0, 0, 0.9, 0, 0], scale: [1.02, 1.02, 1.09, 1.24, 1.24] }}
      transition={{ ...cycleTransition(flow), times: [0, land, land + 0.03, Math.min(land + 0.22, 1), 1] }}
    />
  );
}
