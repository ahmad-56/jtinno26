import tower from "../assets/school3.jpg";

export default function Sponsors() {
  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="campus-section flex min-h-[38svh] flex-col items-center justify-center gap-10 px-5 py-20 text-center"
    >
      <img className="campus-photo" src={tower} alt="" loading="lazy" />
      <h2 id="sponsors-heading" className="section-title">Sponsored by</h2>
      <img
        src="/sponsors/tetrapak.png"
        alt="Tetra Pak"
        className="w-64 max-w-[75%] sm:w-80"
        width="500"
        height="76"
        loading="lazy"
      />
    </section>
  );
}
