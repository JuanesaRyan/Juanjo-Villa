import Image from "next/image";

type Tone = "mocha" | "stone" | "espresso" | "taupe";

const categoryTone: Record<string, Tone> = {
  pool: "mocha",
  exterior: "taupe",
  bedrooms: "stone",
  living: "stone",
  kitchen: "espresso",
  surroundings: "mocha",
};

type Props = {
  src: string | null;
  alt: string;
  /** Used to pick the placeholder tone and composition. */
  category?: string;
  label?: string;
  priority?: boolean;
  sizes?: string;
  /** CSS object-position for real photos, e.g. "30% 50%" to keep the subject inside an arch. */
  focus?: string;
  className?: string;
};

/** Hairline arch, the brand's architectural motif. */
const arch = (x: number, w: number, top: number) => `M${x} 300V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V300`;

/**
 * Abstract line compositions per category — clearly illustrations, never
 * passed off as photography. Replaced automatically once a real photo exists.
 */
function Scene({ category }: { category: string }) {
  const light = (
    <g className="scene__light">
      <path d="M250 -20 L330 -20 L210 320 L130 320Z" />
      <path d="M345 -20 L375 -20 L255 320 L225 320Z" />
    </g>
  );
  switch (category) {
    case "pool":
      return (
        <>
          {light}
          <path d={arch(262, 92, 70)} />
          <path d="M0 236H400M40 252H360M90 266H310M140 279H260" className="scene__water" />
        </>
      );
    case "exterior":
      return (
        <>
          <path d={arch(40, 84, 60)} />
          <path d={arch(150, 84, 60)} />
          <path d={arch(260, 84, 60)} />
          <path d="M0 52H400" />
        </>
      );
    case "kitchen":
      return (
        <>
          {light}
          <path d="M0 196H400M0 204H400M60 204V300M340 204V300" />
          <path d="M150 40v70M200 40v58M250 40v70" />
        </>
      );
    case "surroundings":
      return (
        <g className="scene__leaves">
          <ellipse cx="80" cy="60" rx="90" ry="22" transform="rotate(-28 80 60)" />
          <ellipse cx="190" cy="40" rx="70" ry="16" transform="rotate(18 190 40)" />
          <ellipse cx="330" cy="120" rx="110" ry="26" transform="rotate(-38 330 120)" />
          <ellipse cx="120" cy="230" rx="80" ry="18" transform="rotate(24 120 230)" />
          <ellipse cx="290" cy="260" rx="95" ry="20" transform="rotate(-12 290 260)" />
        </g>
      );
    default: // bedrooms, living
      return (
        <>
          {light}
          <path d="M40 300V40H150V300M40 170H150" />
          <path d="M190 232H380M190 232V262M380 232V262" />
        </>
      );
  }
}

/**
 * Renders a real photograph when available, otherwise an art-directed placeholder
 * in the brand palette. Parent must be position:relative with a defined size.
 */
export function Photo({ src, alt, category = "pool", label, priority, sizes = "100vw", className, focus }: Props) {
  if (src) {
    return <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={`photo ${className ?? ""}`} style={focus ? { objectPosition: focus } : undefined} />;
  }
  return (
    <div className={`photo photo--placeholder tone-${categoryTone[category] ?? "mocha"} ${className ?? ""}`} role="img" aria-label={alt}>
      <svg className="scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Scene category={category} />
      </svg>
      {label ? <span className="photo__label">{label}</span> : null}
    </div>
  );
}
