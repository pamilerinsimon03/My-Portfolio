"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Github, ExternalLink, ZoomIn, ChevronLeft, ChevronRight, ArrowRight, FileText } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { motion, useInView } from "framer-motion";
import { projects as allProjects, Project } from "@/constants/projects";

function FullScreenImageViewer({
  images,
  initialIndex,
  open,
  onOpenChange,
}: {
  images: string[];
  initialIndex: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [currentIndex, setCurrentIndex] = React.useState(initialIndex);

  React.useEffect(() => {
    if (open) {
      setCurrentIndex(initialIndex);
    }
  }, [open, initialIndex]);

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 border-0 bg-transparent max-w-[90vw] h-auto flex items-center justify-center">
        <DialogTitle className="sr-only">Project Image Viewer</DialogTitle>
        <div className="relative w-full max-w-screen-xl max-h-screen flex items-center justify-center">
          <Image
            src={images[currentIndex]}
            alt={`Project image ${currentIndex + 1}`}
            width={1600}
            height={1000}
            className="w-auto h-auto max-w-[90vw] max-h-[90vh] object-contain rounded-lg"
          />
          {images.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/50 text-white hover:bg-black/75"
                onClick={goToPrevious}
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/50 text-white hover:bg-black/75"
                onClick={goToNext}
              >
                <ChevronRight className="h-8 w-8" />
              </Button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [isFullScreenOpen, setIsFullScreenOpen] = React.useState(false);
  const [initialImageIndex, setInitialImageIndex] = React.useState(0);
  const [api, setApi] = React.useState<CarouselApi>();

  const plugins = React.useMemo(
    () => [Autoplay({ delay: 2500, stopOnInteraction: true, playOnInit: false })],
    []
  );

  const handleMouseEnter = () => {
    if (!api) return;
    api.plugins().autoplay?.play();
  };

  const handleMouseLeave = () => {
    if (!api) return;
    api.plugins().autoplay?.stop();
  };

  const handleImageClick = (index: number) => {
    setInitialImageIndex(index);
    setIsFullScreenOpen(true);
  };

  const visibleStack = project.stack.slice(0, 6);
  const extraCount = project.stack.length - visibleStack.length;

  return (
    <>
      <Card
        className="overflow-hidden transition-all duration-300 ease-in-out flex flex-col h-full hover:shadow-xl border-border/70"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <CardContent className="p-0 flex-grow">
          <Carousel setApi={setApi} plugins={plugins} className="w-full">
            <CarouselContent>
              {project.images.map((image, index) => (
                <CarouselItem key={image}>
                  <div
                    className="relative group cursor-zoom-in bg-muted/50 aspect-[16/10] overflow-hidden"
                    onClick={() => handleImageClick(index)}
                  >
                    <Image
                      src={image}
                      alt={`${project.title} screenshot ${index + 1}`}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <ZoomIn className="text-white w-9 h-9 drop-shadow-md" />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {project.images.length > 1 && (
              <>
                <CarouselPrevious className="left-2 bg-black/50 text-white hover:bg-black/70 border-none" />
                <CarouselNext className="right-2 bg-black/50 text-white hover:bg-black/70 border-none" />
              </>
            )}
          </Carousel>

          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="outline" className="text-xs border-primary/40 text-primary">
                  {project.focus}
                </Badge>
                {!project.liveUrl && (
                  <span className="text-xs text-muted-foreground font-medium">
                    Institutional System
                  </span>
                )}
              </div>
              <h3 className="text-xl font-bold font-headline">
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-primary transition-colors"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {visibleStack.map((tech) => (
                <Badge key={tech} variant="secondary" className="text-xs">
                  {tech}
                </Badge>
              ))}
              {extraCount > 0 && (
                <Badge variant="outline" className="text-xs text-muted-foreground">
                  +{extraCount} more
                </Badge>
              )}
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-wrap items-center justify-between gap-2 bg-secondary/20 border-t border-border/50 p-4 mt-auto">
          <Button size="sm" asChild className="gap-2">
            <Link href={`/projects/${project.slug}`}>
              <FileText className="h-4 w-4" />
              <span>Case Study</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <Button variant="outline" size="sm" asChild className="gap-1.5">
                <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </Link>
              </Button>
            )}
            {project.liveUrl && (
              <Button variant="secondary" size="sm" asChild className="gap-1.5">
                <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  <span>Live</span>
                </Link>
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>

      <FullScreenImageViewer
        images={project.images}
        initialIndex={initialImageIndex}
        open={isFullScreenOpen}
        onOpenChange={setIsFullScreenOpen}
      />
    </>
  );
}

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="w-full py-12 md:py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <motion.div
          className="flex flex-col items-center justify-center space-y-4 text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-2">
            <motion.h2
              className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Selected Works
            </motion.h2>
            <motion.p
              className="max-w-[780px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Production web applications and product design case studies covering quantitative analytics, institutional security, digital commerce, and edge AI.
            </motion.p>
          </div>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {allProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
