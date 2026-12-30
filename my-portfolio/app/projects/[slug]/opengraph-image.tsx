import { ImageResponse } from "next/og";
import { getProjectBySlug } from "@/lib/projects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const title = project?.title ?? "Project case study";
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", padding: 72, flexDirection: "column", justifyContent: "space-between", background: "#07111f", color: "#edf4fd", fontFamily: "sans-serif" }}>
      <div style={{ color: "#91c2ff", fontSize: 24 }}>Project</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 76, fontWeight: 700 }}>{title}</div>
        <div style={{ fontSize: 30, color: "#a6b4c7" }}>{project?.description ?? "Brian Bett Kipkoech · Backend-Focused Full-Stack Engineer"}</div>
      </div>
      <div style={{ color: "#64aaf5", fontSize: 24 }}>Brian Bett Kipkoech</div>
    </div>,
    size,
  );
}
