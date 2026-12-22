import { ImageResponse } from "next/og";

export const alt = "Next Step Learning — a sketched classroom smartboard for curious minds";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 46, background: "#f6f1e6", color: "#292c29", fontFamily: "Arial, sans-serif" }}>
        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 46, background: "#1d4c43", color: "#fff9e9", border: "5px solid #d4cfbd", borderRadius: 28, boxShadow: "10px 12px 0 #c7bda8" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 25, color: "#ffe8a8" }}><span style={{ padding: "8px 15px", background: "#ffe8a8", color: "#292c29", borderRadius: 10, fontSize: 30 }}>↗</span> A LEARNING STUDIO FOR GRADES 7–12</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.03, letterSpacing: -2 }}>Next Step Learning</div>
            <div style={{ fontSize: 34, color: "#e8eee0" }}>Clear lessons. Small steps. Confident learning.</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 21, color: "#ffe8a8" }}><span>✦ Math · Reading · Writing · Science</span><span>Curious minds.</span></div>
        </div>
      </div>
    ),
    size,
  );
}
