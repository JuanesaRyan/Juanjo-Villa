import Image from "next/image";
import { Monogram } from "./Logo";

type Tone = "forest" | "sand" | "charcoal" | "bronze";

const categoryTone: Record<string, Tone> = {
  pool: "forest",
  exterior: "bronze",
  bedrooms: "sand",
  living: "sand",
  kitchen: "charcoal",
  surroundings: "forest",
};

type Props = {
  src: string | null;
  alt: string;
  /** Used to pick the placeholder tone. */
  category?: string;
  label?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Renders a real photograph when available, otherwise an art-directed placeholder
 * in the brand palette. Parent must be position:relative with a defined size.
 */
export function Photo({ src, alt, category = "pool", label, priority, sizes = "100vw", className }: Props) {
  if (src) {
    return <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={`photo ${className ?? ""}`} />;
  }
  return (
    <div className={`photo photo--placeholder tone-${categoryTone[category] ?? "forest"} ${className ?? ""}`} role="img" aria-label={alt}>
      <Monogram className="photo__mark" />
      {label ? <span className="photo__label">{label}</span> : null}
    </div>
  );
}
