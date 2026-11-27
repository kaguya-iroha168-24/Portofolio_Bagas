import type { Metadata } from "next";
import { candidateProfile } from "@content/profile";
import { ResumeView } from "@/components/resume/resume-view";

export const metadata: Metadata = {
  title: "CV Digital & Unduh PDF",
  description: `Curriculum Vitae interaktif, ramah cetak, dan unduhan PDF ATS-friendly (< 5 MB) milik ${candidateProfile.fullName}.`,
};

export default function ResumePage() {
  return <ResumeView />;
}
