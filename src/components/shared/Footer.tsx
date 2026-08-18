import { portfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-court text-white">
      <div className="mx-auto max-w-[1400px] px-6 pt-24 pb-12 md:px-12 md:pt-32">
        <a
          href={`mailto:${portfolioData.personal.email}`}
          className="group inline-flex items-center gap-4 font-heading text-[clamp(4rem,10vw,8.1rem)] font-semibold leading-none tracking-tight text-white transition-opacity hover:opacity-80"
        >
          Say hello
          <svg width="0.75em" height="0.75em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2"><path d="M7 17l9.2-9.2M17 16.2V7H7.8"/></svg>
        </a>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-sm opacity-60">Email</div>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="text-white hover:underline"
            >{portfolioData.personal.email}</a>
          </div>
          <div>
            <div className="text-sm opacity-60">Elsewhere</div>
            <div className="flex gap-4">
              <a
                href={portfolioData.socials.find(s => s.name === "LinkedIn")?.url || "#"}
                className="text-white hover:underline"
              >
                LinkedIn
              </a>
              <a
                href={portfolioData.socials.find(s => s.name === "GitHub")?.url || "#"}
                className="text-white hover:underline"
              >
                GitHub
              </a>
            </div>
          </div>
          <div>
            <div className="text-sm opacity-60">Based in</div>
            <div className="text-white">{portfolioData.personal.location}</div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 text-sm opacity-60 md:flex-row">
          <span>&copy; {portfolioData.personal.copyrightYear} {portfolioData.personal.name}</span>
          <span className="text-center md:text-right">
            Design inspired by <a href="https://michaeltsirakis.com" target="_blank" rel="noopener noreferrer" className="underline transition-colors hover:text-white">Michael Tsirakis</a>.
            <span className="hidden md:inline"> &bull; </span><br className="md:hidden" />
            Made with ❤️ in Johannesburg
          </span>
        </div>
      </div>
    </footer>
  )
}
