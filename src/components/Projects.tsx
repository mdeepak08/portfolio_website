import { projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";
import SectionWrapper from "./SectionWrapper";

export default function Projects() {
  return (
    <SectionWrapper id="projects" title="Projects">
      <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
        Selected work — click{" "}
        <span className="font-mono text-accent">More →</span> on any card to
        expand the full case study.
      </p>

      <div className="mt-8 space-y-5">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}
