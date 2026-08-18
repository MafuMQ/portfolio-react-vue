"use client";
import { portfolioData } from "@/data/portfolio";
import { useEffect, useRef, useState } from "react";



export function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [visibleSection, setVisibleSection] = useState(false);
  
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisibleSection(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);
  
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const card = scrollRef.current.firstElementChild as HTMLElement;
      const scrollAmount = card ? card.offsetWidth + 24 : 400;
      
      const isAtStart = scrollLeft <= 10;
      const isAtEnd = Math.ceil(scrollLeft + clientWidth) >= scrollWidth - 10;

      if (direction === 'left') {
        if (isAtStart) {
          scrollRef.current.scrollTo({ left: scrollWidth, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        }
      } else {
        if (isAtEnd) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <section className="bg-muted/30 py-16 md:py-32">
      <div
        ref={sectionRef}
        className={`mx-auto max-w-[1400px] px-6 md:px-12 transition-all duration-1000 ${visibleSection ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="max-w-[400px] font-heading text-[clamp(2rem,4vw,2.75rem)] font-medium leading-[1.1] tracking-tight text-foreground">
              Kind words from<br />people I&apos;ve worked with
            </h2>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={() => scroll('left')}
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border/60 bg-background text-foreground transition-all hover:bg-muted"
              aria-label="Previous testimonials"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" />
                <path d="M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scroll('right')}
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border/60 bg-background text-foreground transition-all hover:bg-muted"
              aria-label="Next testimonials"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="mt-12 flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-8"
        >
          {portfolioData.testimonials.map((t) => (
            <article 
              key={t.name} 
              className="flex w-[85vw] shrink-0 flex-col rounded-[24px] bg-background p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] md:w-[480px] snap-start transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] md:p-10"
            >
              <div className="mb-6">
                <div className="font-heading text-[20px] font-medium text-foreground">{t.name}</div>
                <div className="mt-1 text-[14px] text-muted-foreground">{t.role}</div>
              </div>
              <blockquote className="text-[17px] leading-relaxed text-foreground/90">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
