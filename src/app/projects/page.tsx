import type { Metadata } from "next";
import { candidateProfile } from "@content/profile";
import { ArchiveView } from "@/components/projects/archive-view";

export const metadata: Metadata = {
  title: "Arsip Proyek & Eksplorasi",
  description: `Daftar lengkap proyek nyata, proyek klien, studi NDA, dan eksplorasi teknis oleh ${candidateProfile.fullName}.`,
};

export default function ProjectsArchivePage() {
  return <ArchiveView />;
}
