"use client";
import { portfolioData } from "@/data/portfolio";
import { useEffect, useRef, useState } from "react";




export function OffClock() {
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
    <section className="bg-background py-16 md:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-[1400px] px-6 md:px-12 transition-all duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        <div>
          <span className="text-[11px] tracking-[0.2em] uppercase text-[#0ea5e9] font-medium">Beyond the screen</span>
          <h2 className="mt-4 font-heading text-[clamp(2.5rem,5vw,3.5rem)] font-medium tracking-tight text-foreground">
            Off the clock.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {portfolioData.offClock.map((fact) => {
            const Icon = fact.icon;
            return (
              <div 
                key={fact.label} 
                className="group flex items-center gap-5 rounded-[24px] border border-border/50 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0ea5e9]/30 hover:shadow-[0_8px_30px_rgb(14,165,233,0.1)]"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#0ea5e9]/10 text-[#0ea5e9] transition-colors duration-300 group-hover:bg-[#0ea5e9] group-hover:text-white">
                  <Icon className="size-5" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="text-[15px] font-semibold text-foreground">{fact.label}</div>
                  <div className="text-[14px] text-muted-foreground">{fact.value}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
