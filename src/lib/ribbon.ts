/**
 * The ribbon renders its photo list twice, side by side. Any scroll position
 * maps onto the first copy, so the strip loops forever in both directions.
 */
export function wrapLoop(pos: number, loopWidth: number): number {
  if (loopWidth <= 0) return pos;
  return ((pos % loopWidth) + loopWidth) % loopWidth;
}
