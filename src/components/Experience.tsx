import { experience } from "@/lib/data";
import SectionWrapper from "./SectionWrapper";

export default function Experience() {
  return (
    <SectionWrapper id="experience" title="Experience">
      <div className="group/list">
        {experience.map((entry, i) => (
          <article
            key={i}
            className="group relative mb-8 grid gap-4 border-b border-white/10 pb-8 transition duration-300 last:border-0 last:pb-0 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8 lg:hover:!opacity-100 lg:group-hover/list:opacity-45"
          >
            <div className="absolute -inset-x-4 -inset-y-3 -z-10 rounded-3xl bg-white/[0.04] opacity-0 transition duration-300 group-hover:opacity-100" />

            <div>
              <time className="[font-family:var(--font-cormorant-garamond)] whitespace-nowrap text-[1.05rem] font-semibold tracking-[0.08em] text-slate-300/90 md:text-[1.15rem]">
                {entry.dateRange}
              </time>
            </div>

            <div>
              <header>
                <h3 className="heading-display inline-flex items-center gap-2 text-[1.02rem] font-semibold leading-snug text-slate-100 transition duration-300 group-hover:text-accent">
                  <span>{entry.role}</span>
                  <span className="inline-flex -translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                    ↗
                  </span>
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  {entry.company}
                  <span className="ml-2 text-slate-500">
                    · {entry.location}
                  </span>
                </p>
              </header>

              {entry.highlight ? (
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                  {entry.highlight}
                </p>
              ) : null}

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
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
