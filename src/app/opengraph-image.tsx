import { ImageResponse } from "next/og";
import { profile } from "@/data";

export const alt = "Dharam Patel — Full-Stack & AI/LLM Engineer";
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
          backgroundColor: "#E8DCC4",
          color: "#1F3D2B",
          padding: "64px 72px",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(31, 61, 43, 0.25)",
            paddingBottom: "20px",
            fontSize: 22,
            fontFamily: "monospace",
          }}
        >
          <span>{profile.roleTitle}</span>
          <span>{profile.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 78, fontWeight: 600, letterSpacing: "-0.02em" }}>
            {profile.name}
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#2E4C3A",
              maxWidth: "900px",
              lineHeight: 1.4,
              fontFamily: "sans-serif",
            }}
          >
            Multi-agent AI systems, full-stack platforms, quantitative analytics &
            JETIR-published research.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(31, 61, 43, 0.25)",
            paddingTop: "20px",
            fontSize: 20,
            fontFamily: "monospace",
          }}
        >
          <span>github.com/{profile.links.github.handle}</span>
          <span>{profile.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
