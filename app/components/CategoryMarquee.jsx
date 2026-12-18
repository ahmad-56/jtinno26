import { useRef } from "react";
import { Link } from "react-router";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import courtyard from "../assets/school2.jpg";
import categoryData from "../categoryData";
import { ButtonLink } from "./Button";
import Tag from "./Tag";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)");
const arrowStyle = "grid size-[44px] shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--site-border)] bg-[var(--site-ink)]/80 text-lg text-[var(--site-heading)] hover:border-[var(--site-link)]";

export default function CategoryMarquee() {
  const track = useRef(null);

  function move(direction) {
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
      className="campus-section scroll-mt-16 border-t-[0.3rem] border-[var(--site-border)] px-2 py-10 text-center sm:px-6 sm:py-12"
    >
      <img className="campus-photo" src={courtyard} alt="" loading="lazy" />
      <h2
        id="categories-heading"
        className="text-[clamp(1.5rem,7.7vw,2.25rem)] uppercase tracking-wider text-[var(--site-heading)] sm:text-5xl"
        style={{ fontFamily: '"Vermin", sans-serif' }}
      >
        Categories
      </h2>

      <div className="mx-auto mt-6 flex max-w-[1600px] items-center sm:mt-8 sm:gap-3">
        <button type="button" className={arrowStyle} onClick={() => move(-1)} aria-label="Previous category">
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        <ul
          aria-label="Competition categories"
          ref={track}
          className="flex min-w-0 flex-1 snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]"
        >
          {[...categoryData, ...categoryData].map(({ title, slug, img, compulsory }, index) => {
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
                  {compulsory && <Tag text="Compulsory" compact />}
                </Link>
              </li>
            );
          })}
        </ul>
        <button type="button" className={arrowStyle} onClick={() => move(1)} aria-label="Next category">
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>

      <div className="mt-6 sm:mt-8">
        <ButtonLink to="/categories">View all categories</ButtonLink>
      </div>
    </section>
  );
}
