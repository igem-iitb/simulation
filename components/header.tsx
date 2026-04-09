const navItems = [
  { label: "Overview", href: "#overview" },
  { label: "Research", href: "#research" },
  { label: "Design", href: "#design" },
  { label: "Process", href: "#process" },
  { label: "Results", href: "#results" },
  { label: "Team", href: "#team" },
];

export function Header() {
  return (
    <header className="surface-panel shrink-0 rounded-[2rem]">
      <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-neutral-300 sm:h-14 sm:w-14 lg:h-16 lg:w-16" />
          <div className="leading-none">
            <p className="text-[1.85rem] font-extrabold tracking-[-0.06em] text-black sm:text-[2.15rem] lg:text-[2.5rem]">
              iGEM
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-black/75 sm:text-sm lg:text-base">
              IIT Bombay
            </p>
          </div>
        </div>

        <nav className="hidden items-center gap-5 text-sm font-medium text-black/75 lg:flex xl:gap-7 xl:text-base">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition hover:text-black"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#process"
            className="group relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full border border-black/45 bg-white/90 px-1.5 py-1.5 shadow-[0_10px_30px_rgba(9,17,28,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(9,17,28,0.12)] sm:min-h-14 sm:px-2"
          >
            <span className="absolute inset-0 bg-gradient-to-br from-white via-white/80 to-slate-100/90" />
            <span className="relative flex min-w-[9.75rem] items-center justify-center rounded-full border border-black/55 px-4 py-2 text-left text-[0.95rem] font-semibold leading-[1.05] text-black sm:min-w-[11.5rem] sm:px-5 sm:py-2.5 sm:text-base">
              <span>
                Direct to the
                <span className="block">process</span>
              </span>
            </span>
          </a>

          <details className="group relative lg:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-black/15 bg-white/70 text-black transition hover:bg-white [&::-webkit-details-marker]:hidden">
              <span className="sr-only">Open navigation menu</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path strokeLinecap="round" d="M4 7h16" />
                <path strokeLinecap="round" d="M4 12h16" />
                <path strokeLinecap="round" d="M4 17h16" />
              </svg>
            </summary>

            <nav className="surface-panel absolute right-0 top-[calc(100%+0.75rem)] z-20 w-[min(18rem,calc(100vw-2rem))] rounded-[1.5rem] p-2">
              <div className="flex flex-col">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="rounded-[1rem] px-4 py-3 text-sm font-medium text-black/75 transition hover:bg-black/[0.04] hover:text-black sm:text-base"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
