import { useEffect, useState } from "react";
import { Link } from "react-router";
import { faChevronLeft, faChevronRight, faPause, faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import categoryData from "../categoryData";
import useInView from "./useInView";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)");
const arrowStyle = "grid size-[44px] shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--site-border)] bg-[var(--site-ink)]/80 text-lg text-[var(--site-heading)] hover:border-[var(--site-link)]";

export default function CategoryMarquee() {
  const [track, visible] = useInView(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!visible || paused || hovered) return;

    const row = track.current;
    const motion = reducedMotion();
    let frame;
    let position = row.scrollLeft;
    let lastTime;

    function advance(time) {
      // The second set of logos makes the return to the start seamless.
      const cycle = row.scrollWidth / 2;
      const elapsed = Math.min(time - (lastTime ?? time), 64);
      lastTime = time;
      position = (position + (cycle * elapsed) / 56000) % cycle;
      row.scrollLeft = position;
      frame = requestAnimationFrame(advance);
    }

    function syncMotion() {
      cancelAnimationFrame(frame);
      if (!motion.matches) frame = requestAnimationFrame(advance);
    }

    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", syncMotion);
    };
  }, [track, visible, paused, hovered]);

  function move(direction) {
    setPaused(true);
    const row = track.current;
    const cycle = row.scrollWidth / 2;
    const step = cycle / categoryData.length;
    const target = Math.round(row.scrollLeft / step) + direction;
    // Move to the matching copy first so wrapping is always a single step.
    const shift = target < 0 ? cycle : target > categoryData.length ? -cycle : 0;
    if (shift) row.scrollLeft += shift;
    row.scrollTo({
      left: target * step + shift,
      behavior: reducedMotion().matches ? "instant" : "smooth",
    });
  }

  function handleKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    const direction = event.key === "ArrowLeft" ? -1 : 1;
    const links = Array.from(track.current.querySelectorAll("a"));
    const index = links.indexOf(event.target);
    if (index === -1) return move(direction);

    const count = categoryData.length;
    links[(index + direction + count) % count].focus();
  }

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      onKeyDown={handleKeyDown}
      className="scroll-mt-16 border-t-[0.3rem] border-[var(--site-border)] bg-[var(--site-background-secondary)]/70 px-2 py-10 text-center sm:px-6 sm:py-12"
    >
      <h2
        id="categories-heading"
        className="text-[clamp(1.5rem,7.7vw,2.25rem)] uppercase tracking-wider text-[var(--site-heading)] sm:text-5xl"
        style={{ fontFamily: '"Vermin", sans-serif' }}
      >
        Categories
      </h2>

      <div className="mx-auto my-6 flex max-w-[1600px] items-center sm:my-8 sm:gap-3">
        <button type="button" className={arrowStyle} onClick={() => move(-1)} aria-label="Previous category">
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        <ul
          aria-label="Competition categories"
          ref={track}
          className={`flex min-w-0 flex-1 snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] motion-reduce:snap-x ${
            paused ? "snap-x" : ""
          }`}
          onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
          onPointerLeave={() => setHovered(false)}
          onPointerDown={() => setPaused(true)}
          onWheel={(event) => { if (event.deltaX) setPaused(true); }}
          onFocus={() => setPaused(true)}
        >
          {[...categoryData, ...categoryData].map(({ title, slug, img }, index) => {
            const copy = index >= categoryData.length;
            return (
              <li
                key={`${slug}-${copy}`}
                aria-hidden={copy}
                className="w-1/2 shrink-0 snap-start px-2 xs:w-1/3 sm:w-1/4 sm:px-3 md:w-1/5 lg:w-1/6 xl:w-1/7"
              >
                <Link
                  to={`/categories/${slug}`}
                  tabIndex={copy ? -1 : undefined}
                  className="block rounded-md focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--site-link)]"
                >
                  <img src={img} alt={title} loading="lazy" className="mx-auto aspect-square w-full max-w-44 object-contain" />
                </Link>
              </li>
            );
          })}
        </ul>
        <button type="button" className={arrowStyle} onClick={() => move(1)} aria-label="Next category">
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>

      <div className="flex items-center justify-center gap-5 text-[var(--site-link)]">
        <Link to="/categories" className="py-3 underline underline-offset-4 hover:text-white">
          View all categories
        </Link>
        <button
          type="button"
          aria-label={paused ? "Play category marquee" : "Pause category marquee"}
          onClick={() => setPaused(!paused)}
          className="flex min-h-[44px] cursor-pointer items-center gap-2 hover:text-white motion-reduce:hidden"
        >
          <FontAwesomeIcon icon={paused ? faPlay : faPause} />
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </section>
  );
}
