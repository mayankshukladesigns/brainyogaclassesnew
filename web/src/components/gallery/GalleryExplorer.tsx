"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, CloseIcon, PlayIcon } from "@/components/icons";
import { VIDEO_POSTER, galleryItems, type GalleryItem } from "@/content/gallery";

/*
 * /gallery filters, grid and viewer (Gallery.dc.html, GalleryStates.dc.html).
 *
 * - Filters All / Photos / Videos (tabs, arrow keys move between them).
 * - Masonry grid: 3 columns, 2 under 900px, 1 under 560px. Photos load lazily
 *   over a soft colour block, so the page never jumps; a photo that fails shows
 *   "Photo couldn't load" and keeps its caption.
 * - The viewer is a native modal <dialog>: focus stays inside, Esc closes it and
 *   focus returns to the photo last shown. ← / → and swiping move through
 *   the current filter; "3 of 28" is announced. Videos play only when tapped,
 *   with controls.
 */
type Filter = "all" | "photo" | "video";
const filters: readonly { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "photo", label: "Photos" },
  { id: "video", label: "Videos" },
];
const tints = ["bg-lavender-150", "bg-butter-tint", "bg-mint-tint", "bg-coral-tint"] as const;

function Thumb({ item, index }: { item: GalleryItem; index: number }) {
  const [failed, setFailed] = useState(false);
  const isVideo = item.kind === "video";
  const width = isVideo ? VIDEO_POSTER.width : item.width;
  const height = isVideo ? Math.round((VIDEO_POSTER.width * 12) / 9) : item.height;
  if (failed) {
    return (
      <span
        className="grid place-items-center bg-[repeating-linear-gradient(45deg,var(--lavender-150)_0_14px,var(--lavender-100)_14px_28px)] text-[15px] font-semibold text-text"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        Photo couldn’t load
      </span>
    );
  }
  return (
    <Image
      src={isVideo ? item.poster : item.src}
      width={width}
      height={height}
      alt={item.title}
      sizes="(max-width: 559px) 90vw, (max-width: 899px) 45vw, 360px"
      loading={index < 3 ? "eager" : "lazy"}
      fetchPriority={index === 0 ? "high" : undefined}
      onError={() => setFailed(true)}
      className={`block h-auto w-full ${isVideo ? "aspect-[9/12] object-cover" : ""}`}
    />
  );
}

export function GalleryExplorer({ intro }: { intro: ReactNode }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState(-1);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const gridRef = useRef<HTMLElement>(null);
  const lastViewed = useRef(-1);
  const swipeX = useRef<number | null>(null);
  const baseId = useId();

  const list = filter === "all" ? galleryItems : galleryItems.filter((x) => x.kind === filter);
  const count = (f: Filter) => (f === "all" ? galleryItems.length : galleryItems.filter((x) => x.kind === f).length);
  const n = list.length;
  const current = view >= 0 && view < n ? list[view] : null;

  useEffect(() => {
    if (current) lastViewed.current = view;
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (current && !dialog.open) dialog.showModal();
    if (!current && dialog.open) dialog.close();
  }, [current, view]);

  const close = () => setView(-1);
  const step = (by: number) => setView((v) => (v + by + n) % n);

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const to = e.key === "ArrowRight" ? (i + 1) % 3 : e.key === "ArrowLeft" ? (i + 2) % 3 : -1;
    if (to < 0) return;
    e.preventDefault();
    setFilter(filters[to].id);
    document.getElementById(`${baseId}-tab-${filters[to].id}`)?.focus();
  };
  const onViewerKey = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.target instanceof HTMLVideoElement) return; // let the video use its own arrow keys
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };
  const onPointerDown = (e: PointerEvent) => {
    swipeX.current = e.pointerType === "mouse" ? null : e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };

  const pill = (on: boolean) =>
    `inline-flex min-h-(--tap) cursor-pointer items-center gap-2.5 rounded-pill border-2 border-ink py-2.5 pr-3 pl-5 text-base font-semibold ${
      on ? "bg-ink text-white" : "bg-white text-ink hover:bg-lavender-50"
    }`;
  const countClass = (on: boolean) =>
    `grid h-[26px] min-w-[26px] place-items-center rounded-pill px-1.5 text-[13px] font-bold ${on ? "bg-coral text-ink" : "bg-lavender-100"}`;
  const roundButton =
    "grid size-14 flex-none cursor-pointer place-items-center rounded-pill border-0 bg-white text-ink max-sm:size-12";

  return (
    <>
      <section className="px-(--gutter) pb-10">
        <div className="mx-auto grid max-w-site grid-cols-[1.2fr_1fr] items-end gap-14 max-md:grid-cols-1 max-md:gap-7">
          {intro}
          <div role="tablist" aria-label="Show" className="flex flex-wrap justify-end gap-2 max-md:justify-start">
        {filters.map((f, i) => {
          const on = filter === f.id;
          return (
            <button
              key={f.id}
              id={`${baseId}-tab-${f.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${baseId}-grid`}
              tabIndex={on ? 0 : -1}
              onClick={() => setFilter(f.id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={pill(on)}
            >
              {f.label}
              <span className={countClass(on)}>{count(f.id)}</span>
            </button>
          );
        })}
          </div>
        </div>
      </section>

      <section
        ref={gridRef}
        id={`${baseId}-grid`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${filter}`}
        className="px-(--gutter) pt-6 pb-24 max-md:pb-20"
      >
        <div className="mx-auto max-w-site">
        {n === 0 ? (
          <div className="grid justify-items-start gap-3 py-10">
            <span aria-hidden="true" className="font-hand text-2xl text-red-ink">
              more coming soon
            </span>
            <p className="m-0 text-xl font-bold">No {filter === "video" ? "videos" : "photos"} here yet</p>
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="min-h-(--tap) cursor-pointer rounded-pill border-2 border-ink bg-white px-5 text-base font-semibold text-ink"
            >
              See all photos
            </button>
          </div>
        ) : (
          <ul key={filter} className="gallery-in m-0 list-none columns-3 gap-5 p-0 max-md:columns-2 max-sm:columns-1">
            {list.map((item, i) => (
              <li key={item.src} className="mb-5 break-inside-avoid">
                <figure className="m-0">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    data-i={i}
                    onClick={() => setView(i)}
                    className={`relative block w-full cursor-zoom-in overflow-hidden rounded-[22px] border-0 p-0 transition-transform duration-200 ease-soft hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 ${tints[i % tints.length]}`}
                  >
                    <span className="sr-only">{item.kind === "video" ? "Play video: " : "Open photo: "}</span>
                    <Thumb item={item} index={i} />
                    {item.kind === "video" && (
                      <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-pill bg-white py-1.5 pr-3 pl-2 text-sm font-bold text-ink">
                        <PlayIcon size={20} /> Video
                      </span>
                    )}
                  </button>
                  <figcaption aria-hidden="true" className="mx-1 mt-2.5 text-[15.5px] leading-[1.4] text-text">
                    {item.title}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
        </div>
      </section>

      <dialog
        ref={dialogRef}
        aria-label={current?.title ?? "Photo viewer"}
        className="media-viewer"
        onClose={() => {
          setView(-1);
          // Back to the photo the visitor was last looking at (it may not be the one they opened).
          gridRef.current?.querySelector<HTMLElement>(`[data-i="${lastViewed.current}"]`)?.focus();
        }}
        onKeyDown={onViewerKey}
      >
        {current && (
          <div
            className="flex h-full flex-col items-center px-6 pt-[min(6vh,56px)] pb-6 max-sm:px-3"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            <div className="mb-4 flex w-full max-w-[1100px] items-center justify-between">
              <span aria-live="polite" className="text-base font-semibold">
                {view + 1} of {n}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="grid size-12 cursor-pointer place-items-center rounded-pill border-2 border-white bg-transparent text-white"
              >
                <CloseIcon size={20} />
              </button>
            </div>
            <div className="relative flex min-h-0 w-full max-w-[1100px] flex-1 items-center justify-center gap-4 max-sm:gap-2">
              <button type="button" onClick={() => step(-1)} aria-label="Previous" className={roundButton}>
                <ChevronLeft size={22} />
              </button>
              <div className="flex h-full min-w-0 flex-1 items-center justify-center">
                {current.kind === "photo" ? (
                  <Image
                    key={current.src}
                    src={current.src}
                    width={current.width}
                    height={current.height}
                    alt={current.title}
                    sizes="(max-width: 1100px) 90vw, 1000px"
                    className="block h-auto max-h-[min(72vh,720px)] w-auto max-w-full rounded-[18px] object-contain"
                  />
                ) : (
                  <video
                    key={current.src}
                    src={current.src}
                    poster={current.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="block max-h-[min(72vh,720px)] max-w-full rounded-[18px] bg-black"
                  >
                    <track kind="captions" />
                  </video>
                )}
              </div>
              <button type="button" onClick={() => step(1)} aria-label="Next" className={roundButton}>
                <ChevronRight size={22} />
              </button>
            </div>
            <p className="mt-[18px] mb-0 text-center text-[19px] font-semibold">{current.title}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
