import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { candidateProfile } from "@content/profile";
import { getNextProject, getProjectBySlug } from "@content/projects";
import { isNdaUnlockedOnServer } from "@/lib/nda-auth.server";
import { getProtectedCaseStudyOnServer } from "@/lib/nda-content.server";
import { CaseStudyView } from "@/components/case-study/case-study-view";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Proyek Tidak Ditemukan" };
  }

  return {
    title: project.title.id,
    description: project.summary.id,
    openGraph: {
      title: `${project.title.id} — ${candidateProfile.fullName}`,
      description: project.summary.id,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  let ndaUnlocked = false;
  let resolvedCaseStudy = project.caseStudy ?? null;

  if (project.ndaProtected) {
    ndaUnlocked = await isNdaUnlockedOnServer(project.slug);
    resolvedCaseStudy = ndaUnlocked
      ? getProtectedCaseStudyOnServer(project.slug)
      : null;
  }

  const nextProject = getNextProject(project.slug);

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title.en,
    headline: project.title.id,
    description: project.summary.en,
    datePublished: `${project.year}-01-01`,
    author: {
      "@type": "Person",
      name: candidateProfile.fullName,
      url: candidateProfile.domain,
    },
    keywords: project.tools.join(", "),
    url: `${candidateProfile.domain}/projects/${project.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }}
      />
      <CaseStudyView
        project={project}
        resolvedCaseStudy={resolvedCaseStudy}
        ndaUnlocked={ndaUnlocked}
        nextProject={nextProject}
      />
    </>
  );
}
