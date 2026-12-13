import { useLocation } from "react-router";

function HeroBg() {
  const { pathname } = useLocation();

  return (
    <picture className={pathname === "/" ? "campus-bg campus-bg-home" : "campus-bg"}>
      <source
        srcSet="/heroImg/hero@500w.jpg 1x, /heroImg/hero@914w.jpg 2x"
        media="(max-width: 500px)"
      />
      <source
        srcSet="/heroImg/hero@914w.jpg 1x, /heroImg/hero@2000w.jpg 2x"
        media="(max-width: 914px)"
      />
      <source
        srcSet="/heroImg/hero@1313w.jpg 1x, /heroImg/hero@2000w.jpg 2x"
        media="(max-width: 1313px)"
      />
      <source
        srcSet="/heroImg/hero@1500w.jpg 1x, /heroImg/hero.jpg 2x"
        media="(max-width: 1500px)"
      />
      <source
        srcSet="/heroImg/hero@2000w.jpg 1x, /heroImg/hero.jpg 2x"
        media="(max-width: 2000px)"
      />
      <source srcSet="/heroImg/hero.jpg" media="(min-width: 2001px)" />
      <img
        src="/heroImg/hero.jpg"
        alt=""
        className="h-full w-full object-cover"
      />
    </picture>
  );
}

export default HeroBg;
