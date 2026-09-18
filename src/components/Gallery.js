"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// Photo grid with a keyboard-friendly lightbox.
export default function Gallery({ photos }) {
  const [index, setIndex] = useState(null);
  const closeRef = useRef(null);
  const open = index !== null;

  const step = useCallback((d) => setIndex((i) => (i + d + photos.length) % photos.length), [photos.length]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  return (
    <>
      <ul className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4 md:gap-4">
        {photos.map((p, i) => (
          <li key={p.src} className={i === 0 ? "col-span-2 row-span-2" : i === 5 || i === photos.length - 2 ? "md:col-span-2" : i === photos.length - 1 ? "col-span-2" : ""}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative h-full w-full overflow-hidden rounded-2xl"
              aria-label={`Open photo: ${p.caption}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-4 pb-3 pt-10 text-left text-sm font-bold text-paper">
                {p.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[index].caption}
          className="on-ink fixed inset-0 z-[70] flex flex-col bg-ink/95 p-4 text-paper sm:p-8"
          onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        >
          <div className="flex items-center justify-between">
            <p className="font-display text-xl">
              {photos[index].caption}
              <span className="ml-3 text-sm text-paper/50">
                {index + 1} / {photos.length}
              </span>
            </p>
            <button ref={closeRef} type="button" onClick={() => setIndex(null)} className="rounded-full p-2 hover:bg-paper/10" aria-label="Close photo">
              <X className="h-7 w-7" />
            </button>
          </div>
          <div className="relative my-4 flex-1" onClick={(e) => e.target === e.currentTarget && setIndex(null)}>
            <Image src={photos[index].src} alt={photos[index].alt} fill sizes="100vw" className="object-contain" />
          </div>
          <div className="flex justify-center gap-3">
            <button type="button" onClick={() => step(-1)} className="rounded-full border border-paper/25 p-3 hover:bg-paper/10" aria-label="Previous photo">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" onClick={() => step(1)} className="rounded-full border border-paper/25 p-3 hover:bg-paper/10" aria-label="Next photo">
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
