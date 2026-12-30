import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "A GiftNest gift is waiting for you";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#F6EFE4", color: "#1B1A17", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -120, top: -100, width: 460, height: 460, borderRadius: 999, background: "#BFD8B8", opacity: 0.7, display: "flex" }} />
        <div style={{ position: "absolute", right: -100, bottom: -140, width: 480, height: 480, borderRadius: 999, background: "#FFB627", opacity: 0.75, display: "flex" }} />
        <div style={{ position: "absolute", right: 128, top: 170, width: 300, height: 300, borderRadius: 36, background: "#FBF7EF", border: "6px solid #1B1A17", display: "flex" }}>
          <div style={{ position: "absolute", left: 138, top: 0, width: 30, height: 300, background: "#FF4B3E", display: "flex" }} />
          <div style={{ position: "absolute", left: 0, top: 132, width: 300, height: 30, background: "#FF4B3E", display: "flex" }} />
          <div style={{ position: "absolute", left: 76, top: -50, width: 76, height: 76, borderRadius: 999, border: "12px solid #FF4B3E", background: "#FBF7EF", display: "flex" }} />
          <div style={{ position: "absolute", right: 76, top: -50, width: 76, height: 76, borderRadius: 999, border: "12px solid #FF4B3E", background: "#FBF7EF", display: "flex" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "84px 80px", maxWidth: 780 }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 5, textTransform: "uppercase", color: "#FF4B3E", fontWeight: 700 }}>A PARCEL FOR YOU</div>
          <div style={{ display: "flex", fontSize: 84, lineHeight: 1.02, letterSpacing: -2, marginTop: 28 }}>Someone wrapped you a little something</div>
          <div style={{ display: "flex", fontSize: 36, lineHeight: 1.2, marginTop: 26, color: "#6B6258" }}>Tap to untie the ribbon on GiftNest</div>
        </div>
        <div style={{ position: "absolute", left: 80, bottom: 56, display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: "#FF4B3E", display: "flex" }} />
          <div style={{ fontSize: 30, fontWeight: 700, display: "flex" }}>GiftNest</div>
        </div>
      </div>
    ),
    size,
  );
}
