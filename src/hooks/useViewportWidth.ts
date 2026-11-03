"use client";

import { useEffect, useState } from "react";

export function useViewportWidth(initial = 1440) {
  const [width, setWidth] = useState(initial);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return width;
}
