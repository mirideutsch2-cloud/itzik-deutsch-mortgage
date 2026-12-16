"use client";
// איך זה עובד: השיא של הדף. הסרט (25 שניות, 5 שוטים) מתנגן עם הגלילה, וכל שוט הוא שלב.
// מעליו כרטיס השלב שמתחלף ופסי ההתקדמות. כל חמשת השלבים כתובים גם כרשימה רגילה (לקוראי מסך ובלי תנועה).
import { useCallback, useState } from "react";
import FilmScroll from "./FilmScroll";
import { CtaLink } from "./CtaLink";
import { STEPS } from "@/lib/content";

const COUNT = 303;
const pad = (i: number) => String(i + 1).padStart(3, "0");

export default function Steps() {
  const [p, setP] = useState(0);
  const path = useCallback((i: number, small: boolean) => `/film/${small ? "m" : "d"}/${pad(i)}.webp`, []);
  const step = Math.min(4, Math.floor(p * 5));
  const local = p * 5 - step;
  const s = STEPS.items[step];

  return (
    <section id="steps" aria-labelledby="steps-t">
      <div className="wrap zone !pb-10">
        <p className="kick">
          <i>05</i>
          <s />
          {STEPS.kick}
        </p>
        <h2 id="steps-t" className="shout mt-4 text-[length:var(--t-title)]">
          {STEPS.title[0]}
          <br />
          {STEPS.title[1]}
        </h2>
        <ol className="sr-only">
          {STEPS.items.map((it, i) => (
            <li key={it.t}>
              {i + 1}. {it.t}: {it.d}
            </li>
          ))}
        </ol>
      </div>

      <FilmScroll count={COUNT} path={path} heightVh={620} onProgress={setP} className="bg-oak">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(21,15,58,.62),transparent_45%)]" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 z-[2] pb-[calc(96px+env(safe-area-inset-bottom))] md:pb-[max(24px,4svh)]" aria-hidden>
          <div className="wrap">
            <div className="flex gap-1.5">
              {STEPS.items.map((it, i) => (
                <span key={it.t} className="h-[3px] flex-1 overflow-hidden rounded-sm bg-white/35">
                  <span className="block h-full bg-white" style={{ width: `${i < step ? 100 : i > step ? 0 : local * 100}%` }} />
                </span>
              ))}
            </div>
            <div className="mt-5 grid items-end gap-4 text-white md:grid-cols-[auto_minmax(0,1fr)] md:gap-10">
              <p className="shout num text-[clamp(5rem,3rem+6vw,9rem)] leading-[0.75]">0{step + 1}</p>
              <div key={step} className="[animation:rise_.6s_var(--e-breath)_both]">
                <p className="shout text-[clamp(2.2rem,1.4rem+2.4vw,3.6rem)]">{s.t}</p>
                <p className="mt-2 max-w-[44ch] text-white/90">{s.d}</p>
              </div>
            </div>
          </div>
        </div>
      </FilmScroll>

      <div className="wrap flex flex-wrap items-center gap-4 py-10">
        <CtaLink label={STEPS.cta} cta="steps" />
        <p className="text-[0.9375rem] text-ink-soft">השיחה הראשונה עליי.</p>
      </div>
    </section>
  );
}
