import { projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";
import SectionWrapper from "./SectionWrapper";

export default function Projects() {
  return (
    <SectionWrapper id="projects" title="Projects">
      <div className="max-w-3xl border-t border-white/10 pt-6">
        <p className="eyebrow-label">Selected Case Studies</p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
          These projects are the strongest examples of how I think through
          applied AI systems: model design, retrieval quality, operator-facing
          UX, and the infrastructure needed to ship them reliably.
        </p>
      </div>

      <div className="mt-8 space-y-5">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}
