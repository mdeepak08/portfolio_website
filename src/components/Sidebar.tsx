"use client";

import { motion } from "framer-motion";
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
  const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <header className="desktop-rail relative min-h-[calc(100svh-6rem)] pb-12 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:w-[48%] lg:flex-col lg:justify-between lg:py-12 xl:py-16 2xl:py-24">
      <ScrollSpy sectionIds={sectionIds}>
        {(activeId) => (
          <>
            <motion.div
              className="desktop-rail-main relative z-10 max-w-xl"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.08,
                    delayChildren: 0.08,
                  },
                },
              }}
            >
              <motion.a
                href="#"
                className="inline-block"
                aria-label="Back to top"
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
                }}
              >
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.34em] text-accent/80">
                  Deepak M
                </p>
                <h1 className="desktop-rail-title heading-display mt-4 max-w-lg text-4xl font-bold tracking-tight text-heading sm:text-5xl xl:text-[4.35rem] xl:leading-[0.95]">
                  {siteConfig.name}
                </h1>
              </motion.a>

              <motion.div
                className="desktop-rail-intro mt-4 max-w-xl space-y-4"
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
                }}
              >
                <h2 className="heading-display max-w-md text-lg font-semibold tracking-tight text-slate-100 sm:text-xl">
                  {siteConfig.role}
                </h2>
                <p className="max-w-md text-base leading-relaxed text-slate-300">
                  {siteConfig.tagline}
                </p>
                <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                  NYU graduate student focused on agentic AI, RAG, multimodal
                  learning, and product-quality engineering.
                </p>
              </motion.div>

              <motion.div
                className="desktop-rail-actions mt-6 flex flex-wrap gap-3 xl:mt-8"
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
                }}
              >
                <a
                  href="#projects"
                  className="button-primary"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="button-secondary"
                >
                  Contact Me
                </a>
              </motion.div>

              <motion.div
                className="desktop-rail-meta mt-6 grid max-w-md grid-cols-1 gap-3 text-sm text-slate-400 sm:grid-cols-2 xl:mt-8"
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
                }}
              >
                <div>
                  <p className="eyebrow-label">Current Focus</p>
                  <p className="mt-1 text-slate-300">
                    RAG, agents, evals, product UX
                  </p>
                </div>
                <div>
                  <p className="eyebrow-label">Open To</p>
                  <p className="mt-1 text-slate-300">
                    AI/ML and research engineering roles
                  </p>
                </div>
              </motion.div>

              <nav aria-label="Main navigation" className="desktop-rail-nav mt-12 hidden lg:block xl:mt-16">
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
                            className={`mr-4 block h-px transition-all duration-500 ${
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
            </motion.div>

            <motion.div
              className="desktop-rail-social relative z-10 mt-8 flex items-center gap-5 lg:mt-0"
              aria-label="Social links"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.35 }}
            >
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
            </motion.div>
          </>
        )}
      </ScrollSpy>
    </header>
  );
}
