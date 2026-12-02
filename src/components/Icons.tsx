/** Thin-line facility icons (1.25 stroke, currentColor). Only confirmed facilities. */
const base = { viewBox: "0 0 40 40", fill: "none", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, width: 40, height: 40 };

export const BedIcon = () => (
  <svg {...base}><path d="M5 30V12M5 24h30v6M35 24v-4a4 4 0 0 0-4-4H17v8M9 20a3 3 0 1 0 6 0 3 3 0 0 0-6 0" /></svg>
);
export const PoolIcon = () => (
  <svg {...base}><path d="M13 24V9a3 3 0 0 1 6 0M25 24V9a3 3 0 0 1 6 0M13 14h12M13 19h12M4 28c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2 3-2 6-2M4 33c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2 3-2 6-2" /></svg>
);
export const LivingIcon = () => (
  <svg {...base}><path d="M8 20v-5a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v5M5 30v-8a2 2 0 0 1 4 0v3h22v-3a2 2 0 0 1 4 0v8M5 30h30M9 30v3M31 30v3" /></svg>
);
export const KitchenIcon = () => (
  <svg {...base}><path d="M6 16h28v18H6zM6 22h28M13 26v4M27 26v4M12 11c0-2 2-2 2-4M20 11c0-2 2-2 2-4M28 11c0-2 2-2 2-4" /></svg>
);

export const facilityIcons = [BedIcon, PoolIcon, LivingIcon, KitchenIcon];
