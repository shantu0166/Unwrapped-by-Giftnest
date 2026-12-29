import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Unwrap by GiftNest — wrap a little joy, send it in a link";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#F6EFE4", color: "#1B1A17", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: 80, top: 70, width: 420, height: 420, borderRadius: 999, background: "#FFB627", display: "flex" }} />
        <div style={{ position: "absolute", right: 140, top: 190, width: 300, height: 300, borderRadius: 36, background: "#FBF7EF", border: "6px solid #1B1A17", display: "flex" }}>
          <div style={{ position: "absolute", left: 138, top: 0, width: 30, height: 300, background: "#FF4B3E", display: "flex" }} />
          <div style={{ position: "absolute", left: 0, top: 132, width: 300, height: 30, background: "#FF4B3E", display: "flex" }} />
          <div style={{ position: "absolute", left: 76, top: -50, width: 76, height: 76, borderRadius: 999, border: "12px solid #FF4B3E", background: "#FBF7EF", display: "flex" }} />
          <div style={{ position: "absolute", right: 76, top: -50, width: 76, height: 76, borderRadius: 999, border: "12px solid #FF4B3E", background: "#FBF7EF", display: "flex" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "84px 80px", maxWidth: 760 }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 5, textTransform: "uppercase", color: "#FF4B3E", fontWeight: 700 }}>GIFTNEST PRESENTS</div>
          <div style={{ display: "flex", fontSize: 168, lineHeight: 0.95, letterSpacing: -6, marginTop: 28 }}>Unwrap</div>
          <div style={{ display: "flex", fontSize: 40, lineHeight: 1.2, marginTop: 26, color: "#6B6258" }}>Wrap a little joy. Send it in a link.</div>
        </div>
        <div style={{ position: "absolute", left: 80, bottom: 56, display: "flex", gap: 12 }}>
          <div style={{ width: 150, height: 16, background: "#FF4B3E", display: "flex", borderRadius: 4 }} />
          <div style={{ width: 16, height: 16, background: "#BFD8B8", display: "flex", borderRadius: 999 }} />
          <div style={{ width: 16, height: 16, background: "#1B1A17", display: "flex", borderRadius: 999 }} />
        </div>
      </div>
    ),
    size,
  );
}
