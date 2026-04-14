"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { Project } from "@/data/projects";
import StarRating from "./StarRating";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[9997] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="absolute inset-0 cursor-pointer"
            style={{ background: "rgba(0, 0, 0, 0.85)" }}
            onClick={onClose}
          />

          <motion.div
            className="relative w-full max-w-[900px] max-h-[90vh] overflow-y-auto"
            style={{
              background: "var(--bg-surface)",
              border: `1px solid ${project.accentColor}30`,
              borderRadius: "var(--radius-md)",
            }}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div
              className="relative px-8 pt-8 pb-6 md:px-12 md:pt-12 md:pb-8"
              style={{
                borderBottom: `1px solid ${project.accentColor}20`,
              }}
            >
              <button
                onClick={onClose}
                className="absolute top-4 right-4 md:top-6 md:right-6 cursor-pointer transition-colors"
                style={{
                  color: "var(--text-dim)",
                  fontSize: "24px",
                  lineHeight: 1,
                  background: "none",
                  border: "none",
                  transitionDuration: "var(--duration-micro)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = project.accentColor;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--text-dim)";
                }}
              >
                ×
              </button>

              <div
                className="font-body uppercase tracking-[3px] mb-4"
                style={{
                  fontSize: "var(--text-caption)",
                  color: project.accentColor,
                }}
              >
                {project.level}
              </div>

              <h2
                className="font-display uppercase tracking-[3px]"
                style={{
                  fontSize: "clamp(28px, 4vw, 48px)",
                  color: "var(--text-heading)",
                }}
              >
                {project.title}
              </h2>

              {/* Meta info */}
              <div
                className="font-body uppercase tracking-[2px] mt-2 flex flex-wrap gap-4"
                style={{
                  fontSize: "var(--text-caption)",
                  color: "var(--text-dim)",
                }}
              >
                <span>{project.client}</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-body uppercase tracking-[2px] px-3 py-1"
                    style={{
                      fontSize: "var(--text-caption)",
                      color: project.accentColor,
                      border: `1px solid ${project.accentColor}35`,
                      borderRadius: "var(--radius-sm)",
                      background: `${project.accentColor}08`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-4">
                <StarRating rating={project.difficulty} />
                <span
                  className="font-body uppercase tracking-[2px]"
                  style={{
                    fontSize: "var(--text-caption)",
                    color: "var(--text-dim)",
                  }}
                >
                  {project.role}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="px-8 py-8 md:px-12 md:py-10 space-y-10">
              <div>
                <SectionLabel
                  icon="◆"
                  label="BRIEF"
                  color={project.accentColor}
                />
                <p
                  className="font-body leading-[1.8] mt-3"
                  style={{
                    fontSize: "var(--text-body)",
                    color: "var(--text-primary)",
                  }}
                >
                  {project.brief}
                </p>
              </div>

              <div>
                <SectionLabel
                  icon="→"
                  label="APPROCHE"
                  color={project.accentColor}
                />
                <p
                  className="font-body leading-[1.8] mt-3"
                  style={{
                    fontSize: "var(--text-body)",
                    color: "var(--text-muted)",
                  }}
                >
                  {project.approach}
                </p>
              </div>

              <div>
                <SectionLabel
                  icon="⚠"
                  label="DÉFIS"
                  color={project.accentColor}
                />
                <p
                  className="font-body leading-[1.8] mt-3"
                  style={{
                    fontSize: "var(--text-body)",
                    color: "var(--text-muted)",
                  }}
                >
                  {project.challenges}
                </p>
              </div>

              {/* Tools used */}
              <div>
                <SectionLabel
                  icon="⚙"
                  label="OUTILS"
                  color={project.accentColor}
                />
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-body uppercase tracking-[1px] px-4 py-2"
                      style={{
                        fontSize: "var(--text-caption)",
                        color: "var(--text-primary)",
                        background: "var(--bg-elevated)",
                        border: "1px solid var(--border)",
                        borderRadius: "var(--radius-sm)",
                      }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer VHS bar */}
            <div
              className="h-[3px] relative overflow-hidden"
              style={{ borderRadius: "0 0 var(--radius-md) var(--radius-md)" }}
            >
              <div
                className="absolute inset-y-0 left-0"
                style={{ width: "30%", background: project.accentColor }}
              />
              <div
                className="absolute inset-y-0"
                style={{
                  left: "32%",
                  width: "10%",
                  background: project.accentColor,
                  opacity: 0.3,
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SectionLabel({
  icon,
  label,
  color,
}: {
  icon: string;
  label: string;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span style={{ color, fontSize: "14px" }}>{icon}</span>
      <span
        className="font-display uppercase tracking-[3px]"
        style={{
          fontSize: "13px",
          color: "var(--text-heading)",
        }}
      >
        {label}
      </span>
      <div
        className="flex-1 h-[1px]"
        style={{
          background: `linear-gradient(to right, ${color}40, transparent)`,
        }}
      />
    </div>
  );
}
