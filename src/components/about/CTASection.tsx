"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { portfolioData } from "@/data/portfolio";

export function CTASection() {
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
        className={`mx-auto max-w-[1400px] flex flex-col items-center text-center px-6 md:px-12 transition-all duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        <h2 className="font-heading text-[clamp(2.5rem,5vw,3.5rem)] font-semibold tracking-tight text-foreground">
          Let&apos;s make something <span className="text-[#0ea5e9]">good.</span>
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href={`mailto:${portfolioData.personal.email}`} className="group flex h-12 items-center gap-2 rounded-full bg-foreground px-8 text-sm font-medium text-background transition-all hover:bg-foreground/90 hover:scale-105 active:scale-95">
            Say hi
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><path d="M7 17l9.2-9.2M17 16.2V7H7.8"/></svg>
          </a>
          <a href={portfolioData.personal.resumeUrl} target="_blank" rel="noopener noreferrer" className="group flex h-12 items-center gap-2 rounded-full border border-border px-8 text-sm font-medium text-foreground transition-all hover:border-[#0ea5e9] hover:text-[#0ea5e9] hover:scale-105 active:scale-95">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-y-0.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download resume
          </a>
        </div>
        <Link href="/" className="group mt-16 flex items-center justify-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-muted-foreground transition-colors hover:text-foreground">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:-translate-x-1"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          Back to work
        </Link>
      </div>
    </section>
  );
}
