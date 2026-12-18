"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Shot } from "@/data/portfolio";
import { Reveal } from "@/components/ui";

export function Gallery({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const desktop = shots.filter((s) => s.device === "desktop");
  const mobile = shots.filter((s) => s.device === "mobile");

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)),
    [shots.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const thumb = (s: Shot, sizes: string, idx: number) => (
    <button
      type="button"
      onClick={() => setOpen(shots.indexOf(s))}
      aria-label={`Enlarge screenshot: ${s.alt}`}
      className="group block w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-bg-subtle shadow-sm transition-all duration-300 hover:border-accent/50 hover:shadow-lg"
    >
      <Image
        src={s.src}
        alt={s.alt}
        width={s.width}
        height={s.height}
        sizes={sizes}
        priority={idx === 0}
        className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </button>
  );

  const current = open === null ? null : shots[open];
  // Feature the first desktop shot full-width only when that leaves even rows of two.
  const wideFirst = desktop.length % 2 === 1;

  return (
    <>
      {desktop.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2">
          {desktop.map((s, i) => (
            <Reveal key={s.src} delay={(i % 2) * 0.06} className={wideFirst && i === 0 ? "sm:col-span-2" : undefined}>
              <figure>
                {thumb(s, wideFirst && i === 0 ? "(min-width: 1152px) 1100px, 100vw" : "(min-width: 640px) 50vw, 100vw", i)}
                <figcaption className="mt-3 text-sm text-fg-subtle">{s.alt}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      )}

      {mobile.length > 0 && (
        <div className="mt-14">
          <p className="mb-6 font-mono text-sm text-fg-subtle">Mobile</p>
          <div className="grid grid-cols-2 items-start gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {mobile.map((s, i) => (
              <Reveal key={s.src} delay={i * 0.05}>
                <figure>
                  {thumb(s, "(min-width: 1024px) 220px, 45vw", -1)}
                  <figcaption className="mt-2 text-xs leading-snug text-fg-subtle">{s.alt}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm sm:p-10"
          onClick={close}
        >
          <Image
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="100vw"
            className="max-h-full w-auto max-w-full rounded-lg object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-4 py-1.5 text-center text-sm text-white/90">
            {current.alt} · {open! + 1}/{shots.length}
          </p>
          <button
            type="button"
            autoFocus
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="size-5" />
          </button>
          {shots.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
