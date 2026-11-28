import { ImageResponse } from "next/og";

// Share preview for WhatsApp, LinkedIn and others. Pages without their own image use this one.
export const alt = "Pramukh Spices: Indian ground spices, masalas and whole spices";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "radial-gradient(circle at 80% 30%, #f22d3a 0%, #c8161f 45%, #6e0b10 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: "#ffd56a", fontWeight: 700 }}>
          Since 2011 · Vadodara, India
        </div>
        <div style={{ marginTop: 24, fontSize: 92, fontWeight: 800, lineHeight: 1.05 }}>Pramukh Spices</div>
        <div style={{ marginTop: 24, fontSize: 40, color: "rgba(255,255,255,0.88)", maxWidth: 900 }}>
          Ground spices, masalas and whole spices. Quality means everything.
        </div>
        <div style={{ display: "flex", marginTop: 56, gap: 16 }}>
          {["#f7b928", "#d3272c", "#8a9a3b", "#8b5a2b"].map((c) => (
            <div key={c} style={{ width: 72, height: 12, borderRadius: 6, background: c }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
