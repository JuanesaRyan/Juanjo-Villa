/** Decorative frangipani in hairline — the flower that grows over the villa's deck. */
export function Ornament({ className }: { className?: string }) {
  const petal = "M0 0C-10 -14 -12 -34 0 -46C12 -34 10 -14 0 0Z";
  return (
    <svg className={className} viewBox="-60 -60 120 120" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((deg) => (
        <path key={deg} d={petal} transform={`rotate(${deg}) translate(0 -4)`} />
      ))}
      <circle r="5" />
    </svg>
  );
}
