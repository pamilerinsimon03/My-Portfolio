import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { CaseStudyView } from "@/components/projects/case-study-view";
import { getProjectBySlug, projects } from "@/constants/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project Not Found | Olaniran Pamilerin",
    };
  }
  return {
    title: `${project.title} Case Study | Olaniran Pamilerin`,
    description: project.description,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <div className="flex flex-col min-h-[100dvh] bg-background overflow-x-hidden">
      <Header />
      <main className="flex-1 w-full overflow-x-hidden">
        <CaseStudyView
          project={project}
          prevProject={prevProject}
          nextProject={nextProject}
        />
      </main>
      <Footer />
    </div>
  );
}
