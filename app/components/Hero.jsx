import { useRef } from "react";
import Logo from "../assets/New logo no bg.png";
import { ButtonLink } from "./Button";
import HeroParticles from "./HeroParticles";
import CountdownTimer from "./Timer";

export default function Hero({ id = "hero" }) {
  const heroRef = useRef(null);

  return (
    <section ref={heroRef} id={id} className="event-hero">
      <HeroParticles heroRef={heroRef} />
      <div className="relative z-20 flex w-full flex-col items-center">
        <h1 className="hero-mark">
          <img src={Logo} alt="JT Innoventions ’26" fetchPriority="high" />
        </h1>

        <p className="event-date">
          <span>11 · 12 · 13</span> September
        </p>
        <CountdownTimer targetDate="2026-09-11T00:00:00+05:00" />
        <ButtonLink to="/register">Register now</ButtonLink>
      </div>

      <a href="#about" className="hero-down" aria-label="About Innoventions">
        <svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" strokeWidth="1.5" fill="none" aria-hidden="true">
          <path d="M12 2v19m-7-7 7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}
