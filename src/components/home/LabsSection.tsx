"use client";
import { portfolioData } from "@/data/portfolio";
import { useEffect, useRef, useState } from "react";



export function LabsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="labs" className="bg-ink py-20 text-white md:py-32">
      <div
        ref={sectionRef}
        className={`mx-auto max-w-[1400px] px-6 transition-all duration-1000 md:px-12 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div>
          <span className="text-sm tracking-widest uppercase opacity-50">Lab</span>
          <h2 className="mt-4 font-heading text-[clamp(2rem,4.3vw,3.5rem)] font-semibold tracking-tight">
            Projects I designed &amp; built.
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed opacity-60">
            Passion projects I built, for myself and maybe for you.
          </p>
        </div>
        <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto md:grid md:grid-cols-3 md:snap-none">
          {portfolioData.labs.map((app) => (
            <a
              key={app.href}
              href={app.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block w-[75vw] max-w-[320px] shrink-0 snap-start transition-transform duration-300 hover:scale-[1.02] md:w-auto md:max-w-none"
            >
              <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
                <div className="flex h-full items-center justify-center text-5xl font-heading font-semibold opacity-15">
                  {app.name[0]}
                </div>
              </div>
              <div className="mt-4">
                <div className="font-heading text-lg font-semibold">{app.name}</div>
                <div className="mt-1 text-sm opacity-60">{app.desc}</div>
                <div className="mt-2 font-mono text-xs uppercase tracking-[0.24em] opacity-40">{app.tags}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
