import { ImageResponse } from "next/og";

export const alt = "Juanjo Villa — Private Tropical Villa in Sanur, Bali";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#F3EEE8", color: "#3B2F28", gap: 18 }}>
        <svg width="220" height="220" viewBox="0 0 256 256"><g transform="translate(-6.5 -4)"><path d="M44 161.8L99 130L184 179" fill="none" stroke="#B9A797" strokeWidth="6" strokeLinecap="square" /><path fill="#B9A797" d="M190 182C194 166 198 150 205 136L207.5 137C201 151 197 167 193.5 182Z M205 134C196 124 186 122 178 126C188 125 197 128 204 136Z M205 134C200 122 192 116 184 116C193 119 200 125 203.5 135Z M205 134C206 122 211 115 219 113C212 118 209 125 207 135Z M205 134C214 126 224 126 230 132C222 129 214 130 207 136Z M205 134C215 136 222 142 224 150C218 143 212 140 205.5 137Z" /><path fill="#9E7C63" d="M120 17H190V23C183 23 179 25 177 30V176C177 222 144 245 104 245C76 245 54 236 42 220C38 214 38 206 42 200C47 193 58 192 63 199C66 203 64 209 59 212C70 224 86 230 104 230C130 230 146 213 146 178V30C144 25 139 23 120 23Z M110 101L120 91V82H140V138H120V101Z M100 173h8.5v8.5H100Z M110.5 173h8.5v8.5h-8.5Z M100 183.5h8.5V192H100Z M110.5 183.5h8.5V192h-8.5Z" /></g></svg>
        <div style={{ fontSize: 84, letterSpacing: 26, fontFamily: "serif", color: "#7A5C47", marginRight: -26 }}>JUANJO</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 26, letterSpacing: 12, color: "#7A5C47" }}>
          <div style={{ width: 70, height: 2, background: "#9E7C63" }} />
          VILLA · SANUR · BALI
          <div style={{ width: 70, height: 2, background: "#9E7C63" }} />
        </div>
      </div>
    ),
    size,
  );
}
