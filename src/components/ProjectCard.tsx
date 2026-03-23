"use client";

import { useState } from "react";
import type { Project } from "@/types";
import { ArrowUpRightIcon } from "./Icons";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06] ${
        project.featured ? "hover:shadow-[0_10px_50px_rgba(15,23,42,0.35)]" : ""
      }`}
      aria-label={`Project: ${project.title}`}
    >
      <div
        className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-accent/60 via-accent/20 to-transparent"
        aria-hidden="true"
      />

      <div className="p-6 sm:p-7">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-[0.26em] text-slate-500">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-lg font-medium leading-tight text-slate-100 transition-colors duration-200 group-hover:text-accent">
              {project.title}
            </h3>
          </div>

          <div className="flex gap-2 shrink-0">
            {project.links?.github && (
              <a
                href={project.links.github}
                aria-label={`${project.title} GitHub repository`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 text-slate-500 transition-colors hover:text-accent"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            )}
            {project.links?.live && (
              <a
                href={project.links.live}
                aria-label={`${project.title} live demo`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 text-slate-500 transition-colors hover:text-accent"
              >
                <ArrowUpRightIcon />
              </a>
            )}
          </div>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-slate-400">
          {project.tagline}
        </p>

        <div
          className={`overflow-hidden transition-all duration-400 ${
            isExpanded ? "mb-5 max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
          aria-hidden={!isExpanded}
        >
          <ul className="space-y-3 border-t border-white/10 pt-5" role="list">
            {project.description.map((item, i) => (
              <li
                key={i}
                className="flex gap-3 text-sm leading-relaxed text-slate-400"
              >
                <span
                  className="mt-1.5 shrink-0 font-mono text-xs text-accent"
                  aria-hidden="true"
                >
                  ▸
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.tech.map((t) => (
              <span key={t} className="tech-tag">
                {t}
              </span>
            ))}
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            aria-expanded={isExpanded}
            aria-label={
              isExpanded
                ? `Collapse ${project.title} details`
                : `Expand ${project.title} details`
            }
            className="shrink-0 rounded-full border border-white/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-slate-300 transition-colors hover:border-accent/50 hover:text-accent whitespace-nowrap"
          >
            {isExpanded ? "← Less" : "More →"}
          </button>
        </div>
      </div>
    </article>
  );
}
