import { experience } from "@/lib/data";
import SectionWrapper from "./SectionWrapper";

export default function Experience() {
  return (
    <SectionWrapper id="experience" title="Experience">
      <div className="group/list">
        {experience.map((entry, i) => (
          <article
            key={i}
            className="group relative mb-6 grid gap-4 rounded-3xl px-4 py-5 transition duration-300 md:grid-cols-8 md:gap-6 lg:hover:!opacity-100 lg:group-hover/list:opacity-50"
          >
            <div className="absolute inset-0 -z-10 rounded-3xl border border-transparent bg-white/[0.02] opacity-0 transition duration-300 group-hover:border-white/10 group-hover:bg-white/[0.05] group-hover:opacity-100" />

            <div className="md:col-span-2">
              <time className="font-mono text-xs uppercase tracking-[0.22em] text-slate-500">
                {entry.dateRange}
              </time>
            </div>

            <div className="md:col-span-6">
              <header>
                <h3 className="text-base font-medium leading-snug text-slate-100 transition duration-300 group-hover:text-accent">
                  {entry.role}
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  {entry.company}
                  <span className="ml-2 text-slate-500">
                    · {entry.location}
                  </span>
                </p>
              </header>

              <ul className="mt-4 space-y-3" role="list">
                {entry.bullets.map((bullet, j) => (
                  <li
                    key={j}
                    className="flex gap-3 text-sm leading-relaxed text-slate-400"
                  >
                    <span
                      className="mt-1.5 shrink-0 font-mono text-xs text-accent"
                      aria-hidden="true"
                    >
                      ▸
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                {entry.tech.map((t) => (
                  <span key={t} className="tech-tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
