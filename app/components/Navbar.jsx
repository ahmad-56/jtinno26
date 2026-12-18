import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import categoryData from "../categoryData";
import { ButtonLink } from "./Button";

function CategoryLinks({ open, closeMenus }) {
  return (
    <div
      id="category-menu"
      hidden={!open}
      className="bg-surface pb-3 text-left lg:absolute lg:left-1/2 lg:top-full lg:w-[37rem] lg:max-h-[calc(100dvh-var(--nav-height))] lg:-translate-x-1/2 lg:overflow-y-auto lg:p-4 lg:shadow-xl"
    >
      <div className="grid sm:grid-cols-2">
        <Link
          to="/categories"
          onClick={closeMenus}
          className="px-3 py-3 text-sm text-[var(--site-link)] hover:text-white sm:col-span-2"
        >
          View all categories
        </Link>
        {categoryData.map((category) => (
          <Link
            key={category.slug}
            to={`/categories/${category.slug}`}
            onClick={closeMenus}
            className="flex min-h-12 items-center gap-2 px-3 py-2 text-sm text-slate-200 hover:bg-white/5 hover:text-white"
          >
            <span
              className="size-1.5 shrink-0"
              style={{ backgroundColor: category.theme.primary }}
              aria-hidden="true"
            />
            {category.title}
            {category.compulsory && <span className="ml-auto text-xs text-[var(--site-link)]">Compulsory</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const menuButton = useRef(null);
  const categoriesButton = useRef(null);

  function closeMenus() {
    setIsOpen(false);
    setIsCategoriesOpen(false);
  }

  function handleEscape(event) {
    if (event.key !== "Escape") return;
    if (isCategoriesOpen) {
      setIsCategoriesOpen(false);
      categoriesButton.current.focus();
    } else if (isOpen) {
      closeMenus();
      menuButton.current.focus();
    }
  }

  useEffect(() => {
    if (pathname !== "/") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-26% 0px -73% 0px" }
    );

    for (const id of ["hero", "about", "categories", "sponsors", "contact"]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [pathname]);

  function sectionLink(id, label) {
    const categories = id === "categories";
    const active = pathname === "/" ? activeSection === id : categories && pathname.startsWith("/categories");
    return (
      <Link
        to={categories ? "/categories" : `/#${id}`}
        onClick={closeMenus}
        aria-current={active ? "location" : undefined}
        className="nav-link"
      >
        {label}
      </Link>
    );
  }

  return (
    <nav
      className="site-nav"
      aria-label="Primary navigation"
      onKeyDown={handleEscape}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
    >
      <div className="mx-auto flex h-full max-w-[1680px] items-center justify-between px-5 sm:px-10 lg:px-14">
        <Link to="/" onClick={closeMenus} className="site-brand" aria-label="JT Innoventions home">
          JT Innoventions <span>’26</span>
        </Link>
        <button
          ref={menuButton}
          type="button"
          onClick={() => isOpen ? closeMenus() : setIsOpen(true)}
          className="grid size-12 cursor-pointer place-items-center text-[var(--site-link)] lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          aria-controls="site-menu"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-7" aria-hidden="true">
            <path d={isOpen ? "M6 6l12 12M18 6 6 18" : "M2 6h20M2 12h20M2 18h20"} />
          </svg>
        </button>

        <ul
          id="site-menu"
          className={`${isOpen ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-var(--nav-height))] flex-col overflow-y-auto bg-surface px-6 pb-6 lg:static lg:flex lg:h-full lg:max-h-none lg:flex-row lg:items-center lg:gap-6 lg:overflow-visible lg:bg-transparent lg:p-0 xl:gap-10`}
        >
          <li>{sectionLink("hero", "Home")}</li>
          <li>{sectionLink("about", "About")}</li>
          <li
            className="relative lg:flex lg:h-full lg:items-center"
            onMouseEnter={() => {
              if (window.matchMedia("(min-width: 64rem) and (hover: hover)").matches) setIsCategoriesOpen(true);
            }}
            onMouseLeave={() => {
              if (window.matchMedia("(min-width: 64rem) and (hover: hover)").matches) setIsCategoriesOpen(false);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setIsCategoriesOpen(false);
            }}
          >
            <div className="flex items-center justify-between">
              {sectionLink("categories", "Categories")}
              <button
                type="button"
                ref={categoriesButton}
                className="grid size-12 cursor-pointer place-items-center text-[var(--site-link)] lg:w-7"
                onClick={() => setIsCategoriesOpen((open) => !open)}
                aria-label="Toggle category links"
                aria-expanded={isCategoriesOpen}
                aria-controls="category-menu"
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className={`size-4 ${isCategoriesOpen ? "rotate-180" : ""}`} aria-hidden="true">
                  <path d="m4 7 6 6 6-6" />
                </svg>
              </button>
            </div>
            <CategoryLinks open={isCategoriesOpen} closeMenus={closeMenus} />
          </li>
          <li>{sectionLink("sponsors", "Sponsors")}</li>
          <li>{sectionLink("contact", "Contact")}</li>
          <li className="mt-4 lg:mt-0">
            <ButtonLink to="/register" aria-current={pathname.startsWith("/register") ? "page" : undefined} onClick={closeMenus}>
              Register
            </ButtonLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
