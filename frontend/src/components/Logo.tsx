/**
 * Juanjo Villa brand marks — the owner's J-house logo (serif J, chimney step,
 * roof, 2×2 window, palm), redrawn as vector. Everything uses currentColor;
 * roof and palm sit at reduced opacity, as the lighter taupe in the original.
 */

type MarkProps = { className?: string; title?: string };

export function Monogram({ className, title }: MarkProps) {
  return (
    <svg className={className} viewBox="0 0 256 256" fill="currentColor" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <g transform="translate(-6.5 -4)">
        <g opacity="0.55">
          <path d="M44 161.8L99 130L184 179" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="square" />
          <path d="M190 182C194 166 198 150 205 136L207.5 137C201 151 197 167 193.5 182Z" />
          <path d="M205 134C196 124 186 122 178 126C188 125 197 128 204 136Z" />
          <path d="M205 134C200 122 192 116 184 116C193 119 200 125 203.5 135Z" />
          <path d="M205 134C206 122 211 115 219 113C212 118 209 125 207 135Z" />
          <path d="M205 134C214 126 224 126 230 132C222 129 214 130 207 136Z" />
          <path d="M205 134C215 136 222 142 224 150C218 143 212 140 205.5 137Z" />
        </g>
        <path d="M120 17H190V23C183 23 179 25 177 30V176C177 222 144 245 104 245C76 245 54 236 42 220C38 214 38 206 42 200C47 193 58 192 63 199C66 203 64 209 59 212C70 224 86 230 104 230C130 230 146 213 146 178V30C144 25 139 23 120 23Z" />
        <path d="M110 101L120 91V82H140V138H120V101Z" />
        <rect x="100" y="173" width="8.5" height="8.5" rx="1.4" />
        <rect x="110.5" y="173" width="8.5" height="8.5" rx="1.4" />
        <rect x="100" y="183.5" width="8.5" height="8.5" rx="1.4" />
        <rect x="110.5" y="183.5" width="8.5" height="8.5" rx="1.4" />
      </g>
    </svg>
  );
}

/** Primary logo: mark over JUANJO with ruled VILLA sub-line (as the owner's lockup). */
export function LogoPrimary({ className }: MarkProps) {
  return (
    <span className={`logo logo--primary ${className ?? ""}`}>
      <Monogram className="logo__mark" />
      <span className="logo__name" translate="no">JUANJO</span>
      <span className="logo__sub" translate="no">VILLA</span>
    </span>
  );
}

/** Secondary logo: mark + single-line wordmark for the header. */
export function LogoInline({ className }: MarkProps) {
  return (
    <span className={`logo logo--inline ${className ?? ""}`}>
      <Monogram className="logo__mark" />
      <span className="logo__name" translate="no">JUANJO <span className="logo__thin">VILLA</span></span>
    </span>
  );
}
