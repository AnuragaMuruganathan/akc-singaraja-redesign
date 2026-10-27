"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery, galleryCategories, type GalleryCategory } from "@/content/site";

const PREVIEW = 9;

/**
 * Pick spans so the 4-column grid always closes into full rows:
 * one 2×2 feature tile (+3 cells) when there are enough photos, then
 * as many 2-wide tiles (+1 cell each) as needed to reach a multiple of 4.
 */
function layoutFor(n: number) {
  const big = n >= 5 ? 1 : 0;
  const wide = (4 - ((n + 3 * big) % 4)) % 4;
  return { big, wide };
}

export function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory>("Semua");
  const [expanded, setExpanded] = useState(false);
  // Index of the photo open in the viewer; no counter or autoplay by design
  const [viewing, setViewing] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  const all = useMemo(
    () => (filter === "Semua" ? gallery : gallery.filter((g) => g.category === filter)),
    [filter],
  );
  const items = filter === "Semua" && !expanded ? all.slice(0, PREVIEW) : all;
  const { big, wide } = layoutFor(items.length);
  // Grid cells used, for the row count at 2 and 4 columns (caps how tall a row may stretch)
  const cells = items.length + 3 * big + wide;

  const step = (dir: number) => setViewing((v) => (v === null ? v : (v + dir + all.length) % all.length));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (viewing !== null && !dialog.open) dialog.showModal();
    if (viewing === null && dialog.open) dialog.close();
  }, [viewing]);

  const photo = viewing === null ? null : all[viewing];

  // One screen while previewing; grows when the visitor opens every photo
  return (
    <section id="galeri" data-grow={expanded || undefined} className="section screen">
      <div className="shell fill flex flex-col justify-center">
        <div className="reveal flex flex-wrap items-end justify-between gap-[5px]">
          <h2 className="h2">Galeri Kegiatan</h2>
          {/* Wraps instead of scrolling sideways, so every filter is visible on phones */}
          <div role="group" aria-label="Filter galeri" className="flex flex-wrap gap-[5px]">
            {galleryCategories.map((c) => {
              const on = c === filter;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setFilter(c);
                    setExpanded(false);
                  }}
                  className={`min-h-11 rounded-full px-4 text-[0.9rem] font-semibold transition-colors duration-200 ${
                    on ? "bg-maroon text-ivory" : "text-ink hover:bg-sand hover:text-maroon"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        <ul
          style={{ "--rows-2": Math.ceil(cells / 2), "--rows-4": Math.ceil(cells / 4) } as React.CSSProperties}
          className={`mt-[5px] grid grid-flow-row-dense grid-cols-2 gap-[5px] md:grid-cols-4 ${
            expanded
              ? "auto-rows-[clamp(120px,15vw,210px)]"
              : "fill auto-rows-[minmax(0,1fr)] [--rows:var(--rows-2)] max-h-[calc(var(--rows)*14rem)] md:[--rows:var(--rows-4)]"
          }`}
        >
          {items.map((g, i) => {
            const isBig = big === 1 && i === 0;
            const isWide = !isBig && i >= items.length - wide;
            return (
              <li key={g.src} className={`${isBig ? "col-span-2 row-span-2" : ""} ${isWide ? "col-span-2" : ""}`}>
                <button
                  type="button"
                  onClick={() => setViewing(i)}
                  className="tile img-zoom block size-full cursor-zoom-in"
                  aria-label={`Perbesar foto: ${g.alt}`}
                >
                  <Image
                    src={g.src}
                    alt=""
                    fill
                    sizes={isBig || isWide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                    className="object-cover"
                  />
                </button>
              </li>
            );
          })}
        </ul>

        {filter === "Semua" && all.length > PREVIEW && (
          <div className="mt-[5px] flex shrink-0 justify-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="btn btn-ghost"
            >
              {expanded ? "Tampilkan lebih sedikit" : "Lihat semua foto"}
            </button>
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={photo?.alt ?? "Foto galeri"}
        onClose={() => setViewing(null)}
        onClick={(e) => e.target === e.currentTarget && setViewing(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/85"
      >
        {photo && (
          <figure className="relative">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={1280}
              height={960}
              className="h-auto max-h-[85dvh] w-auto max-w-[94vw] rounded-[12px] object-contain"
            />
            <figcaption className="mt-[5px] text-center text-[0.95rem] text-ivory">{photo.alt}</figcaption>
            <button
              type="button"
              onClick={() => setViewing(null)}
              aria-label="Tutup"
              className="absolute right-[5px] top-[5px] grid size-11 place-items-center rounded-full bg-ivory text-maroon"
            >
              <X className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Foto sebelumnya"
              className="absolute left-[5px] top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-maroon"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Foto berikutnya"
              className="absolute right-[5px] top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-maroon"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </figure>
        )}
      </dialog>
    </section>
  );
}
