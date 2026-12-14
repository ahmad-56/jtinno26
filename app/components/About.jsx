import { Link } from "react-router";
import Button from "./Button";
import CategoryMarquee from "./CategoryMarquee";
import useInView from "./useInView";

function WaveGlow({ id }) {
  return (
    <defs>
      <filter id={id}>
        <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#0c6177" floodOpacity="0.4" />
      </filter>
    </defs>
  );
}

export default function About({ id }) {
  const [contentRef, visible] = useInView(0.4);

  return (
    <section
      id={id}
      ref={contentRef}
      className="relative overflow-hidden bg-[var(--site-ink)]/60 pb-8 sm:pb-10 md:pb-12 lg:pb-14 w-full text-center text-slate-300"
    >
      <div className="relative w-full lg:-mt-5 xl:-mt-16 z-5">
        <svg
          viewBox="0 0 1440 180"
          xmlns="http://www.w3.org/2000/svg"
          className="hidden w-full overflow-visible sm:block"
        >
          <WaveGlow id="glow2" />
          <path
            preserveAspectRatio="none"
            fill="var(--site-ink)"
            d="M0,160L80,165.3C160,171,320,181,480,176C640,171,800,149,960,138.7C1120,128,1280,128,1360,128L1440,128L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"
          />
          <path
            d="M0,160L80,165.3C160,171,320,181,480,176C640,171,800,149,960,138.7C1120,128,1280,128,1360,128L1440,128"
            fill="none"
            stroke="#0c6177"
            strokeWidth="5"
            filter="url(#glow2)"
          />
        </svg>
        <svg
          className="w-full overflow-visible sm:hidden"
          viewBox="0 0 1440 276"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <WaveGlow id="glow" />
          <path
            fill="var(--site-ink)"
            d="M0,240L80,250C160,260,320,280,480,270C640,260,800,220,960,200C1120,180,1280,180,1360,180L1440,180L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"
          />
          <path
            d="M0,240L80,250C160,260,320,280,480,270C640,260,800,220,960,200C1120,180,1280,180,1440,200"
            fill="none"
            stroke="#0c6177"
            strokeWidth="8"
            filter="url(#glow)"
          />
        </svg>
      </div>

      <div className={`relative mx-auto px-4 pt-6 xs:px-8 md:px-15 z-30 opacity-0 ${visible ? "animate-fade-in" : ""}`}>
        <h1
          className="mx-auto max-w-320 text-3xl xs:text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-wide font-semibold capitalize text-slate-50"
          id="headerText"
        >
          WHAT IS INNOVENTIONS?
        </h1>
        <p className="mx-auto my-7 max-w-[76ch] text-pretty text-[16px] leading-relaxed sm:my-8 md:text-[18px]">
          Innoventions ’26 is LGS Johar Town’s three-day national science olympiad.
          For three days, students from all over Pakistan will come together to learn,
          compete, and create. With 13 categories covering everything from physics and
          math to coding, engineering, robotics, astronomy, sustainability, and innovation
          challenges, participants will investigate, prototype, and showcase their work.
          Driven by “Indulge. Invent. Innovate.” Innoventions ’26 is where curiosity meets
          action and ideas become real.
        </p>
        <div>
          <div className="relative group inline-block p-1">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r blur-xs from-[var(--site-primary)]/20 via-[var(--site-accent)]/20 to-[var(--site-primary)]/20 opacity-30 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
            <div className="backdrop-blur-xl">
              <Link to="/categories">
                <Button text="Categories" color="rgba(17, 17, 17, 0.063)" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <CategoryMarquee />
    </section>
  );
}
