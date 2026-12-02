import { ImageResponse } from "next/og";

export const alt =
  "Biteon restaurant menu, table reservations, and online ordering";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "72px",
          background:
            "linear-gradient(135deg, #0c1612 0%, #17271f 58%, #26382c 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
          <div
            style={{
              width: "82px",
              height: "82px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "24px",
              background: "#a76f30",
              fontSize: "58px",
              fontWeight: 700,
            }}
          >
            B
          </div>
          <div style={{ fontSize: "64px", fontWeight: 700 }}>Biteon</div>
        </div>
        <div
          style={{
            marginTop: "54px",
            fontSize: "52px",
            fontWeight: 700,
            lineHeight: 1.15,
          }}
        >
          Fresh dining, made memorable.
        </div>
        <div style={{ marginTop: "24px", fontSize: "25px", color: "#e7d8c6" }}>
          Restaurant menu | Table reservations | Online ordering
        </div>
        <div
          style={{
            position: "absolute",
            right: "72px",
            bottom: "54px",
            fontSize: "20px",
            color: "#cdbda8",
          }}
        >
          biteon.vercel.app
        </div>
      </div>
    ),
    size,
  );
}
