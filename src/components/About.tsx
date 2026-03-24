import SectionWrapper from "./SectionWrapper";

export default function About() {
  return (
    <SectionWrapper id="about" title="About">
      <div className="max-w-2xl space-y-5">
        <p className="leading-relaxed text-slate-300">
          I&apos;m a computer engineer finishing my{" "}
          <span className="font-medium text-slate-100">
            MS in Computer Engineering at NYU
          </span>{" "}
          (graduating May 2026, GPA 3.70), having completed my B.Tech in ECE at
          SASTRA University in India. My work sits at the intersection of
          machine intelligence and production software - I care about systems
          that are not just smart, but{" "}
          <span className="font-medium text-accent">
            reliable, verifiable, and shippable
          </span>
          .
        </p>

        <p className="leading-relaxed text-slate-300">
          Currently, I&apos;m deep in{" "}
          <span className="font-medium text-slate-100">
          agentic AI systems, LLMs, RAG pipelines, and multimodal learning
          </span>
          . Most recently I was a Software Engineer at{" "}
          <span className="font-medium text-slate-100">MyMem</span>, where I
          built an LLM-backed agentic retrieval pipeline - citation-grounded,
          streamed, and production-deployed.
        </p>

        <p className="leading-relaxed text-slate-300">
          My engineering philosophy: understand the problem fully before
          reaching for a framework. I&apos;ve trained transformers from scratch,
          built REST platforms from zero, and deployed containerized agents to
          Kubernetes - because knowing how something works underneath makes you
          dramatically better at building on top of it.
        </p>

        <p className="leading-relaxed text-slate-300">
          When I&apos;m not building, I&apos;m usually reading papers, and
          occasionally losing to myself at chess.
        </p>
      </div>

      <div className="mt-10 grid max-w-3xl gap-6 border-t border-white/10 pt-8 sm:grid-cols-[1.1fr_1fr]">
        <div className="space-y-4">
          <p className="eyebrow-label">Selected Proof</p>
          <ul className="space-y-3 text-sm leading-relaxed text-slate-400" role="list">
            <li className="proof-row">
              <span className="proof-label">Recent role</span>
              <span className="proof-value">Software Engineer at MyMem</span>
            </li>
            <li className="proof-row">
              <span className="proof-label">Core strengths</span>
              <span className="proof-value">Agents, retrieval, multimodal systems</span>
            </li>
            <li className="proof-row">
              <span className="proof-label">Engineering style</span>
              <span className="proof-value">Reliable, verifiable, deployment-ready</span>
            </li>
          </ul>
        </div>

        <div className="grid gap-4">
        <EducationCard
          degree="MS, Computer Engineering"
          school="New York University"
          detail="GPA 3.70 · May 2026"
        />
        <EducationCard
          degree="B.Tech, Electronics & Comm."
          school="SASTRA University"
          detail="India"
        />
        </div>
      </div>
    </SectionWrapper>
  );
}

function EducationCard({
  degree,
  school,
  detail,
}: {
  degree: string;
  school: string;
  detail: string;
}) {
  return (
    <div className="border-l border-white/10 pl-4 transition duration-300 hover:border-accent/40">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-accent/80">
        {degree}
      </p>
      <p className="mt-3 text-sm font-medium text-slate-100">{school}</p>
      <p className="mt-1 text-sm text-slate-400">{detail}</p>
    </div>
  );
}
