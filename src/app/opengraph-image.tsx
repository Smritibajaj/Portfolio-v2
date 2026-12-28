import { ImageResponse } from "next/og";

export const alt = "Simmy Bajaj · Senior Full-Stack & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background: "linear-gradient(135deg, #07070c 0%, #15152a 55%, #0b2430 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#67e8f9" }}>
          BERLIN
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 18 }}>
          Simmy Bajaj
        </div>
        <div style={{ fontSize: 36, marginTop: 18, color: "#c4b5fd" }}>
          Senior Full-Stack & AI Engineer
        </div>
      </div>
    ),
    size,
  );
}
