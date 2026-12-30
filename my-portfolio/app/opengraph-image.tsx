import { ImageResponse } from "next/og";
import { profile } from "@/src/content/profile";

export const alt = `${profile.name} | ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", padding: 72, flexDirection: "column", justifyContent: "space-between", background: "#07111f", color: "#edf4fd", fontFamily: "sans-serif" }}>
      <div style={{ color: "#91c2ff", fontSize: 24 }}>Brian Bett Kipkoech</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 68, fontWeight: 700 }}>{profile.headline}</div>
        <div style={{ fontSize: 28, color: "#a6b4c7" }}>Backend systems · Product engineering</div>
      </div>
      <div style={{ color: "#64aaf5", fontSize: 24 }}>{profile.email}</div>
    </div>,
    size,
  );
}
