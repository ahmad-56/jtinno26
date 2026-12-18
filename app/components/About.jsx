export default function About({ id }) {
  return (
    <section id={id} className="w-full bg-[var(--site-background)] px-5 py-16 text-center md:py-22">
      <h2 className="section-title">What is Innoventions?</h2>
      <p className="mx-auto mt-7 max-w-[76ch] text-pretty text-base leading-[1.9] text-[var(--site-text)] md:text-lg">
        Innoventions ’26 is LGS Johar Town’s three-day national science olympiad.
        For three days, students from all over Pakistan will come together to learn,
        compete, and create. With 13 categories covering everything from physics and
        math to coding, engineering, robotics, astronomy, sustainability, and innovation
        challenges, participants will investigate, prototype, and showcase their work.
        Driven by “Indulge. Invent. Innovate.” Innoventions ’26 is where curiosity meets
        action and ideas become real.
      </p>
    </section>
  );
}
