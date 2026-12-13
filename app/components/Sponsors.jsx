function Sponsors() {
  return (
    <section
      className="relative flex min-h-[35vh] w-full scroll-mt-10 flex-col items-center justify-center overflow-hidden border-y-[0.3rem] border-[var(--site-border)] bg-[var(--site-background-secondary)]/40 py-10 sm:py-12"
      id="sponsors"
      aria-labelledby="sponsors-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(100,170,181,0.13),_transparent_70%)]" />

      <div className="relative z-10 mb-8 px-5 text-center">
        <h1
          className="text-[clamp(1.5rem,7.7vw,2.25rem)] font-normal uppercase tracking-wider text-[var(--site-heading)] sm:text-5xl"
          id="sponsors-heading"
          style={{
            fontFamily: '"Vermin", sans-serif',
          }}
        >
          Sponsored by
        </h1>
      </div>

      <img
        src="/sponsors/tetrapak.png"
        alt="Tetra Pak"
        className="relative z-10 h-24 w-52 max-w-full object-contain sm:h-28 sm:w-64"
        loading="lazy"
      />
    </section>
  );
}

export default Sponsors;
