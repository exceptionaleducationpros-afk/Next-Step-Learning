import { ImageResponse } from "next/og";

export const alt = "Next Step Learning — a bright, sticker-book-inspired learning dashboard for grades 7–12";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 38, background: "#fff4fb", color: "#211532", fontFamily: "Arial, sans-serif", backgroundImage: "radial-gradient(#683cff20 1.5px, transparent 1.5px)", backgroundSize: "19px 19px" }}>
        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 42, background: "linear-gradient(125deg, #6534f4 0%, #3b60ec 55%, #1f87dd 100%)", color: "#fffaff", border: "5px solid #211532", borderRadius: 32, boxShadow: "10px 11px 0 #211532" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 15, fontSize: 23, fontWeight: 700, color: "#fffaff" }}>
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 54, height: 54, background: "#ff83c8", color: "#211532", border: "3px solid #211532", borderRadius: 16, fontSize: 32 }}>↗</span>
              A LEARNING STUDIO · GRADES 7–12
            </div>
            <span style={{ display: "flex", padding: "8px 14px", background: "#ffe75e", color: "#211532", border: "3px solid #211532", borderRadius: 13, fontSize: 20, fontWeight: 700, transform: "rotate(3deg)" }}>THINK BIG ✦</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>Next Step Learning</div>
            <div style={{ fontSize: 34, fontWeight: 600, color: "#fffaff" }}>Big ideas. Small steps. Your own kind of brilliant.</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 21 }}>
            <span style={{ display: "flex", padding: "8px 13px", background: "#b8ff72", color: "#211532", border: "3px solid #211532", borderRadius: 12, fontWeight: 700 }}>MATH + PATTERNS</span>
            <span style={{ display: "flex", padding: "8px 13px", background: "#79e7ff", color: "#211532", border: "3px solid #211532", borderRadius: 12, fontWeight: 700 }}>READ + WRITE</span>
            <span style={{ display: "flex", padding: "8px 13px", background: "#ff83c8", color: "#211532", border: "3px solid #211532", borderRadius: 12, fontWeight: 700 }}>MAKE + GROW</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
