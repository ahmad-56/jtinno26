import { useEffect, useState } from "react";

function timeLeft(targetDate) {
  const seconds = (new Date(targetDate).getTime() - Date.now()) / 1000;
  if (seconds <= 0) return null;

  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor(seconds / 3600) % 24,
    minutes: Math.floor(seconds / 60) % 60,
    seconds: Math.floor(seconds) % 60,
  };
}

export default function CountdownTimer({
  targetDate,
  expiredText = "JT Innoventions is Live!",
}) {
  const [{ current, previous }, setTime] = useState(() => {
    const current = timeLeft(targetDate);
    return { current, previous: current };
  });

  useEffect(() => {
    let timeout;
    function tick() {
      const next = timeLeft(targetDate);
      setTime(({ current }) => ({ current: next, previous: current }));
      if (next) timeout = window.setTimeout(tick, 1000);
    }

    tick();
    return () => window.clearTimeout(timeout);
  }, [targetDate]);

  if (!current) {
    return (
      <span className="text-lg font-semibold tracking-wide text-[var(--site-primary-hover)]">
        {expiredText}
      </span>
    );
  }

  return (
    <div className="mt-[-1rem] flex select-none justify-center gap-8 font-sans">
      {Object.entries(current).map(([unit, value]) => (
        <div key={unit} className="mt-[1.5rem] flex flex-col items-center">
          <span
            key={value}
            className={`timer-value bg-gradient-to-r from-[var(--site-primary-hover)] to-[var(--site-accent)] bg-clip-text text-base font-extrabold text-transparent drop-shadow-[0_0_8px_var(--site-glow-strong)] transition-transform duration-300 sm:text-lg ${
              value !== previous?.[unit] ? "scale-110" : "scale-100"
            }`}
          >
            {String(value).padStart(2, "0")}
          </span>
          <span className="timer-value mt-1 text-xs uppercase tracking-widest text-[var(--site-heading)] sm:text-[13px]">
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
}
