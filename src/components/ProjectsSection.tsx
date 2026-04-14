"use client";

import { useState, useCallback } from "react";
import { projects, Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import ScrollReveal from "./ScrollReveal";

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const handleClose = useCallback(() => setActiveProject(null), []);

  return (
    <section
      id="projets"
      className="px-6 md:px-16 py-24 md:py-32 relative"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Subtle vertical line decoration */}
      <div
        className="absolute left-1/2 top-0 bottom-0 w-px hidden lg:block"
        style={{
          background:
            "linear-gradient(to bottom, transparent, var(--border), transparent)",
          opacity: 0.3,
        }}
      />

      <div className="max-w-[1200px] mx-auto relative">
        <ScrollReveal>
          <div className="text-center mb-20 md:mb-28">
            <div
              className="font-body uppercase tracking-[6px] mb-4"
              style={{
                fontSize: "var(--text-caption)",
                color: "var(--accent-primary)",
              }}
            >
              SELECT YOUR LEVEL
            </div>
            <h2
              className="font-display uppercase tracking-[4px]"
              style={{
                fontSize: "clamp(40px, 5vw, 64px)",
                color: "var(--text-heading)",
              }}
            >
              PROJETS
            </h2>
            <div
              className="w-24 h-[2px] mx-auto mt-6"
              style={{
                background:
                  "linear-gradient(to right, var(--accent-primary), var(--accent-tertiary))",
              }}
            />
          </div>
        </ScrollReveal>

        <div className="flex flex-col">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={i}
              reversed={i % 2 !== 0}
              onOpen={() => setActiveProject(project)}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={handleClose} />
    </section>
  );
}
