"use client";
import { useEffect, useRef, useState } from "react";

import { portfolioData } from "@/data/portfolio";

export function AboutHero() {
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
    <section className="relative pt-32 pb-16 md:pt-44 md:pb-24">
      <div
        ref={ref}
        className={`mx-auto max-w-[1400px] px-6 md:px-12 transition-all duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-start">
          <div>
            <img
              src={portfolioData.personal.aboutImage}
              alt={portfolioData.personal.name}
              className="w-full object-cover rounded-3xl"
              style={{ aspectRatio: portfolioData.personal.aboutImageRatio }}
            />
            <p className="mt-3 text-sm text-muted-foreground">{portfolioData.personal.aboutImageCaption}</p>
          </div>
          <div>
            <h1 className="font-heading text-[clamp(2rem,4.6vw,4.05rem)] font-semibold leading-[0.95] tracking-tight">
              {portfolioData.about.heroTitle}
            </h1>
            <div className="mt-6 space-y-1">
              {portfolioData.about.heroSkills.map((skill, i) => (
                <h2 key={i} className="font-heading text-[clamp(1.25rem,2vw,1.5rem)] font-medium text-court">
                  {skill}
                </h2>
              ))}
            </div>
            <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
              {portfolioData.about.bio[0]}
            </p>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
              {portfolioData.about.bio[1]}
            </p>
            <blockquote className="mt-8 border-l-2 border-foreground/20 pl-6 text-[15px] leading-relaxed text-muted-foreground italic">
              &ldquo;{portfolioData.about.quote}&rdquo;
            </blockquote>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${portfolioData.personal.email}`} className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all hover:bg-foreground/90 hover:scale-[1.02]">
                Say hi
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><path d="M7 17l9.2-9.2M17 16.2V7H7.8"/></svg>
              </a>
              <a href={portfolioData.personal.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-opacity hover:opacity-80">
                Download resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
