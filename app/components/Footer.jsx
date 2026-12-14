function CreditLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative text-[var(--site-link)] hover:text-[var(--site-heading)] font-medium transition-all duration-300 hover:shadow-[0_0_8px_var(--site-glow-strong)] hover:scale-105 border-b border-transparent hover:border-[var(--site-accent)] group"
    >
      <span className="relative z-9">{children}</span>
      <span className="absolute inset-0 bg-gradient-to-r from-[var(--site-primary)]/0 via-[var(--site-accent)]/10 to-[var(--site-primary)]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
    </a>
  );
}

export default function Footer() {
  const items = [
    "Copyright © 2026 LGS JT",
    "⚬",
    "All rights Reserved",
    "⚬",
    <section className="bottom-0">
      Made By :{" "}
      <CreditLink href="https://github.com/ahmad-56">Ahmad Hassan</CreditLink>{" "}
      ⚬ Presented By:{" "}
      <CreditLink href="https://www.instagram.com/lgsjt.itsociety">LGS JT IT Society</CreditLink>
    </section>,
  ];

  return (
    <footer className="w-full bg-[var(--site-ink)] py-4 sm:py-6 px-2 border-t border-[var(--site-border)] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--site-accent)]/50 to-transparent" />

      <ul className="relative text-slate-300 text-[13px] flex flex-col md:flex-row justify-center items-center text-center space-y-1 sm:space-y-0">
        {items.map((item, i) => (
          <li
            key={i}
            className={`px-2 lg:px-3 py-1 ${
              i % 2 === 1 ? "hidden md:inline text-[var(--site-primary)]/50" : ""
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </footer>
  );
}
