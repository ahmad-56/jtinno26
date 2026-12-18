import { useEffect, useRef, useState } from "react";

export default function useInView(threshold) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries.at(-1).isIntersecting),
      { threshold: [0, threshold] }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}
