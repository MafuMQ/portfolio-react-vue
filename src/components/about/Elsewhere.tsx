"use client";
import { portfolioData } from "@/data/portfolio";
import { useEffect, useRef, useState } from "react";



export function Elsewhere() {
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
    <section className="border-t border-border bg-background py-12 md:py-16">
      <div
        ref={ref}
        className={`mx-auto max-w-[1400px] px-6 md:px-12 transition-all duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        <h2 className="font-heading text-[clamp(1.5rem,3vw,2.25rem)] font-semibold tracking-tight">
          Also showing up elsewhere.
        </h2>
        <ul className="mt-8">
          {portfolioData.elsewhere.map((item, i) => (
            <li
              key={i}
              className={`grid items-center gap-6 py-3 md:grid-cols-[120px_1fr_2fr] ${
                i < portfolioData.elsewhere.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <span className="text-sm text-court">{item.type}</span>
              <span className="font-heading font-semibold">{item.org}</span>
              <span className="text-sm text-muted-foreground">{item.desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
