/**
 * Juanjo Villa brand marks.
 *
 * Monogram concept — "The Gate": an arched doorway (Balinese entrance / private
 * retreat) frames a single-line J whose hook settles above two water lines
 * (the private pool). All strokes use currentColor so the mark adapts to any
 * background.
 */

type MarkProps = { className?: string; title?: string };

export function Monogram({ className, title }: MarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M5 62V25a19 19 0 0 1 38 0v37" />
      <path d="M29 17v23a8 8 0 0 1-16 0" />
      <path d="M11 54h26M17 58.5h14" />
    </svg>
  );
}

/** Primary logo: monogram + stacked wordmark. */
export function LogoPrimary({ className }: MarkProps) {
  return (
    <span className={`logo logo--primary ${className ?? ""}`}>
      <Monogram className="logo__mark" />
      <span className="logo__words">
        <span className="logo__name">JUANJO</span>
        <span className="logo__sub">VILLA · SANUR</span>
      </span>
    </span>
  );
}

/** Secondary logo: single-line wordmark for tight spaces. */
export function LogoInline({ className }: MarkProps) {
  return (
    <span className={`logo logo--inline ${className ?? ""}`}>
      <Monogram className="logo__mark" />
      <span className="logo__name">JUANJO <span className="logo__thin">VILLA</span></span>
    </span>
  );
}
