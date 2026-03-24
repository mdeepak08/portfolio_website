interface SectionWrapperProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function SectionWrapper({
  id,
  title,
  children,
  className = "",
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`section-shell scroll-mt-24 ${className}`}
      aria-label={title}
    >
      <div className="section-mobile-heading">
        <h2 className="section-kicker">{title}</h2>
      </div>
      {children}
    </section>
  );
}
