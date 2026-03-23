"use client";

import { navLinks, socialLinks, siteConfig } from "@/lib/data";
import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons";
import ScrollSpy from "./ScrollSpy";

function SocialIcon({ icon }: { icon: "github" | "linkedin" | "email" }) {
  switch (icon) {
    case "github":
      return <GithubIcon />;
    case "linkedin":
      return <LinkedinIcon />;
    case "email":
      return <MailIcon />;
  }
}

export default function Sidebar() {
  const sectionIds = navLinks.map((l) => l.href.replace("#", ""));

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
      <ScrollSpy sectionIds={sectionIds}>
        {(activeId) => (
          <>
            <div>
              <a href="#" className="inline-block" aria-label="Back to top">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-accent/80">
                  Deepak M
                </p>
                <h1 className="mt-4 max-w-xl text-4xl font-bold tracking-tight text-heading sm:text-5xl xl:text-6xl">
                  {siteConfig.name}
                </h1>
              </a>

              <div className="mt-4 max-w-xl space-y-4">
                <h2 className="text-lg font-medium tracking-tight text-slate-100 sm:text-xl">
                  {siteConfig.role}
                </h2>
                <p className="max-w-md text-base leading-relaxed text-slate-300">
                  {siteConfig.tagline}
                </p>
                <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                  MS Computer Engineering at NYU. Building agentic AI systems,
                  LLM products, and full-stack experiences that stay fast,
                  readable, and production-ready.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-accent/60 hover:bg-accent/10 hover:text-accent"
                >
                  View Projects
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-white/30 hover:text-slate-100"
                >
                  {siteConfig.email}
                </a>
              </div>

              <nav aria-label="Main navigation" className="mt-16 hidden lg:block">
                <ul className="w-max" role="list">
                  {navLinks.map((link) => {
                    const id = link.href.replace("#", "");
                    const isActive = activeId === id;

                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          aria-current={isActive ? "location" : undefined}
                          className={`group flex items-center py-3 text-xs font-semibold uppercase tracking-[0.3em] transition-all duration-300 ${
                            isActive
                              ? "text-slate-100"
                              : "text-slate-500 hover:text-slate-200"
                          }`}
                        >
                          <span
                            className={`mr-4 block h-px transition-all duration-300 ${
                              isActive
                                ? "w-16 bg-slate-100"
                                : "w-8 bg-slate-600 group-hover:w-16 group-hover:bg-slate-200"
                            }`}
                            aria-hidden="true"
                          />
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="mt-10 flex items-center gap-5 lg:mt-0" aria-label="Social links">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target={social.icon !== "email" ? "_blank" : undefined}
                  rel={social.icon !== "email" ? "noopener noreferrer" : undefined}
                  className="text-slate-500 transition duration-200 hover:-translate-y-1 hover:text-slate-200 focus-visible:text-slate-100"
                >
                  <SocialIcon icon={social.icon} />
                </a>
              ))}
            </div>
          </>
        )}
      </ScrollSpy>
    </header>
  );
}
