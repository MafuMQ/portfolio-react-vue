"use client";
import { portfolioData } from "@/data/portfolio";
import { useEffect, useRef, useState } from "react";

interface WorkCard {
  title: string;
  description: string;
  tags: string;
  year: string;
  logo?: string;
  logoAlt?: string;
  poster: string;
  gradient: string;
  href?: string;
  liveUrl?: string;
  sourceUrl?: string;
  frame?: "tablet" | "phone";
}

export function WorkSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" className="bg-background py-12 md:py-16">
      <div
        ref={sectionRef}
        className={`mx-auto max-w-[1400px] px-6 transition-all duration-700 ease-out md:px-12 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div>
          <span className="text-sm tracking-widest uppercase opacity-50">
            Portfolio
          </span>
          <h2 className="mt-4 font-heading text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight">
            Selected work
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed opacity-60">
            Work I am most proud of.
          </p>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {portfolioData.projects.map((card) => (
            <WorkCardItem key={card.href} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkCardItem({ card }: { card: WorkCard }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    videoRef.current?.play().catch(() => { });
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      className="group block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="group/card relative aspect-[4/3] overflow-hidden rounded-2xl p-4 sm:p-5 md:p-6 transition-transform duration-200 active:scale-[0.98]"
        style={{ background: card.gradient }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 15%, white, transparent 55%)",
          }}
        />
        <div className="relative z-[1] flex h-full w-full items-center justify-center transition-transform duration-[900ms] ease-out group-hover/card:scale-[1.03] group-active/card:scale-[1.03]">
          {card.frame === "phone" ? (
            <div className="w-[50%] max-w-[230px] translate-y-[10%] sm:w-[46%] md:w-[44%]">
              <div className="relative mx-auto w-full max-w-[300px]">
                <div className="rounded-[clamp(24px,11%,36px)] bg-[oklch(0.09_0.01_255)] p-[3.5%] shadow-[0_24px_48px_-22px_rgba(0,0,0,0.55)] ring-1 ring-black/40">
                  <div className="relative overflow-hidden rounded-[clamp(20px,8.5%,30px)] bg-black">
                    <div className="absolute left-1/2 top-[3%] z-10 h-[3.5%] w-[24%] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/5"></div>
                    <span className="relative block h-full w-full">
                      <img
                        src={card.poster}
                        alt=""
                        className="block aspect-[9/19.5] w-full object-cover object-top"
                      />
                      <video
                        ref={videoRef}
                        className="absolute inset-0 block h-full w-full object-cover object-top opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
                        muted
                        loop
                        playsInline
                      />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-[90%]">
              <div className="relative mx-auto w-full">
                <div className="rounded-[1.2rem] bg-[oklch(0.08_0.01_255)] p-[7px] shadow-[0_22px_48px_-28px_rgba(0,0,0,0.45)] ring-1 ring-black/25">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[0.95rem] bg-black">
                    <div className="absolute left-1/2 top-1.5 z-10 h-[3px] w-10 -translate-x-1/2 rounded-full bg-white/20"></div>
                    <span className="relative block h-full w-full">
                      <img
                        src={card.poster}
                        alt=""
                        className="absolute inset-0 block h-full w-full object-cover"
                      />
                      <video
                        ref={videoRef}
                        className="absolute inset-0 block h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
                        muted
                        loop
                        playsInline
                      />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-500 group-hover/card:opacity-100 group-active/card:opacity-100" />
        <div className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center opacity-0 transition-all duration-500 group-hover/card:opacity-100 group-active/card:opacity-100">
          <div className="flex flex-col gap-3 translate-y-2 transition-transform duration-500 group-hover/card:translate-y-0 group-active/card:translate-y-0">
            {card.liveUrl && (
              <a
                href={card.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto flex w-48 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink shadow-lg hover:bg-gray-100 transition-colors"
              >
                View live demo
                <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
              </a>
            )}
            {card.sourceUrl && (
              <a
                href={card.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto flex w-48 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink shadow-lg hover:bg-gray-100 transition-colors"
              >
                View source
                <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
              </a>
            )}
            {card.href && card.href !== "#" && (
              <a
                href={card.href}
                className="pointer-events-auto flex w-48 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink shadow-lg hover:bg-gray-100 transition-colors"
              >
                View case study
                <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="group/meta mt-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
            {card.logo && (
              <>
                <img
                  src={card.logo}
                  alt={card.logoAlt || ""}
                  className="h-[16px] w-auto self-center object-contain"
                  loading="lazy"
                />
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>{card.tags}</span>
          </div>
          <span className="shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {card.year}
          </span>
        </div>
        <div className="mt-3 flex items-start justify-between gap-4">
          <h3 className="font-heading text-[28px] font-medium leading-tight tracking-tight text-foreground transition-colors duration-300 group-hover/meta:text-[#0ea5e9]">
            {card.title}
          </h3>
          <svg
            className="mt-1.5 h-6 w-6 shrink-0 -translate-x-4 text-[#0ea5e9] opacity-0 transition-all duration-300 group-hover/meta:translate-x-0 group-hover/meta:opacity-100"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 7h10v10" />
            <path d="M7 17 17 7" />
          </svg>
        </div>
        <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted-foreground">
          {card.description}
        </p>
      </div>
    </div>
  );
}
