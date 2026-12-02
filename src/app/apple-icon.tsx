import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#263D32" }}>
        <svg width="96" height="128" viewBox="0 0 48 64" fill="none" stroke="#F6F3EC" strokeWidth="1.8" strokeLinecap="round">
          <path d="M5 62V25a19 19 0 0 1 38 0v37" />
          <path d="M29 17v23a8 8 0 0 1-16 0" />
          <path d="M11 54h26M17 58.5h14" />
        </svg>
      </div>
    ),
    size,
  );
}
