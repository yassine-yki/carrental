"use client";

import { useState, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, Car } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  images: string[];
  alt: string;
}

export function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [current, setCurrent] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const total = images.length;

  const goTo = useCallback((index: number) => {
    setCurrent(Math.max(0, Math.min(index, total - 1)));
  }, [total]);

  const prev = () => goTo(current - 1);
  const next = () => goTo(current + 1);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchMove(e: React.TouchEvent) {
    touchEndX.current = e.touches[0].clientX;
  }

  function handleTouchEnd() {
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50;
    if (diff > threshold) next();
    else if (diff < -threshold) prev();
  }

  if (total === 0) {
    return (
      <div className="flex aspect-[16/10] items-center justify-center rounded-2xl bg-slate-100 text-slate-300">
        <Car className="h-20 w-20" />
      </div>
    );
  }

  if (total === 1) {
    return (
      <div className="overflow-hidden rounded-2xl bg-slate-100">
        <img src={images[0]} alt={alt} className="aspect-[16/10] w-full object-cover" />
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Swipe container */}
      <div
        ref={containerRef}
        className="overflow-hidden rounded-2xl bg-slate-100"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`${alt} — photo ${i + 1}`}
              className="aspect-[16/10] w-full shrink-0 object-cover"
              loading={i === 0 ? "eager" : "lazy"}
              draggable={false}
            />
          ))}
        </div>
      </div>

      {/* Arrow buttons — hidden on mobile (swipe instead) */}
      {current > 0 && (
        <button
          onClick={prev}
          className="absolute left-2 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white/90 p-2 shadow-md backdrop-blur-sm transition-transform hover:scale-110 sm:flex"
          aria-label="Image précédente"
        >
          <ChevronLeft className="h-5 w-5 text-slate-700" />
        </button>
      )}
      {current < total - 1 && (
        <button
          onClick={next}
          className="absolute right-2 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white/90 p-2 shadow-md backdrop-blur-sm transition-transform hover:scale-110 sm:flex"
          aria-label="Image suivante"
        >
          <ChevronRight className="h-5 w-5 text-slate-700" />
        </button>
      )}

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={cn(
              "h-2 rounded-full transition-all",
              i === current ? "w-6 bg-white" : "w-2 bg-white/50"
            )}
            aria-label={`Photo ${i + 1}`}
          />
        ))}
      </div>

      {/* Counter badge */}
      <span className="absolute right-3 top-3 rounded-full bg-black/50 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
        {current + 1}/{total}
      </span>
    </div>
  );
}
