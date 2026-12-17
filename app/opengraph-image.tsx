import { ImageResponse } from "next/og";

export const alt = "Md. Badhon Islam — Full-Stack Web Developer";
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
          justifyContent: "space-between",
          padding: "72px",
          background: "#07070A",
          color: "#F4F4F7",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "24px",
            color: "#22D3EE",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <span>BI // PORTFOLIO</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Md. Badhon Islam
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#A1A1AA",
              maxWidth: "900px",
            }}
          >
            Full-Stack Web Developer (Next.js &amp; React) · Frontend Specialist
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "28px",
            fontSize: "24px",
            color: "#D4D4D8",
          }}
        >
          <span>Dhaka, Bangladesh</span>
          <span style={{ color: "#A78BFA" }}>Next.js · React · Supabase · Firebase</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
