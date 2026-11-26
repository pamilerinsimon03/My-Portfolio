"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  ZoomIn,
  CheckCircle2,
  AlertCircle,
  Layers,
} from "lucide-react";

interface CaseStudyViewProps {
  project: Project;
  prevProject: Project | null;
  nextProject: Project | null;
}

export function CaseStudyView({ project, prevProject, nextProject }: CaseStudyViewProps) {
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);
  const gallery = project.caseStudy.walkthrough;

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? gallery.length - 1 : lightboxIndex - 1);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === gallery.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <article className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl space-y-14">
        {/* Back Link */}
        <div>
          <Button variant="ghost" size="sm" asChild className="-ml-3 gap-2 text-muted-foreground hover:text-foreground">
            <Link href="/#projects">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Selected Works</span>
            </Link>
          </Button>
        </div>

        {/* Hero Header */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-primary text-primary-foreground">{project.focus}</Badge>
            {!project.liveUrl && (
              <Badge variant="outline">Institutional Deployment</Badge>
            )}
          </div>

          <div className="space-y-3">
            <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl leading-relaxed">
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            {project.liveUrl && (
              <Button asChild className="gap-2">
                <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  <span>Visit Live Application</span>
                </Link>
              </Button>
            )}
            {project.githubUrl && (
              <Button variant="outline" asChild className="gap-2">
                <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                  <span>View Source Code</span>
                </Link>
              </Button>
            )}
          </div>

          {/* Primary Cover */}
          <div
            onClick={() => openLightbox(0)}
            className="relative group cursor-zoom-in w-full aspect-[16/9] rounded-xl overflow-hidden border border-border bg-black/5 dark:bg-black/40 shadow-md"
          >
            <Image
              src={project.coverImage}
              alt={`${project.title} primary screenshot`}
              fill
              priority
              className="object-contain transition-transform duration-500 group-hover:scale-[1.01]"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
              <ZoomIn className="h-10 w-10 text-white drop-shadow" />
            </div>
          </div>
        </header>

        {/* 1. Overview */}
        <section className="space-y-6">
          <SectionHeading number="01" title="Overview" />
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
            {project.caseStudy.overview.summary}
          </p>

          <Card className="bg-card/80 border-border/70">
            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Role
                </h3>
                <p className="text-base font-medium">{project.caseStudy.overview.role}</p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Deployment & Access
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.caseStudy.overview.deploymentNote}
                </p>
              </div>
              <div className="md:col-span-2 space-y-2 pt-2 border-t border-border/50">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 2. Problem and Constraints */}
        <section className="space-y-5">
          <SectionHeading number="02" title="Problem and Constraints" />
          <ul className="space-y-3">
            {project.caseStudy.problemAndConstraints.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-4 rounded-lg bg-card/60 border border-border/60"
              >
                <AlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-base leading-relaxed text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. Architecture and Key Decisions */}
        <section className="space-y-5">
          <SectionHeading number="03" title="Architecture and Key Decisions" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {project.caseStudy.architectureAndDecisions.map((decision) => (
              <Card key={decision.title} className="h-full border-border/70">
                <CardContent className="p-6 space-y-2.5">
                  <div className="flex items-center gap-2 text-primary">
                    <Layers className="h-4 w-4 shrink-0" />
                    <h3 className="font-headline font-bold text-lg text-foreground">
                      {decision.title}
                    </h3>
                  </div>
                  <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                    {decision.detail}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 4. Core Features and Walkthrough */}
        <section className="space-y-6">
          <SectionHeading number="04" title="Core Features and Walkthrough" />
          <div className="grid grid-cols-1 gap-8">
            {gallery.map((shot, idx) => (
              <Card key={shot.src} className="overflow-hidden border-border/70">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                  <div
                    onClick={() => openLightbox(idx)}
                    className={`relative group cursor-zoom-in bg-muted/50 overflow-hidden ${
                      shot.device === "mobile"
                        ? "lg:col-span-5 h-[420px] flex items-center justify-center p-4"
                        : "lg:col-span-7 aspect-[16/10]"
                    }`}
                  >
                    {shot.device === "mobile" ? (
                      <div className="relative h-full aspect-[390/844] rounded-xl overflow-hidden border border-border shadow-md">
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          fill
                          className="object-cover object-top"
                          sizes="390px"
                        />
                      </div>
                    ) : (
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        className="object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                        sizes="(max-width: 1024px) 100vw, 600px"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <ZoomIn className="h-8 w-8 text-white drop-shadow" />
                    </div>
                  </div>
                  <div className="lg:col-span-5 p-6 space-y-3">
                    <Badge variant="outline" className="text-xs uppercase">
                      {shot.device === "mobile" ? "Mobile 390x844" : "Desktop View"}
                    </Badge>
                    <h3 className="font-headline text-xl font-bold">{shot.title}</h3>
                    <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                      {shot.caption}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* 5. Outcome and Current State */}
        <section className="space-y-5">
          <SectionHeading number="05" title="Outcome and Current State" />
          <div className="p-6 rounded-xl bg-primary/5 border border-primary/20 space-y-3">
            {project.caseStudy.outcomeAndState.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="text-base leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Prev / Next Navigation */}
        <nav className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between gap-4">
          {prevProject ? (
            <Button variant="outline" asChild className="justify-start gap-2 h-auto py-3 px-4">
              <Link href={`/projects/${prevProject.slug}`}>
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <div className="text-left">
                  <span className="text-xs text-muted-foreground block">Previous Case Study</span>
                  <span className="font-headline font-semibold">{prevProject.title}</span>
                </div>
              </Link>
            </Button>
          ) : (
            <div />
          )}

          {nextProject && (
            <Button variant="outline" asChild className="justify-end gap-2 h-auto py-3 px-4">
              <Link href={`/projects/${nextProject.slug}`}>
                <div className="text-right">
                  <span className="text-xs text-muted-foreground block">Next Case Study</span>
                  <span className="font-headline font-semibold">{nextProject.title}</span>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </Button>
          )}
        </nav>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Dialog open={lightboxIndex !== null} onOpenChange={(open) => !open && closeLightbox()}>
          <DialogContent className="p-0 border-0 bg-transparent max-w-[92vw] h-auto flex items-center justify-center">
            <DialogTitle className="sr-only">
              {gallery[lightboxIndex].title}
            </DialogTitle>
            <div className="relative w-full max-w-screen-xl max-h-screen flex items-center justify-center">
              <Image
                src={gallery[lightboxIndex].src}
                alt={gallery[lightboxIndex].alt}
                width={1600}
                height={1000}
                className="w-auto h-auto max-w-[90vw] max-h-[88vh] object-contain rounded-lg"
              />
              {gallery.length > 1 && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-black/60 text-white hover:bg-black/80"
                    onClick={showPrev}
                  >
                    <ChevronLeft className="h-7 w-7" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-black/60 text-white hover:bg-black/80"
                    onClick={showNext}
                  >
                    <ChevronRight className="h-7 w-7" />
                  </Button>
                </>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </article>
  );
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-code font-semibold px-2.5 py-1 rounded bg-primary/10 text-primary">
        {number}
      </span>
      <h2 className="text-2xl sm:text-3xl font-headline font-bold tracking-tight">{title}</h2>
    </div>
  );
}
