"use client";
import { portfolioData } from "@/data/portfolio";
import { useEffect, useRef, useState, useCallback } from "react";

export function LabsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Intersection observer for section fade in
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Update active index on scroll
  const handleScroll = useCallback(() => {
    if (!carouselRef.current) return;
    const scrollLeft = carouselRef.current.scrollLeft;
    // Find the closest child to the scroll position
    const children = Array.from(carouselRef.current.children);
    let minDiff = Infinity;
    let newIndex = 0;
    children.forEach((child, index) => {
      // Using offsetLeft relative to the container for accuracy
      const childLeft = (child as HTMLElement).offsetLeft;
      // We also account for the container's own padding/offset if any, but scrollLeft + container offset works.
      // Usually scrollLeft matches offsetLeft of the snapped child.
      const diff = Math.abs(childLeft - scrollLeft - carouselRef.current!.offsetLeft);
      if (diff < minDiff) {
        minDiff = diff;
        newIndex = index;
      }
    });
    setActiveIndex(newIndex);
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll();
    }
    return () => carousel?.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Auto-scroll
  useEffect(() => {
    // Only auto-scroll on mobile where it's not a grid and not hovered/touched
    if (isHovered || window.innerWidth >= 768) return;

    const interval = setInterval(() => {
      if (!carouselRef.current) return;
      const nextIndex = (activeIndex + 1) % portfolioData.labs.length;
      const children = Array.from(carouselRef.current.children);
      if (children[nextIndex]) {
        const nextChild = children[nextIndex] as HTMLElement;
        carouselRef.current.scrollTo({
          left: nextChild.offsetLeft - carouselRef.current.offsetLeft,
          behavior: "smooth"
        });
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [activeIndex, isHovered]);

  const scrollTo = (index: number) => {
    if (!carouselRef.current) return;
    const children = Array.from(carouselRef.current.children);
    if (children[index]) {
      const targetChild = children[index] as HTMLElement;
      carouselRef.current.scrollTo({
        left: targetChild.offsetLeft - carouselRef.current.offsetLeft,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="labs" className="bg-ink py-10 text-white md:py-16">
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
        
        <div 
          className="relative mt-12"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
        >
          <div 
            ref={carouselRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto md:grid md:grid-cols-3 md:snap-none"
          >
            {portfolioData.labs.map((app) => (
              <a
                key={app.name}
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block w-[80vw] max-w-[420px] shrink-0 snap-start transition-transform duration-300 hover:scale-[1.02] md:w-auto md:max-w-none"
              >
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
                  {app.image ? (
                    <img src={app.image} alt={app.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-5xl font-heading font-semibold opacity-15">
                      {app.name[0]}
                    </div>
                  )}
                </div>
                <div className="mt-4">
                  <div className="font-heading text-lg font-semibold">{app.name}</div>
                  <div className="mt-1 text-sm opacity-60">{app.desc}</div>
                  <div className="mt-2 font-mono text-xs uppercase tracking-[0.24em] opacity-40">{app.tags}</div>
                </div>
              </a>
            ))}
          </div>

          {/* Dots Indicator (Mobile Only) */}
          <div className="mt-8 flex items-center justify-center gap-2 md:hidden">
            {portfolioData.labs.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index ? "w-6 bg-white" : "w-2 bg-white/30"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
