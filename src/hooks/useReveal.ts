"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Mirrors the original design's scroll-reveal: elements that start below the
 * fold fade/slide in once 10% visible; anything already in view on load is
 * left untouched so there's no flash of invisible content above the fold.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [hidden, setHidden] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let io: IntersectionObserver | undefined;
    const t = setTimeout(() => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        setHidden(true);
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setShown(true);
                io?.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.1 }
        );
        io.observe(el);
      }
    }, 50);
    return () => {
      clearTimeout(t);
      io?.disconnect();
    };
  }, []);

  const className = [hidden ? "reveal" : "", hidden && shown ? "reveal-in" : ""]
    .filter(Boolean)
    .join(" ");

  return { ref, className };
}
