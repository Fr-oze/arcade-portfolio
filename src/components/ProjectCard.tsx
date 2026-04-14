"use client";

import { useRef, useState, useEffect } from "react";
import { Project } from "@/data/projects";
import StarRating from "./StarRating";
import ScrollReveal from "./ScrollReveal";

interface ProjectCardProps {
  project: Project;
  index: number;
  reversed: boolean;
  onOpen: () => void;
}

export default function ProjectCard({
  project,
  index,
  reversed,
  onOpen,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isHovered) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isHovered]);

  const isEven = index % 2 === 0;
  const hasVideo = project.videoSrc && !videoError;

  return (
    <ScrollReveal>
      <div className="relative" style={{ padding: "60px 0" }}>
        {/* Separator */}
        {index > 0 && (
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 flex items-center gap-4"
            style={{ width: "80%" }}
          >
            <div
              className="flex-1 h-px"
              style={{
                background: `linear-gradient(to right, transparent, ${project.accentColor}40, transparent)`,
              }}
            />
            <span
              className="font-display text-[10px] tracking-[4px] uppercase"
              style={{ color: project.accentColor, opacity: 0.5 }}
            >
              ◆
            </span>
            <div
              className="flex-1 h-px"
              style={{
                background: `linear-gradient(to right, transparent, ${project.accentColor}40, transparent)`,
              }}
            />
          </div>
        )}

        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`relative flex flex-col ${
            reversed ? "md:flex-row-reverse" : "md:flex-row"
          } gap-8 md:gap-12 items-center p-8 md:p-12 rounded-lg overflow-hidden transition-all duration-500`}
          style={{
            background: isEven
              ? "linear-gradient(135deg, rgba(28,28,28,0.8), rgba(20,20,20,0.95))"
              : "linear-gradient(135deg, rgba(20,20,20,0.95), rgba(28,28,28,0.8))",
            border: `1px solid ${
              isHovered ? project.accentColor + "60" : "var(--border)"
            }`,
            boxShadow: isHovered
              ? `0 0 40px ${project.accentColor}15, inset 0 0 60px ${project.accentColor}05`
              : "none",
          }}
        >
          {/* Mouse-follow glow */}
          {isHovered && (
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-500"
              style={{
                background: `radial-gradient(600px circle at ${glowPos.x}% ${glowPos.y}%, ${project.accentColor}10, transparent 70%)`,
              }}
            />
          )}

          {/* Accent side bar */}
          <div
            className={`absolute top-0 ${reversed ? "right-0" : "left-0"} w-[3px] h-full`}
            style={{
              background: `linear-gradient(to bottom, transparent, ${project.accentColor}, transparent)`,
              opacity: isHovered ? 0.8 : 0.3,
              transition: "opacity 0.4s ease",
            }}
          />

          {/* Video / Placeholder */}
          <div className="w-full md:w-1/2 relative z-10">
            <div
              className="relative w-full overflow-hidden transition-all cursor-pointer"
              style={{
                aspectRatio: "16/9",
                background: `linear-gradient(135deg, var(--bg-elevated), ${project.accentColor}08)`,
                border: `1px solid ${isHovered ? project.accentColor + "40" : "var(--border)"}`,
                borderRadius: "var(--radius-md)",
                transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              onClick={onOpen}
            >
              {hasVideo && (
                <video
                  ref={videoRef}
                  src={project.videoSrc}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onError={() => setVideoError(true)}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                  style={{ opacity: isHovered ? 1 : 0.6 }}
                />
              )}

              {/* Play overlay */}
              <div
                className="absolute inset-0 flex items-center justify-center transition-all duration-300"
                style={{
                  background: isHovered
                    ? "rgba(0,0,0,0.15)"
                    : hasVideo
                      ? "rgba(0,0,0,0.4)"
                      : "transparent",
                }}
              >
                <span
                  className="transition-all duration-300"
                  style={{
                    color: project.accentColor,
                    opacity: isHovered ? 0.9 : 0.5,
                    fontSize: hasVideo ? "36px" : "48px",
                    transform: isHovered ? "scale(1.15)" : "scale(1)",
                    filter: isHovered
                      ? `drop-shadow(0 0 10px ${project.accentColor}60)`
                      : "none",
                  }}
                >
                  ▶
                </span>
              </div>

              {/* Corner accents */}
              <div
                className="absolute top-2 left-2 w-4 h-4 border-t border-l transition-opacity duration-300"
                style={{
                  borderColor: project.accentColor,
                  opacity: isHovered ? 0.6 : 0.15,
                }}
              />
              <div
                className="absolute bottom-2 right-2 w-4 h-4 border-b border-r transition-opacity duration-300"
                style={{
                  borderColor: project.accentColor,
                  opacity: isHovered ? 0.6 : 0.15,
                }}
              />
            </div>
          </div>

          {/* Text content */}
          <div className="w-full md:w-1/2 relative z-10">
            <span
              className="absolute font-display leading-none pointer-events-none select-none transition-opacity duration-500"
              style={{
                fontSize: "clamp(80px, 10vw, 140px)",
                color: project.accentColor,
                opacity: isHovered ? 0.15 : 0.07,
                top: "-30px",
                left: reversed ? "auto" : "-10px",
                right: reversed ? "-10px" : "auto",
              }}
            >
              {project.number}
            </span>

            <div
              className="font-body uppercase tracking-[3px] mb-2 relative"
              style={{
                fontSize: "var(--text-caption)",
                color: project.accentColor,
              }}
            >
              {project.level}
            </div>

            <h3
              className="font-display uppercase tracking-[3px] relative cursor-pointer transition-all duration-300"
              style={{
                fontSize: "clamp(28px, 3vw, 40px)",
                color: isHovered ? project.accentColor : "var(--text-heading)",
              }}
              onClick={onOpen}
            >
              {project.title}
            </h3>

            <div
              className="font-body uppercase tracking-[2px] mt-1"
              style={{
                fontSize: "var(--text-caption)",
                color: "var(--text-dim)",
              }}
            >
              {project.category} — {project.year}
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

            <p
              className="font-body mt-5 leading-[1.8] max-w-[480px]"
              style={{
                fontSize: "var(--text-body)",
                color: "var(--text-muted)",
              }}
            >
              {project.description}
            </p>

            <div className="mt-5">
              <StarRating rating={project.difficulty} />
            </div>

            <button
              onClick={onOpen}
              className="mt-5 font-display uppercase tracking-[2px] cursor-pointer transition-all duration-300 inline-flex items-center gap-2"
              style={{
                fontSize: "12px",
                color: project.accentColor,
                background: "none",
                border: `1px solid ${project.accentColor}`,
                borderRadius: "var(--radius-md)",
                padding: "10px 24px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = project.accentColor;
                e.currentTarget.style.color = "var(--bg-primary)";
                e.currentTarget.style.boxShadow = `0 0 20px ${project.accentColor}40`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "none";
                e.currentTarget.style.color = project.accentColor;
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              VOIR LE LEVEL →
            </button>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
