import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

// The preview card shown when the link is shared on LinkedIn, WhatsApp, X, Slack…
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(circle at 20% 0%, #2e1f6b 0%, #09090b 55%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 88,
            height: 88,
            borderRadius: 20,
            background: "linear-gradient(135deg, #8b7cf6, #22d3ee)",
            color: "#09090b",
            fontSize: 38,
            fontWeight: 700,
          }}
        >
          {profile.initials}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ fontSize: 44, color: "#c4b5fd", marginTop: 8 }}>{profile.role}</div>
          <div style={{ fontSize: 28, color: "#a1a1aa", marginTop: 28, maxWidth: 940, lineHeight: 1.4 }}>
            {profile.tagline}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
