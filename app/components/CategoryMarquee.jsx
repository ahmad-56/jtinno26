import { useEffect, useRef } from "react";
import { Link } from "react-router";
import courtyard from "../assets/school2.jpg";
import categoryData from "../categoryData";
import { ButtonLink } from "./Button";
import Tag from "./Tag";

const count = categoryData.length;
const cardWidth = (row) => row.firstElementChild.getBoundingClientRect().width;

function Arrow({ previous = false, onClick }) {
  return (
    <button
      type="button"
      aria-label={previous ? "Previous category" : "Next category"}
      onClick={onClick}
      className="mb-8 grid size-[44px] shrink-0 cursor-pointer place-items-center text-white transition-colors hover:text-[var(--site-link)] sm:size-16"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={`w-7 sm:w-9 ${previous ? "rotate-180" : ""}`}
      >
        <path d="M2 12h27M20 3l9 9-9 9" />
      </svg>
    </button>
  );
}

export default function CategoryMarquee() {
  const track = useRef(null);
  const drag = useRef(null);

  useEffect(() => {
    const row = track.current;
    let timer;

    // Let the browser finish its momentum and snap before returning to the
    // identical position in the middle set, ready to swipe either way.
    function recenter() {
      if (drag.current) return;
      const width = cardWidth(row);
      const index = Math.round(row.scrollLeft / width);
      if (index < count || index >= 2 * count) {
        row.scrollLeft = (count + (index % count)) * width;
      }
    }

    function scheduleRecenter() {
      clearTimeout(timer);
      timer = setTimeout(recenter, 180);
    }

    recenter();
    const hasScrollEnd = "onscrollend" in row;
    const event = hasScrollEnd ? "scrollend" : "scroll";
    const listener = hasScrollEnd ? recenter : scheduleRecenter;
    row.addEventListener(event, listener);
    return () => {
      row.removeEventListener(event, listener);
      clearTimeout(timer);
    };
  }, []);

  function move(direction) {
    const row = track.current;
    const width = cardWidth(row);
    const index = Math.round(row.scrollLeft / width);
    // Read the release position before restoring snap after a mouse drag.
    row.style.scrollSnapType = "";
    row.scrollTo({
      left: (index + direction) * width,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  // Leave touch and trackpad gestures to the native horizontal scroller.
  function startDrag(event) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    event.target.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
  }

  function handleDrag(event) {
    if (!drag.current || event.pointerType !== "mouse") return;
    const row = event.currentTarget;
    const delta = event.clientX - drag.current.x;
    if (!drag.current.moved) {
      if (Math.abs(delta) < 6) return;
      drag.current.moved = true;
      // Capture on the row to keep a drag release from opening a link.
      row.setPointerCapture(event.pointerId);
      row.style.scrollSnapType = "none";
    }
    row.scrollLeft = drag.current.left - delta;
  }

  function endDrag(event) {
    if (event.pointerType !== "mouse") return;
    const start = drag.current;
    drag.current = null;
    if (!start?.moved) return;
    const row = track.current;
    const distance = row.scrollLeft - start.left;
    // A deliberate short pull on a wide card should still change the selection.
    const step = Math.abs(distance) > 32 && Math.abs(distance) < cardWidth(row) / 2;
    move(step ? Math.sign(distance) : 0);
  }

  function handleKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowLeft" ? -1 : 1;
    const links = Array.from(track.current.querySelectorAll("a:not([tabindex='-1'])"));
    const index = links.indexOf(event.target);
    if (index === -1) return move(direction);
    links[(index + direction + count) % count].focus();
  }

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="campus-section px-2 py-16 text-center sm:px-6 sm:py-20"
    >
      <img className="campus-photo" src={courtyard} alt="" loading="lazy" />
      <h2 id="categories-heading" className="section-title">
        Categories
      </h2>

      <div className="mx-auto mt-8 flex max-w-[1600px] items-center sm:mt-10 sm:gap-3" onKeyDown={handleKeyDown}>
        <Arrow previous onClick={() => move(-1)} />
        <ul
          aria-label="Competition categories"
          ref={track}
          onPointerDown={startDrag}
          onPointerMove={handleDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={(event) => {
            if (event.target === event.currentTarget) endDrag(event);
          }}
          onDragStart={(event) => event.preventDefault()}
          className="flex min-w-0 flex-1 cursor-grab snap-x snap-mandatory overflow-x-auto overscroll-x-contain select-none [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        >
          {[-1, 0, 1].map((copy) =>
            categoryData.map(({ title, slug, img, compulsory }) => (
              <li
                key={`${slug}-${copy}`}
                aria-hidden={copy !== 0}
                className="w-1/2 shrink-0 snap-start px-2 xs:w-1/3 sm:px-3 md:w-1/4 lg:w-1/5 xl:w-1/6 2xl:w-1/7"
              >
                <Link
                  to={`/categories/${slug}`}
                  tabIndex={copy === 0 ? undefined : -1}
                  className="block cursor-pointer active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--site-link)]"
                >
                  <img src={img} alt={title} loading="lazy" className="mx-auto aspect-square w-full max-w-52 object-contain" />
                  {compulsory && <Tag text="Compulsory" compact />}
                </Link>
              </li>
            ))
          )}
        </ul>
        <Arrow onClick={() => move(1)} />
      </div>

      <div className="mt-8 sm:mt-10">
        <ButtonLink to="/categories" variant="secondary">View all categories</ButtonLink>
      </div>
    </section>
  );
}
