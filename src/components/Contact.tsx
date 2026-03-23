"use client";

import { useState } from "react";
import { siteConfig, socialLinks } from "@/lib/data";
import SectionWrapper from "./SectionWrapper";
import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons";

function SocialIcon({ icon }: { icon: "github" | "linkedin" | "email" }) {
  switch (icon) {
    case "github": return <GithubIcon size={18} />;
    case "linkedin": return <LinkedinIcon size={18} />;
    case "email": return <MailIcon size={18} />;
  }
}

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Opens mail client with pre-filled data
    const subject = encodeURIComponent(`Message from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <SectionWrapper id="contact" title="Contact">
      <div>
        <p className="mb-2 leading-relaxed text-slate-300">
          I&apos;m open to roles in AI/ML engineering, full-stack development,
          and research engineering. If you have something interesting — a
          problem worth solving, a role worth exploring, or just want to talk —
          reach out.
        </p>
        <p className="mb-10 text-sm text-slate-400">
          Response time: usually within 24 hours.
        </p>

        <div className="mb-12 flex flex-wrap gap-4">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              target={social.icon !== "email" ? "_blank" : undefined}
              rel={social.icon !== "email" ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 font-mono text-sm text-slate-200 transition-all duration-200 hover:border-accent/50 hover:text-accent"
            >
              <span className="text-slate-500 transition-colors group-hover:text-accent">
                <SocialIcon icon={social.icon} />
              </span>
              {social.label === "Email" ? siteConfig.email : social.label}
            </a>
          ))}
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
          <h3 className="mb-6 font-mono text-sm font-semibold tracking-[0.22em] text-slate-100">
            Send a message
          </h3>

          {submitted ? (
            <div className="text-center py-8">
              <p className="font-mono text-sm text-accent">
                ✓ Opening your email client...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <FormField
                  label="Name"
                  id="contact-name"
                  type="text"
                  value={formState.name}
                  onChange={(v) => setFormState((s) => ({ ...s, name: v }))}
                  required
                  placeholder="Your name"
                />
                <FormField
                  label="Email"
                  id="contact-email"
                  type="email"
                  value={formState.email}
                  onChange={(v) => setFormState((s) => ({ ...s, email: v }))}
                  required
                  placeholder="your@email.com"
                />
              </div>
              <FormField
                label="Message"
                id="contact-message"
                type="textarea"
                value={formState.message}
                onChange={(v) => setFormState((s) => ({ ...s, message: v }))}
                required
                placeholder="What would you like to discuss?"
              />
              <button
                type="submit"
                className="mt-4 rounded-full bg-accent px-6 py-3 font-mono text-sm font-semibold text-slate-950 transition-colors duration-200 hover:bg-cyan-300 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>

      <footer className="mt-16 border-t border-white/10 pt-8" role="contentinfo">
        <p className="text-center font-mono text-xs text-slate-500">
          Built with Next.js · Deployed on Vercel ·{" "}
          <span className="text-accent">deepakmadabathula.com</span>
        </p>
      </footer>
    </SectionWrapper>
  );
}

function FormField({
  label,
  id,
  type,
  value,
  onChange,
  required,
  placeholder,
}: {
  label: string;
  id: string;
  type: "text" | "email" | "textarea";
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  placeholder?: string;
}) {
  const baseClass =
    "w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 font-mono text-sm text-slate-200 placeholder:text-slate-500 transition-colors duration-200 focus:border-accent/60 focus:outline-none";

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-xs uppercase tracking-[0.2em] text-slate-400"
      >
        {label}
        {required && (
          <span className="text-accent ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {type === "textarea" ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          placeholder={placeholder}
          rows={4}
          aria-required={required}
          className={`${baseClass} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          placeholder={placeholder}
          aria-required={required}
          className={baseClass}
        />
      )}
    </div>
  );
}
