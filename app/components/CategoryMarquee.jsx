import { useState } from "react";
import { Link } from "react-router";
import { faPause, faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import categoryData from "../categoryData";

export default function CategoryMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative mx-auto mt-7 max-w-[1600px] sm:mt-10">
      <button
        type="button"
        aria-label={paused ? "Play category marquee" : "Pause category marquee"}
        onClick={() => setPaused(!paused)}
        className="absolute right-2 top-1/2 z-10 grid size-[44px] -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[var(--site-border)] bg-[var(--site-ink)]/90 text-[var(--site-heading)] hover:border-[var(--site-link)] motion-reduce:hidden sm:right-5"
      >
        <FontAwesomeIcon icon={paused ? faPlay : faPause} />
      </button>
      <div className="category-marquee flex overflow-x-auto motion-safe:mr-14 sm:motion-safe:mr-20" data-paused={paused}>
        {[false, true].map((copy) => (
          <ul
            key={copy ? "duplicate" : "categories"}
            aria-label="Competition categories"
            aria-hidden={copy}
            className="flex min-w-full shrink-0 items-center justify-around"
          >
            {categoryData.map(({ title, slug, img }) => (
              <li key={slug} className="shrink-0 px-3 sm:px-5 lg:px-7">
                <Link
                  to={`/categories/${slug}`}
                  tabIndex={copy ? -1 : undefined}
                  className="block rounded-md focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--site-link)]"
                >
                  <img
                    src={img}
                    alt={title}
                    loading="lazy"
                    className="size-[clamp(7.5rem,11vw,10.5rem)] object-contain"
                  />
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
