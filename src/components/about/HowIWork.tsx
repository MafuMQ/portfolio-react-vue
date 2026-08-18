"use client";
import { portfolioData } from "@/data/portfolio";
import { useEffect, useRef, useState } from "react";




export function HowIWork() {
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
          <span className="text-[11px] tracking-[0.2em] uppercase text-[#0ea5e9] font-medium">Approach</span>
          <h2 className="mt-4 font-heading text-[clamp(2.5rem,5vw,3.5rem)] font-medium tracking-tight text-foreground">
            How I work.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {portfolioData.howIWork.map((item) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.title}
                className="group flex flex-col rounded-[24px] border border-border/50 bg-card p-8 md:p-10 transition-all duration-300 hover:-translate-y-1.5 hover:border-border hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_12px_40px_rgb(255,255,255,0.05)]"
              >
                <div className="mb-6 flex size-12 shrink-0 items-center justify-center rounded-full bg-[#0ea5e9]/10 text-[#0ea5e9] transition-colors duration-300 group-hover:bg-[#0ea5e9] group-hover:text-white">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-heading text-[22px] font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-[#0ea5e9]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
