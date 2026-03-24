"use client";

import { useEffect, useState } from "react";

interface ScrollSpyProps {
  sectionIds: string[];
  children: (activeId: string) => React.ReactNode;
}

export default function ScrollSpy({ sectionIds, children }: ScrollSpyProps) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) {
      return;
    }

    let ticking = false;

    const updateActiveSection = () => {
      const probe = window.innerHeight * 0.32;
      let nextActive = sections[0].id;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probe) {
          nextActive = section.id;
        }
      }

      setActiveId((current) => (current === nextActive ? current : nextActive));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveSection);
        ticking = true;
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sectionIds]);

  return <>{children(activeId)}</>;
}
