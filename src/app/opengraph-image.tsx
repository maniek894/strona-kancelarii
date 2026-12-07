import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Kancelaria Radcy Prawnego Oliwia Specjalska";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#101C2C",
        color: "#F7F5F0",
        padding: "72px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
        <div
          style={{
            width: 88,
            height: 88,
            border: "1px solid #B49A65",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 36,
            letterSpacing: "1px",
          }}
        >
          OS
        </div>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: "4px", color: "#B49A65" }}>
          KANCELARIA RADCY PRAWNEGO
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 78, lineHeight: 1, letterSpacing: "-1px" }}>Oliwia Specjalska</div>
        <div style={{ marginTop: 24, fontSize: 28, lineHeight: 1.4 }}>
          Prawo administracyjne · praca · medyczne · cywilne
        </div>
      </div>
    </div>,
    size,
  );
}
