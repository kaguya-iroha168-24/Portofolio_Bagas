import { ImageResponse } from "next/og";
import { candidateProfile } from "@content/profile";
import { getProjectBySlug } from "@content/projects";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title.id ?? "Studi Kasus Portofolio";
  const summary = project?.summary.id ?? candidateProfile.credibilityLine.id;
  const metrics = project?.keyMetrics.slice(0, 3) ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0F19",
          color: "#F8FAFC",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 22, fontWeight: 700, color: "#60A5FA" }}>
            CASE STUDY · {project?.category ?? "ENGINEERING"} ({project?.year ?? "2025"})
          </span>
          <span style={{ fontSize: 20, color: "#CBD5E1" }}>{candidateProfile.fullName}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 48, fontWeight: 700, lineHeight: 1.15, color: "#FFFFFF" }}>
            {title}
          </div>
          <div style={{ fontSize: 22, lineHeight: 1.45, color: "#94A3B8" }}>
            {summary}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "28px",
            borderTop: "2px solid #1E293B",
            paddingTop: "24px",
          }}
        >
          {metrics.map((m) => (
            <div
              key={m.value}
              style={{
                display: "flex",
                flexDirection: "column",
                backgroundColor: "#111827",
                border: "1px solid #334155",
                borderRadius: 14,
                padding: "14px 22px",
              }}
            >
              <span style={{ fontSize: 28, fontWeight: 700, color: "#60A5FA" }}>{m.value}</span>
              <span style={{ fontSize: 15, color: "#CBD5E1" }}>{m.label.id}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
