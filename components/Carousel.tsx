"use client";

import { useState } from "react";
import { useLightbox } from "./LightboxContext";

interface Slide {
  src: string;
  alt: string;
  maxWidth?: string;
}

interface Props {
  slides: Slide[];
  caption?: string;
}

export default function Carousel({ slides, caption }: Props) {
  const [current, setCurrent] = useState(0);
  const { open } = useLightbox();

  function goTo(idx: number) {
    setCurrent(Math.max(0, Math.min(idx, slides.length - 1)));
  }

  const currentCaption = slides[current]?.alt || caption || "";

  return (
    <div className="w-full my-7">
      {/* Frame */}
      <div
        className="w-full overflow-hidden relative bg-bg-warm"
        style={{ border: "0.5px solid var(--color-border)" }}
      >
        {/* Track */}
        <div
          className="flex"
          style={{
            transform: `translateX(-${100 * current}%)`,
            transition: "transform 200ms ease-out",
          }}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-full flex justify-center items-center"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-auto max-w-full block cursor-zoom-in"
                style={{ maxWidth: slide.maxWidth }}
                onClick={() => open(slide.src, slide.alt)}
              />
            </div>
          ))}
        </div>

        {/* Prev button */}
        <button
          onClick={() => goTo(current - 1)}
          disabled={current === 0}
          aria-label="Previous"
          className="absolute top-1/2 left-4 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-bg-card text-ink-mid hover:text-ink text-sm cursor-pointer z-10 disabled:opacity-30 disabled:pointer-events-none transition-colors duration-[120ms] select-none"
          style={{ border: "0.5px solid var(--color-border)" }}
        >
          ←
        </button>

        {/* Next button */}
        <button
          onClick={() => goTo(current + 1)}
          disabled={current === slides.length - 1}
          aria-label="Next"
          className="absolute top-1/2 right-4 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-bg-card text-ink-mid hover:text-ink text-sm cursor-pointer z-10 disabled:opacity-30 disabled:pointer-events-none transition-colors duration-[120ms] select-none"
          style={{ border: "0.5px solid var(--color-border)" }}
        >
          →
        </button>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-1.5 mt-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-[5px] h-[5px] rounded-full cursor-pointer border-none p-0 transition-colors duration-150 ${
              i === current ? "bg-accent" : "bg-border-mid"
            }`}
          />
        ))}
      </div>

      {/* Caption */}
      {currentCaption && (
        <div className="text-[11px] text-ink-ghost text-center mt-2">
          {currentCaption}
        </div>
      )}
    </div>
  );
}
