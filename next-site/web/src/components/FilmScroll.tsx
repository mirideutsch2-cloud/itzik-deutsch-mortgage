"use client";
import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * A film that plays with the scroll, Apple style: a frame sequence drawn on a canvas.
 * - The section is tall; the canvas is sticky. Progress 0..1 picks the frame.
 * - Frames load coarse to fine (every 8th, then every 4th, 2nd, all), so the film scrubs from the first second
 *   and fills in detail while the visitor reads. The draw always uses the nearest frame already loaded.
 * - Mobile gets a lighter set. Reduced motion: the first frame, still, with the chapters as plain text.
 */
type Props = {
  count: number;
  path: (i: number, small: boolean) => string;
  heightVh?: number;
  onProgress?: (p: number) => void;
  children?: ReactNode;
  className?: string;
};

export default function FilmScroll({ count, path, heightVh = 900, onProgress, children, className }: Props) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    const el = root.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d", { alpha: false })!;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const frames: (HTMLImageElement | null)[] = new Array(count).fill(null);
    let current = 0;
    let wanted = 0;
    let disposed = false;

    const draw = (i: number) => {
      // nearest loaded frame, looking back first so motion never jumps ahead of the scroll
      let k = i;
      while (k >= 0 && !frames[k]) k--;
      if (k < 0) {
        k = i;
        while (k < count && !frames[k]) k++;
      }
      const img = frames[k];
      if (!img) return;
      const cw = cv.width,
        ch = cv.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s,
        h = img.naturalHeight * s;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      current = k;
    };

    const load = (i: number) =>
      new Promise<void>((res) => {
        if (frames[i] || disposed) return res();
        const img = new Image();
        img.decoding = "async";
        img.src = path(i, small);
        img.onload = () => {
          frames[i] = img;
          // redraw if this frame is closer to where the visitor is than what is on screen
          if (Math.abs(i - wanted) < Math.abs(current - wanted)) draw(wanted);
          res();
        };
        img.onerror = () => res();
      });

    // coarse-to-fine queue, a few requests at a time
    const order: number[] = [];
    for (const step of [8, 4, 2, 1]) for (let i = 0; i < count; i += step) if (!order.includes(i)) order.push(i);
    (async () => {
      await load(0);
      draw(0);
      const lanes = 6;
      let next = 0;
      await Promise.all(
        Array.from({ length: lanes }, async () => {
          while (next < order.length && !disposed) await load(order[next++]);
        })
      );
    })();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      draw(wanted);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(cv);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        cb.current?.(self.progress);
        if (reduced) return;
        wanted = Math.min(count - 1, Math.round(self.progress * (count - 1)));
        if (wanted !== current) draw(wanted);
      },
    });

    return () => {
      disposed = true;
      st.kill();
      ro.disconnect();
    };
  }, [count, path]);

  return (
    <section ref={root} className={`relative ${className ?? ""}`} style={{ height: `${heightVh}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        {children}
      </div>
    </section>
  );
}
