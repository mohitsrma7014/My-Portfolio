import { ImageResponse } from "next/og";
import { PROFILE } from "@/lib/profile";

export const alt = `${PROFILE.name} — ${PROFILE.role}`;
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
          padding: 72,
          background: "#e6f2ee",
          backgroundImage: "radial-gradient(circle at 90% 15%, #ffffff, transparent 50%)",
          color: "#1d2b2b",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, border: "2px solid #1c7a67", color: "#1c7a67", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 700 }}>
            MS
          </div>
          <div style={{ fontSize: 26, color: "#566965", display: "flex" }}>Portfolio</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1, display: "flex" }}>
            {PROFILE.name}
            <span style={{ color: "#1c7a67" }}>.</span>
          </div>
          <div style={{ fontSize: 40, color: "#1c7a67" }}>{PROFILE.role}</div>
          <div style={{ fontSize: 28, color: "#566965" }}>Python · Django · React · SQL · Dashboards</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#566965" }}>
          <span>{PROFILE.location}</span>
          <span>MES Developer @ Daikin</span>
        </div>
      </div>
    ),
    size,
  );
}
