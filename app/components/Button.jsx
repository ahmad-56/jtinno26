import { useRef, useState } from "react";
import { Link } from "react-router";

const glowMask = "radial-gradient(120px at var(--x, 0px) var(--y, 0px), white 0%, transparent 70%)";

export function ButtonLink({ to, children }) {
  return (
    <span className="group relative inline-flex p-1">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-xl bg-gradient-to-r from-[var(--site-primary)]/20 via-[var(--site-accent)]/20 to-[var(--site-primary)]/20 blur-lg opacity-60 group-hover:opacity-100 transition duration-500 animate-pulse"
      />
      <Button to={to} text={children} color="rgba(17, 17, 17, 0.063)" />
    </span>
  );
}

function localPosition({ currentTarget, clientX, clientY }) {
  const { left, top } = currentTarget.getBoundingClientRect();
  return { x: clientX - left, y: clientY - top };
}

export default function Button({ text, to, glowColor = "#149488", onClick, color = "#0c6177" }) {
  const Control = to ? Link : "button";
  const [hovered, setHovered] = useState(false);
  const [ripples, setRipples] = useState([]);
  const nextId = useRef(0);

  function moveGlow(event) {
    const { x, y } = localPosition(event);
    event.currentTarget.style.setProperty("--x", `${x}px`);
    event.currentTarget.style.setProperty("--y", `${y}px`);
  }

  function hideGlow({ currentTarget }) {
    currentTarget.style.removeProperty("--x");
    currentTarget.style.removeProperty("--y");
    setHovered(false);
  }

  function handleClick(event) {
    const ripple = { id: nextId.current++, ...localPosition(event) };
    onClick?.();
    setRipples((items) => [...items, ripple]);
  }

  return (
    <Control
      to={to}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={moveGlow}
      onMouseLeave={hideGlow}
      onClick={handleClick}
      className="relative px-6 py-2 rounded-md text-white font-medium overflow-hidden transition duration-150 active:scale-95 border border-white/20 backdrop-blur-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--site-link)]"
      style={{ background: color }}
    >
      <span
        className="absolute inset-0 pointer-events-none rounded-md border z-10 transition-opacity duration-300 ease-out"
        style={{
          borderColor: glowColor,
          borderWidth: "2px",
          opacity: hovered ? 1 : 0,
          maskImage: glowMask,
          WebkitMaskImage: glowMask,
          transition: "mask-position 0.05s linear, opacity 0.3s ease-out",
          boxShadow: hovered ? `0 0 10px ${glowColor}` : "none",
        }}
      />

      {ripples.map(({ id, x, y }) => (
        <span
          key={id}
          className="absolute rounded-full bg-white/20 animate-ripple"
          style={{ left: x - 50, top: y - 50, width: 100, height: 100, pointerEvents: "none", zIndex: 5 }}
          onAnimationEnd={() => setRipples((items) => items.filter((r) => r.id !== id))}
        />
      ))}

      <span className="relative z-20 text-lg uppercase tracking-widest">
        {text}
      </span>
    </Control>
  );
}
