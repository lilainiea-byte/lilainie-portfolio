"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  position?: string;
  fit?: boolean;
  sizes: string;
  className?: string;
  /** Tap or click toggles the full-colour photo (touch has no hover). */
  interactive?: boolean;
};

/** Duotone circle photo: greyscale multiplied over the accent colour, full colour on hover (mouse) or tap. */
export default function Duo({ src, alt, position, fit, sizes, className = "", interactive }: Props) {
  const [full, setFull] = useState(false);
  const img = (
    <Image
      src={src}
      alt={interactive ? "" : alt}
      fill
      sizes={sizes}
      className={fit ? "fit" : undefined}
      style={{ objectPosition: position ?? "50% 50%" }}
    />
  );

  if (interactive) {
    return (
      <button
        type="button"
        className={`duo${full ? " full" : ""} ${className}`}
        aria-pressed={full}
        aria-label={`${alt}. Toggle full colour.`}
        onClick={() => setFull((f) => !f)}
      >
        {img}
      </button>
    );
  }
  return <span className={`duo${full ? " full" : ""} ${className}`}>{img}</span>;
}
