"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Work", href: "/#work", id: "work" },
  { label: "Lab", href: "/#labs", id: "labs" },
  { label: "About", href: "/about", id: "about" },
]

import { portfolioData } from "@/data/portfolio";

export function Header() {
  const [dark, setDark] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  
  const pathname = usePathname()
  const isWhiteTopPage = pathname?.includes("/about")
  const [activeSection, setActiveSection] = useState(() => isWhiteTopPage ? "About" : "Work")

  useEffect(() => {
    function onScroll() {
      const threshold = window.innerHeight * 0.5
      setScrolled(window.scrollY > threshold)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (isWhiteTopPage) {
      return
    }

    const sections = navLinks.map(link => link.id)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const link = navLinks.find(l => l.id === entry.target.id)
            if (link) setActiveSection(link.label)
          }
        })
      },
      { rootMargin: "-20% 0px -60% 0px" }
    )

    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [pathname])

  function toggle() {
    setDark((prev) => {
      const next = !prev
      document.documentElement.classList.toggle("dark", next)
      return next
    })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="w-full px-3 pt-3 md:px-12">
        <div
          className={cn(
            "mx-auto flex w-full items-center justify-between rounded-full border px-4 py-2 transition-all duration-500 md:px-6 md:py-2",
            scrolled
              ? "max-w-3xl border-border/60 bg-background/80 text-foreground shadow-sm backdrop-blur-md"
              : cn(
                  "max-w-[1400px] bg-transparent",
                  isWhiteTopPage
                    ? "border-black/10 text-foreground"
                    : "border-white/10 text-white"
                )
          )}
        >
          <Link href="/" className="flex items-center gap-2 text-inherit">
            <span className="text-amber-400"></span>
            <span>{portfolioData.personal.firstName}</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm font-normal transition-colors",
                  activeSection === link.label
                    ? scrolled
                      ? "bg-foreground/10 text-foreground"
                      : isWhiteTopPage
                        ? "bg-black/10 text-foreground"
                        : "bg-white/20 text-white"
                    : "text-inherit/80 hover:text-inherit"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              className="inline-flex size-11 items-center justify-center rounded-full border border-border/60 bg-background/80 text-foreground !text-foreground backdrop-blur-xl transition-colors hover:bg-muted"
              aria-label="Toggle dark mode"
            >
              {dark ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-border/60 bg-background/80 text-foreground !text-foreground backdrop-blur-xl transition-colors hover:bg-muted md:hidden"
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {mobileOpen ? (
                  <>
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </>
                ) : (
                  <>
                    <path d="M4 8h16" />
                    <path d="M4 16h16" />
                  </>
                )}
              </svg>
            </button>

            <Link
              href="/#contact"
              className={cn(
                "hidden md:inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm backdrop-blur-sm transition-colors",
                scrolled
                  ? "border border-border/60 bg-background/80 text-foreground hover:bg-muted"
                  : isWhiteTopPage
                    ? "border border-black/10 bg-black/5 text-foreground hover:bg-black/10"
                    : "border border-white/30 bg-white/10 text-white hover:bg-white/20"
              )}
            >
              Say Hi 👋
            </Link>
          </div>
        </div>

        <div
          className={cn(
            "overflow-hidden transition-[max-height,opacity] duration-300 md:hidden",
            mobileOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <nav className="flex flex-col gap-1 rounded-2xl border border-border/60 bg-background/80 p-3 backdrop-blur-xl">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-full px-3 py-2 text-sm font-normal text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={toggle}
              className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-normal text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
            >
              {dark ? "Light Mode" : "Dark Mode"}
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}
