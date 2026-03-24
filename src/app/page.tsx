import About from "@/components/About";
import Contact from "@/components/Contact";
import CursorGlow from "@/components/CursorGlow";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Sidebar from "@/components/Sidebar";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <CursorGlow />
      <a
        href="#content"
        className="absolute left-4 top-4 z-50 -translate-y-24 rounded-full border border-accent/40 bg-slate-950 px-4 py-3 text-xs font-semibold uppercase tracking-[0.28em] text-slate-100 transition focus-visible:translate-y-0"
      >
        Skip to Content
      </a>

      <div className="mx-auto min-h-screen max-w-screen-2xl px-6 py-12 md:px-10 md:py-16 lg:px-12 lg:py-0 xl:px-16">
        <div className="lg:flex lg:justify-between lg:gap-10 xl:gap-16">
          <Sidebar />

          <main
            id="content"
            className="page-enter pt-16 lg:w-[52%] lg:py-16 xl:py-20 2xl:py-24"
            role="main"
            aria-label="Portfolio content"
          >
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
          </main>
        </div>
      </div>
    </>
  );
}
