import { useRef } from "react";
import { useNavigate } from "react-router";
import Logo from "../assets/main-logo.webp?url";
import Button from "./Button";
import HeroParticles from "./HeroParticles";
import CountdownTimer from "./Timer";

function Badge({ position, dot, color, stacked = false, children }) {
  return (
    <div className={`absolute ${position}`}>
      <div className="bg-black/30 backdrop-blur-sm border border-[var(--site-border)] rounded-md p-2 animate-pulse">
        <div className={`flex items-center ${stacked ? "flex-col space-y-1" : "space-x-2"}`}>
          <div className={`w-2 h-2 ${dot} rounded-full animate-ping`} />
          <span className={`${color} font-mono text-[10px]`}>{children}</span>
        </div>
      </div>
    </div>
  );
}

function Divider({ spacing }) {
  return (
    <div className={`relative animate-[fadeIn_2.5s_ease-in-out] ${spacing}`}>
      <div className="w-32 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-60 animate-pulse" />
      <div className="absolute -top-1 left-0 w-4 h-3 bg-[var(--site-primary-hover)] opacity-60 animate-pulse" />
      <div className="absolute -top-1 right-0 w-4 h-3 bg-[var(--site-primary-hover)] opacity-60 animate-pulse delay-500" />
    </div>
  );
}

export default function Hero({ id = "hero" }) {
  const navigate = useNavigate();
  const heroRef = useRef(null);

  return (
    <section
      ref={heroRef}
      className="relative h-[100vh] w-full flex flex-col items-center justify-start overflow-hidden pb-5 md:pb-8"
      id={id}
    >
      <HeroParticles heroRef={heroRef} />

      <div className="absolute inset-0 overflow-hidden z-5 pointer-events-none">
        <Badge
          position="top-20 right-4 animate-[fadeIn_2s_ease-in-out]"
          dot="bg-[var(--site-primary-hover)]"
          color="text-[var(--site-primary-hover)]"
        >
          Indulge
        </Badge>
        <Badge
          position="top-40 left-4 animate-[fadeIn_2.5s_ease-in-out]"
          dot="bg-[var(--site-accent)]"
          color="text-[var(--site-accent)]"
        >
          Invent
        </Badge>
        <Badge
          position="bottom-32 right-8 animate-[fadeIn_3s_ease-in-out]"
          dot="bg-[var(--site-heading)]"
          color="text-[var(--site-heading)]"
          stacked
        >
          Innovate
        </Badge>
      </div>

      <div className="absolute inset-0 z-5 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--site-primary)] to-transparent animate-pulse" />
        <div className="absolute top-1/4 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[var(--site-accent)] to-transparent animate-pulse delay-700" />
        <div className="absolute top-2/4 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[var(--site-heading)] to-transparent animate-pulse delay-1400" />
        <div className="absolute top-3/4 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[var(--site-primary-hover)] to-transparent animate-pulse delay-300" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-7xl mx-auto w-full pt-20 pb-10">
        <div className="flex flex-col items-center justify-center gap-6 mb-8 animate-[fadeIn_1s_ease-in-out]">
          <div className="relative flex-shrink-0 animate-[fadeIn_1.5s_ease-in-out]">
            <img
              src={Logo}
              className="h-[39vh] lg:h-[50vh] filter drop-shadow-2xl animate-logo-glow relative z-10"
              alt="Logo"
              loading="eager"
            />

            <div className="absolute inset-1 h-full w-full bg-[var(--site-primary)]/20 blur-2xl rounded-full animate-pulse" />
            <div className="absolute inset-0 rounded-full border border-[var(--site-border)] animate-pulse" />
            <div className="absolute -inset-2 rounded-full border border-[var(--site-glow)] animate-pulse delay-500" />
          </div>
        </div>

        <div className="text-center px-4 animate-[fadeIn_2s_ease-in-out] mt-[-2rem] mb-3">
          <h1 className="text-[5.5rem] text-[#000000] font-Vermin" id="date">
            11∘12∘13 <br /> September
          </h1>

          <div className="mt-4">
            <CountdownTimer targetDate="2026-09-11T00:00:00" />
          </div>
        </div>
      </div>

      <Divider spacing="mb-2 mt-[-1rem]" />

      <div className="w-full flex justify-center z-20 mb-6 animate-[fadeIn_3s_ease-in-out]">
        <div className="relative group">
          <div className="absolute -inset-3 rounded-xl bg-gradient-to-r from-[var(--site-primary)]/20 via-[var(--site-accent)]/20 to-[var(--site-primary)]/20 blur-lg opacity-60 group-hover:opacity-100 transition duration-500 animate-pulse" />
          <div className="relative rounded-lg p-1">
            <div className="backdrop-blur-sm rounded-lg transition duration-300">
              <div onClick={() => navigate("/register")}>
                <Button text="REGISTER NOW" color="rgba(17, 17, 17, 0.063)" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Divider spacing="mb-1 mt-[-0.7em]" />

      <div className="relative z-20 mt-2 animate-[fadeIn_3.5s_ease-in-out] px-4">
        <div className="mx-auto max-w-xs sm:max-w-sm md:max-w-md">
          <div className="relative group cursor-pointer mx-auto w-fit">
            <div className="absolute inset-0 bg-[var(--site-primary)]/30 blur-xl rounded-full animate-pulse group-hover:bg-[var(--site-accent)]/35 transition duration-300" />
            <div className="relative bg-black/40 backdrop-blur-sm rounded-full p-5 group-hover:bg-black/60 transition duration-300">
              <svg
                className="w-10 h-10 text-[var(--site-primary-hover)] animate-bounce drop-shadow-lg group-hover:scale-110 group-hover:text-[var(--site-heading)] transition duration-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
