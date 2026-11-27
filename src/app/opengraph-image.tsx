import { ImageResponse } from "next/og";
import { candidateProfile } from "@content/profile";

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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050811",
          color: "#F8FAFC",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: "8px solid #0C1220",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: 26, fontWeight: 700 }}>
            <span style={{ color: "#F8FAFC" }}>{candidateProfile.fullName}</span>
            <span style={{ color: "#0EA5E9" }}>Portfolio</span>
          </div>
          <div
            style={{
              backgroundColor: "rgba(14, 165, 233, 0.14)",
              color: "#38BDF8",
              border: "1px solid rgba(14, 165, 233, 0.35)",
              borderRadius: 999,
              padding: "8px 20px",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            Tersedia untuk Full-Time / Remote
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", gap: "16px", fontSize: 58, fontWeight: 800, lineHeight: 1.12, color: "#F8FAFC" }}>
            <span>Saya</span>
            <span style={{ color: "#0EA5E9" }}>{candidateProfile.fullName}</span>
          </div>
          <div style={{ fontSize: 24, lineHeight: 1.48, color: "#94A3B8", maxWidth: 960 }}>
            Full-Stack &amp; Front-End Web Developer yang membangun antarmuka cepat, responsif, dan berpusat pada pengguna dengan teknologi web modern.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#94A3B8",
          }}
        >
          <span>React · Next.js · TypeScript · Tailwind CSS · Node.js</span>
          <span style={{ color: "#0EA5E9", fontWeight: 700 }}>
            {candidateProfile.domain.replace("https://", "")}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
