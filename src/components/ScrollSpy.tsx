"use client";

import { useState, useEffect, useRef } from "react";

interface ScrollSpyProps {
  sectionIds: string[];
  children: (activeId: string) => React.ReactNode;
}

export default function ScrollSpy({ sectionIds, children }: ScrollSpyProps) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-22% 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observerRef.current?.observe(section));

    return () => observerRef.current?.disconnect();
  }, [sectionIds]);

  return <>{children(activeId)}</>;
}
