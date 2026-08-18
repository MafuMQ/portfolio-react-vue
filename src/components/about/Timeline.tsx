"use client";
import { portfolioData } from "@/data/portfolio";
import { useEffect, useRef, useState } from "react";



export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="border-t border-border bg-background py-16 md:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-[1400px] px-6 md:px-12 transition-all duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-heading text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight">
            A working decade.
          </h2>
          <span className="rounded-full border border-border px-4 py-1.5 text-xs font-medium tracking-wide">
            {portfolioData.timeline.headerSub}
          </span>
        </div>
        <ul className="mt-10">
          {portfolioData.timeline.experiences.map((exp, i) => (
            <li
              key={exp.company}
              className={`group flex flex-col items-start gap-2 py-6 px-4 -mx-4 transition-colors hover:bg-muted/40 md:grid md:grid-cols-[140px_minmax(200px,1fr)_2fr_140px] md:items-center md:gap-6 md:py-8 ${
                i < portfolioData.timeline.experiences.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground w-full">
                {exp.year}
              </span>
              <span className="font-heading text-2xl font-medium text-foreground md:text-3xl w-full">
                {exp.company}
              </span>
              <span className="text-[14px] text-muted-foreground md:text-[15px] w-full">
                {exp.role}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground w-full md:text-right">
                {exp.location}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
