"use client";

import Link from "next/link";
import React from "react";
import { useReveal } from "@/hooks/useReveal";

type RevealLinkProps = React.ComponentProps<typeof Link>;

/** Same scroll-reveal animation as Reveal, for an internal next/link target. */
export default function RevealLink({ className = "", children, ...rest }: RevealLinkProps) {
  const { ref, className: revealClass } = useReveal<HTMLAnchorElement>();
  return (
    <Link ref={ref} className={`${revealClass} ${className}`.trim()} {...rest}>
      {children}
    </Link>
  );
}
