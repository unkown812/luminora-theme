import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { useFocusTrap } from "@/hooks/use-focus-trap";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

/** Accessible image lightbox with keyboard navigation. */
export function Lightbox({ images, index, onClose, onIndexChange }: LightboxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const image = images[index];
  const prev = () => onIndexChange((index - 1 + images.length) % images.length);
  const next = () => onIndexChange((index + 1) % images.length);

  useFocusTrap(containerRef, true, onClose);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onIndexChange((index - 1 + images.length) % images.length);
      if (e.key === "ArrowRight") onIndexChange((index + 1) % images.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, images.length, onIndexChange]);

  if (!image) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      onClick={onClose}
    >
      <button
        className="absolute right-4 top-4 rounded-full bg-background/20 p-2 text-white transition hover:bg-background/35"
        onClick={onClose}
        aria-label="Close image preview"
      >
        <X size={22} />
      </button>
      {images.length > 1 && (
        <>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-background/20 p-2 text-white transition hover:bg-background/35"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-background/20 p-2 text-white transition hover:bg-background/35"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}
      <figure className="max-h-[88vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-[78vh] w-auto rounded-2xl object-contain shadow-2xl"
        />
        {image.caption && (
          <figcaption className="mt-3 text-center text-sm text-white/85">
            {image.caption}
          </figcaption>
        )}
      </figure>
    </div>
  );
}
