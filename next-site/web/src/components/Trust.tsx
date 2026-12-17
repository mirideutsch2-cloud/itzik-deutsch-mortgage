"use client";
// למה לסמוך: 25 ענק בשפת האיורים (מילוי לבן וקו מתאר שחור, כמו הדמויות) שסופר מ-0, ושתי עובדות.
// אחרי הסקשן: פס הבנקים. אין בריפו קבצי לוגו של הבנקים, ואתרי הבנקים חסומים מכאן, לכן הפס מציג
// את שמות הבנקים בטקסט עד שיתווספו קבצי לוגו רשמיים.
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TRUST } from "@/lib/content";
import { MOTION_OK } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Trust() {
  const ref = useRef<HTMLElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const o = { v: 0 };
        gsap.to(o, {
          v: 25,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 65%", once: true },
          onUpdate: () => {
            if (num.current) num.current.textContent = String(Math.round(o.v));
          },
        });
      });
    },
    { scope: ref }
  );

  return (
    <>
      <section ref={ref} id="trust" aria-labelledby="trust-t" className="zone">
        <div className="wrap grid items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
          <p
            data-para="0.9"
            className="shout num -rotate-[4deg] text-[clamp(10rem,6rem+16vw,22rem)] leading-[0.75]! text-paper [-webkit-text-stroke:clamp(3px,0.4vw,5px)_var(--ink)] [filter:drop-shadow(0_14px_10px_rgba(37,28,89,.18))] [paint-order:stroke_fill]"
            aria-hidden
          >
            <span ref={num}>25</span>
          </p>
          <div>
            <p className="kick">
              <i>04</i>
              {TRUST.kick}
            </p>
            <h2 id="trust-t" className="shout mt-4 text-[length:var(--t-title)]">
              {TRUST.title[0]}
              <br />
              <span className="text-tag">{TRUST.title[1]}</span>
            </h2>
            <p data-rise className="mt-5 max-w-[52ch] text-[1.125rem] leading-[1.5] text-ink-soft">{TRUST.p}</p>
            <ul className="mt-8 grid gap-6 border-t border-hair pt-6 sm:grid-cols-2">
              {TRUST.points.map((p) => (
                <li key={p.t} data-rise>
                  <b className="shout block text-[2rem]">{p.t}</b>
                  <span className="text-ink-soft">{p.d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* פס הבנקים: שמות בטקסט, כי אין עדיין קבצי לוגו רשמיים (ראו למעלה) */}
      <div className="border-y border-hair bg-paper">
        <ul aria-label="הבנקים שהתיק מוגש אליהם" className="wrap flex flex-wrap items-center justify-center gap-x-[clamp(1.5rem,4vw,3.5rem)] gap-y-3 py-6 md:justify-between">
          {TRUST.banks.map((b) => (
            <li key={b} data-rise className="shout whitespace-nowrap text-[clamp(1.25rem,1rem+0.8vw,1.75rem)] text-ink/70">
              {b}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
