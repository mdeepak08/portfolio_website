import { skills } from "@/lib/data";
import SectionWrapper from "./SectionWrapper";

export default function Skills() {
  return (
    <SectionWrapper id="skills" title="Skills">
      <div className="space-y-6">
        {skills.map((category) => (
          <div
            key={category.category}
            className="grid gap-4 border-b border-white/10 pb-6 last:border-0 last:pb-0 md:grid-cols-[180px_1fr]"
          >
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              {category.category}
            </h3>
            <div className="flex flex-wrap gap-2" role="list" aria-label={`${category.category} skills`}>
              {category.skills.map((skill) => (
                <SkillPill key={skill} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

function SkillPill({ skill }: { skill: string }) {
  return (
    <span
      role="listitem"
      className="inline-flex cursor-default items-center gap-2 rounded-full border border-white/10 bg-slate-950/30 px-3 py-1.5 font-mono text-xs text-slate-300 transition duration-200 hover:border-accent/40 hover:bg-white/[0.04] hover:text-slate-100"
    >
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70"
        aria-hidden="true"
      />
      {skill}
    </span>
  );
}
