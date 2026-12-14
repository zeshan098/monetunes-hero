import { LOGO_VIEWBOX, MARK_PATH, MARK_VIEWBOX, WORDMARK_PATH } from './paths';

const LOGO_HEIGHT_PX = 28;

export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${LOGO_VIEWBOX.width} ${LOGO_VIEWBOX.height}`}
      width={Math.round((LOGO_HEIGHT_PX * LOGO_VIEWBOX.width) / LOGO_VIEWBOX.height)}
      height={LOGO_HEIGHT_PX}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={MARK_PATH} fillRule="evenodd" className="fill-accent-brand" />
      <path d={WORDMARK_PATH} fillRule="evenodd" className="fill-fg-primary" />
    </svg>
  );
}

type MarkProps = { x: number; y: number; size: number; className?: string };

export function Mark({ x, y, size, className = '' }: MarkProps) {
  return (
    <svg
      x={x}
      y={y}
      width={size}
      height={size}
      viewBox={`0 0 ${MARK_VIEWBOX.width} ${MARK_VIEWBOX.height}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d={MARK_PATH} fillRule="evenodd" className={className} />
    </svg>
  );
}
