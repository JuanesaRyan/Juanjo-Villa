import { ImageResponse } from "next/og";

export const alt = "Juanjo Villa — Private Tropical Villa in Sanur, Bali";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#263D32", color: "#F6F3EC", gap: 28 }}>
        <svg width="84" height="112" viewBox="0 0 48 64" fill="none" stroke="#A68B65" strokeWidth="1.4" strokeLinecap="round">
          <path d="M5 62V25a19 19 0 0 1 38 0v37" />
          <path d="M29 17v23a8 8 0 0 1-16 0" />
          <path d="M11 54h26M17 58.5h14" />
        </svg>
        <div style={{ fontSize: 76, letterSpacing: 18, fontFamily: "serif" }}>JUANJO VILLA</div>
        <div style={{ fontSize: 24, letterSpacing: 8, color: "#E5D9C8" }}>PRIVATE VILLA · SANUR · BALI</div>
      </div>
    ),
    size,
  );
}
