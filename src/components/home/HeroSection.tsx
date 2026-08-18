import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink text-white">
      <video
        className="absolute inset-0 size-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source
          src="/home/hero.mp4"
          type="video/mp4"
        />
      </video>

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(rgba(0,0,0,0) 0%, rgba(0,0,0,0) 50%, oklab(0.14 -0.007 -0.019 / 0.5) 100%)',
        }}
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{
          background:
            "linear-gradient(to bottom, transparent, var(--color-background))",
        }}
      />

      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-24 md:px-12 md:pb-32">
        <h1 className="font-heading text-[clamp(2.5rem,7.2vw,6.3rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
          Mafu Q. Mbangeni.
          <br />
          Software Developer.
        </h1>
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed opacity-80">
          Software Developer & Graphic Designer. Based in Johannesburg.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#work"
            className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition-opacity hover:opacity-90"
          >
            View my work
          </a>
          <Link
            href="/about"
            className="inline-flex items-center rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white transition-opacity hover:bg-white/10"
          >
            About me
          </Link>
        </div>
      </div>
    </section>
  );
}
