export function Hero() {
  return (
    <section className="flex min-h-0 flex-1 items-center py-4 sm:py-6 lg:py-8">
      <div className="mx-auto flex w-full max-w-6xl min-h-0 flex-col items-center justify-center text-center">
        <h1 className="hero-balance max-w-[11ch] text-[clamp(3.95rem,17vw,7.4rem)] font-black leading-[0.9] tracking-[-0.06em] text-black sm:max-w-[12ch] sm:text-[clamp(4.8rem,12vw,7.4rem)]">
          turn bacteria
          <span className="block">into tiny protein</span>
          <span className="block">factories</span>
        </h1>

        <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row">
          <a
            href="https://igem-iitb.in"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-w-[240px] items-center justify-center rounded-full border border-black bg-transparent px-8 py-3.5 text-base font-semibold text-white shadow-[0_16px_32px_rgba(9,17,28,0.18)] transition hover:-translate-y-0.5  sm:min-w-[260px] sm:text-lg"
          >
            Direct to iGEM IITB
          </a>
        </div>
      </div>
    </section>
  );
}
