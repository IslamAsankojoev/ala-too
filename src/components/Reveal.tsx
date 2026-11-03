"use client";

import React from "react";
import { useReveal } from "@/hooks/useReveal";

type RevealProps<T extends keyof React.JSX.IntrinsicElements> = {
  as?: T;
  children: React.ReactNode;
  className?: string;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

/** Intrinsic-tag-only scroll reveal wrapper. For next/link targets, use RevealLink instead. */
export default function Reveal<T extends keyof React.JSX.IntrinsicElements = "div">({
  as,
  children,
  className = "",
  ...rest
}: RevealProps<T>) {
  const Tag = (as || "div") as React.ElementType;
  const { ref, className: revealClass } = useReveal<HTMLElement>();

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={`${revealClass} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
