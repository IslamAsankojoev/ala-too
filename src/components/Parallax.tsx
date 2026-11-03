"use client";

import { useEffect, useRef } from "react";
import FallbackImage from "./FallbackImage";

interface ParallaxProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  factor?: number;
  baseScale?: number;
  maxScroll?: number;
}

/** Scroll-linked translateY on a hero image, same formula as the original design. */
export default function Parallax({
  src,
  alt,
  className,
  style,
  factor = 0.3,
  baseScale = 1.08,
  maxScroll = 1200,
}: ParallaxProps) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (el && window.scrollY < maxScroll) {
        el.style.transform = `translateY(${window.scrollY * factor}px) scale(${baseScale})`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [factor, baseScale, maxScroll]);

  return (
    <FallbackImage
      ref={ref}
      src={src}
      alt={alt}
      className={className}
      style={{ transform: `scale(${baseScale})`, willChange: "transform", ...style }}
    />
  );
}
