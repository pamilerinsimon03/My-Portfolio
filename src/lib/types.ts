export type ProjectFocus = "Web Engineering & AI" | "Security & Systems" | "E-Commerce & Product" | "Edge AI & Healthcare";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  title: string;
  caption: string;
  device: "desktop" | "mobile";
}

export interface ProjectCaseStudy {
  overview: {
    summary: string;
    role: string;
    timeline?: string;
    deploymentNote: string;
  };
  problemAndConstraints: string[];
  architectureAndDecisions: {
    title: string;
    detail: string;
  }[];
  walkthrough: ProjectScreenshot[];
  outcomeAndState: string[];
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  focus: ProjectFocus;
  stack: string[];
  coverImage: string;
  images: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudy: ProjectCaseStudy;
}
