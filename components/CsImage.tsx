"use client";

import { useLightbox } from "./LightboxContext";

interface Props {
  src: string;
  alt: string;
  maxWidth?: string;
  caption?: string;
  style?: React.CSSProperties;
}

export function CsImage({ src, alt, maxWidth, caption, style }: Props) {
  const { open } = useLightbox();

  return (
    <div className="my-7">
      <div
        className="w-full overflow-hidden flex justify-center items-center bg-bg-warm"
        style={{ border: "0.5px solid var(--color-border)" }}
      >
        <img
          src={src}
          alt={alt}
          className="w-auto max-w-full block cursor-zoom-in"
          style={{ maxWidth, ...style }}
          onClick={() => open(src, alt)}
        />
      </div>
      {caption && (
        <p className="text-[11px] text-ink-ghost text-center mt-2">{caption}</p>
      )}
    </div>
  );
}

export function CsImagePair({
  images,
}: {
  images: { src: string; alt: string }[];
}) {
  const { open } = useLightbox();

  return (
    <div className="grid grid-cols-2 gap-3 my-7 max-[480px]:grid-cols-1">
      {images.map((img) => (
        <img
          key={img.src}
          src={img.src}
          alt={img.alt}
          className="w-full block cursor-zoom-in"
          style={{ border: "0.5px solid var(--color-border)" }}
          onClick={() => open(img.src, img.alt)}
        />
      ))}
    </div>
  );
}

export function CsImageGrid({
  images,
}: {
  images: { src: string; alt: string }[];
}) {
  const { open } = useLightbox();

  return (
    <div className="grid grid-cols-2 gap-3 my-7 max-[480px]:grid-cols-1">
      {images.map((img) => (
        <img
          key={img.src}
          src={img.src}
          alt={img.alt}
          className="w-full block cursor-zoom-in"
          style={{ border: "0.5px solid var(--color-border)" }}
          onClick={() => open(img.src, img.alt)}
        />
      ))}
    </div>
  );
}
