import { useEffect, useRef, useState } from "react";

const mobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

function createParticle(element) {
  const size = Math.random() * 2 + 1.5;
  element.style.width = element.style.height = `${size}px`;
  return {
    element,
    baseX: Math.random() * 100,
    baseY: Math.random() * 100,
    speed: Math.random() + 0.5,
    phase: Math.random() * Math.PI * 2,
    offsetX: 0,
    offsetY: 0,
  };
}

function scatter(particle, pointer) {
  const dx = particle.x - pointer.x;
  const dy = particle.y - pointer.y;
  const distance = Math.hypot(dx, dy);

  if (distance < 12) {
    const angle = Math.atan2(dy, dx);
    const push = (12 - distance) * 0.3;
    particle.offsetX = Math.cos(angle) * push;
    particle.offsetY = Math.sin(angle) * push;
    particle.element.style.transform = "scale(1.3)";
  } else if (particle.offsetX || particle.offsetY) {
    particle.offsetX *= 0.95;
    particle.offsetY *= 0.95;
    if (Math.abs(particle.offsetX) < 0.05 && Math.abs(particle.offsetY) < 0.05) {
      particle.offsetX = particle.offsetY = 0;
      particle.element.style.transform = "scale(1)";
    }
  }
}

export default function HeroParticles({ heroRef }) {
  const layer = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pending = Array.from(heroRef.current.querySelectorAll("img")).filter((image) => !image.complete);
    const controller = new AbortController();
    const { signal } = controller;
    let timeout;

    function startWhenReady() {
      if (pending.some((image) => !image.complete)) return;
      controller.abort();
      timeout = setTimeout(() => {
        const mobile = window.innerWidth < 768 || mobileDevice.test(navigator.userAgent);
        setCount(mobile ? 60 : 112);
      }, 500);
    }

    for (const image of pending) {
      image.addEventListener("load", startWhenReady, { signal });
      image.addEventListener("error", startWhenReady, { signal });
    }
    startWhenReady();

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [heroRef]);

  useEffect(() => {
    if (!count) return;

    const hero = heroRef.current;
    const particles = Array.from(layer.current.children, createParticle);
    let frame;
    let lastUpdate = 0;
    let pointer;

    function trackPointer(event) {
      if (pointer) return;
      const { clientX, clientY } = event.touches?.[0] ?? event;
      const rect = hero.getBoundingClientRect();
      pointer = {
        x: ((clientX - rect.left) / rect.width) * 100,
        y: ((clientY - rect.top) / rect.height) * 100,
      };
    }

    // Only the particle positions change each frame. Keep the hero out of the render loop.
    function animate(now) {
      frame = requestAnimationFrame(animate);
      if (now - lastUpdate < 1000 / 60) return;
      lastUpdate = now;

      for (const particle of particles) {
        const angle = (now / 1000) * particle.speed + particle.phase;
        const wave = Math.sin(angle);
        particle.x = particle.baseX + particle.offsetX + wave * 3;
        particle.y = particle.baseY + particle.offsetY + Math.cos(angle) * 3;
        const { style } = particle.element;
        style.left = `${particle.x}%`;
        style.top = `${particle.y}%`;
        style.opacity = 0.4 + 0.4 * wave;
        if (pointer) scatter(particle, pointer);
      }
      pointer = null;
    }

    const events = ["mousemove", "touchstart", "touchmove"];
    for (const event of events) hero.addEventListener(event, trackPointer, { passive: true });
    animate(performance.now());

    return () => {
      cancelAnimationFrame(frame);
      for (const event of events) hero.removeEventListener(event, trackPointer);
    };
  }, [count, heroRef]);

  if (!count) return null;

  return (
    <div ref={layer} className="absolute inset-0 overflow-hidden z-10 pointer-events-none">
      {Array.from({ length: count }, (_, i) => <div key={i} className="hero-particle" />)}
    </div>
  );
}
