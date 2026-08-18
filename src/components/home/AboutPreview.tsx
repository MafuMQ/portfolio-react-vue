"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export function AboutPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="bg-background py-20 md:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-[1400px] px-6 transition-all duration-1000 md:px-10 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
      >
        <div
          className={`transition-all delay-100 duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">About</span>
        </div>
        
        <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className={`md:col-span-8 transition-all delay-200 duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
            <ScrollRevealText />
            
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <span className="text-sm leading-none">🌎</span>Johannesburg
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <span className="text-sm leading-none">💻</span>25+ Projects Completed
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <span className="text-sm leading-none">🤝</span>10+ Happy Clients
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <span className="text-sm leading-none">⭐</span>5+ Years Experience
              </span>
            </div>
          </div>
          
          <div className={`md:col-span-4 md:pt-3 transition-all delay-[400ms] duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
            <p className="text-pretty text-muted-foreground">
              When I&apos;m not coding, you can find me exploring new technologies, creating new open-source projects, or sharing my knowledge through mentoring. I believe in the power of technology to solve real-world problems and improve people&apos;s lives.
            </p>
            
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/about" className="group inline-flex items-center gap-2 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium transition-colors hover:border-[#0ea5e9] hover:text-[#0ea5e9]">
                More about me
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 transition-transform group-hover:translate-x-0.5">
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </Link>
              <a href="https://drive.google.com/file/d/1g0r1k8uR4Cb58ut1Ipvor8jRRFVl4aF5/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:scale-[1.02]">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                  <path d="M12 15V3"></path>
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <path d="m7 10 5 5 5-5"></path>
                </svg>
                Download resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScrollRevealText() {
  const textRef = useRef<HTMLHeadingElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!textRef.current) return;
      const rect = textRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Start revealing when the element is 80% down the screen
      const start = windowHeight * 0.8;
      // Finish revealing when the element is 30% down the screen
      const end = windowHeight * 0.3; 
      
      let currentProgress = (start - rect.top) / (start - end);
      currentProgress = Math.max(0, Math.min(1, currentProgress));
      setProgress(currentProgress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const text = "I'm Mafu, a Software Developer based in Johannesburg. I build websites and applications that are not only functional but also visually stunning. With a passion for clean code and user-centric design, I strive to create remarkable digital experiences.";
  const words = text.split(" ");
  
  return (
    <h2 
      ref={textRef}
      className="font-heading text-3xl font-medium leading-snug tracking-[-0.01em] md:text-[40px]"
    >
      {words.map((word, i) => {
        const wordProgressThreshold = i / words.length;
        const color = progress > wordProgressThreshold ? "var(--foreground)" : "var(--muted-foreground)";
        const opacity = progress > wordProgressThreshold ? 1 : 0.4;
        
        return (
          <span key={i} style={{ color, opacity }} className="transition-all duration-300">
            {word}{" "}
          </span>
        );
      })}
    </h2>
  );
}
