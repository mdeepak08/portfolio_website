"use client";

import { useState } from "react";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isFeatured = index === 0;
  const primaryLink = project.links?.live ?? project.links?.github;

  return (
    <article
      className={`group relative overflow-hidden border-b border-white/10 pb-8 transition-all duration-300 last:border-0 last:pb-0 ${
        isFeatured ? "mb-10" : "mb-8"
      }`}
      aria-label={`Project: ${project.title}`}
    >
      <div className="relative px-6 sm:px-7">
        <div
          className={`absolute inset-x-0 top-0 -z-10 rounded-[2rem] bg-white/[0.04] opacity-0 transition duration-300 group-hover:opacity-100 ${
            isFeatured ? "bottom-0" : "-bottom-2"
          }`}
        />

        <div className={`mb-4 ${isFeatured ? "pt-6 sm:pt-7" : "pt-2"}`}>
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-[0.26em] text-slate-500">
              {String(index + 1).padStart(2, "0")}
            </span>
            {primaryLink ? (
              <a
                href={primaryLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`heading-display mt-2 inline-flex items-center gap-2 font-semibold leading-tight text-slate-100 transition-colors duration-200 hover:text-accent ${isFeatured ? "text-2xl sm:text-[1.9rem]" : "text-lg"}`}
              >
                <span>{project.title}</span>
                <span className="inline-flex transition duration-300 group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            ) : (
              <h3 className={`heading-display mt-2 font-semibold leading-tight text-slate-100 ${isFeatured ? "text-2xl sm:text-[1.9rem]" : "text-lg"}`}>
                {project.title}
              </h3>
            )}
          </div>
        </div>

        <p className={`mb-4 leading-relaxed text-slate-400 ${isFeatured ? "max-w-2xl text-base" : "text-sm"}`}>
          {project.tagline}
        </p>

        {project.impact ? (
          <p className={`mb-4 max-w-2xl leading-relaxed text-slate-200 ${isFeatured ? "text-base" : "text-sm"}`}>
            {project.impact}
          </p>
        ) : null}

        {isFeatured ? (
          <p className="mb-5 max-w-2xl text-sm leading-relaxed text-slate-300">
            {project.summary ?? project.description[0]}
          </p>
        ) : project.summary ? (
          <p className="mb-5 max-w-2xl text-sm leading-relaxed text-slate-300">
            {project.summary}
          </p>
        ) : null}

        {project.status ? (
          <div className="mb-5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
              {project.status}
            </span>
          </div>
        ) : null}

        <div
          className={`overflow-hidden transition-all duration-400 ${
            isExpanded ? "mb-5 max-h-[540px] opacity-100" : "max-h-0 opacity-0"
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

        <div className="flex justify-end pb-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            aria-expanded={isExpanded}
            aria-label={
              isExpanded
                ? `Collapse ${project.title} details`
                : `Expand ${project.title} details`
            }
            className="text-link-arrow shrink-0 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em]"
          >
            {isExpanded ? "← Less" : "More →"}
          </button>
        </div>
      </div>
    </article>
  );
}
