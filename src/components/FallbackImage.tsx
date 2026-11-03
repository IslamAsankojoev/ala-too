"use client";

import React from "react";

type Props = React.ImgHTMLAttributes<HTMLImageElement>;

/**
 * Demo/placeholder image URLs in this design may 404. Hiding on error lets the
 * dotted placeholder background (rendered behind the image) show through,
 * matching the original design's data-fb behavior.
 */
const FallbackImage = React.forwardRef<HTMLImageElement, Props>(
  function FallbackImage({ onError, alt = "", ...props }, ref) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        ref={ref}
        alt={alt}
        {...props}
        onError={(e) => {
          e.currentTarget.style.visibility = "hidden";
          onError?.(e);
        }}
      />
    );
  }
);

export default FallbackImage;
