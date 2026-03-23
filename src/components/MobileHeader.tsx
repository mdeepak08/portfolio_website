"use client";

import { useState } from "react";
import { navLinks, socialLinks, siteConfig } from "@/lib/data";
import { GithubIcon, LinkedinIcon, MailIcon, MenuIcon, XIcon } from "./Icons";

function SocialIcon({ icon }: { icon: "github" | "linkedin" | "email" }) {
  switch (icon) {
    case "github": return <GithubIcon size={18} />;
    case "linkedin": return <LinkedinIcon size={18} />;
    case "email": return <MailIcon size={18} />;
  }
}

export default function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className="lg:hidden sticky top-0 z-50 bg-bg/95 backdrop-blur-md border-b border-border"
      role="banner"
    >
      <div className="flex items-center justify-between px-6 py-4">
        <a href="#" aria-label="Back to top" className="hover:text-accent transition-colors">
          <span className="font-mono text-sm font-semibold text-heading tracking-tight">
            {siteConfig.name.split(" ")[0]}
            <span className="text-accent">.</span>
          </span>
        </a>

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="text-subtle hover:text-accent transition-colors p-1 focus-visible:text-accent"
        >
          {isOpen ? <XIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile menu drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="Navigation menu"
        className={`absolute top-full left-0 right-0 bg-surface border-b border-border transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="px-6 py-6">
          <ul className="space-y-1 mb-8" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-3 font-mono text-sm font-medium text-text hover:text-accent transition-colors border-b border-border/50 tracking-wide"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target={social.icon !== "email" ? "_blank" : undefined}
                rel={social.icon !== "email" ? "noopener noreferrer" : undefined}
                className="text-subtle hover:text-accent transition-colors"
              >
                <SocialIcon icon={social.icon} />
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
