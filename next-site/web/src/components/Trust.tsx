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
  const banks = useRef<HTMLDivElement>(null); // הפס יושב מחוץ ל-section, ולכן הוא מקבל ref משלו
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
        // ה-25 נוחת כמו החותמת "לא נבדק" בסקשן הבעיה (גדול ומסובב, ואז נוחת), ואחרי זה מתנדנד לאט
        // כמו הדמויות. האנימציה על ה-span הפנימי, כי על ה-p יושב כבר הפרלקסה של data-para.
        gsap.from(".n25", { scale: 0.35, rotate: -22, opacity: 0, duration: 1.1, ease: "back.out(1.6)", scrollTrigger: { trigger: ref.current, start: "top 65%", once: true } });
        gsap.to(".n25", { rotate: 3, y: -10, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.2 });
        // פס הבנקים: הפס נפתח מהאמצע לצדדים, והשמות נוסעים בלולאה
        gsap.from(banks.current, { clipPath: "inset(0 50% 0 50%)", duration: 1.2, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: { trigger: banks.current, start: "top 92%", once: true } });
      });
    },
    { scope: ref }
  );

  return (
    <>
      <section ref={ref} id="trust" aria-labelledby="trust-t" className="zone overflow-x-clip">
        <div className="wrap grid items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
          <p
            data-para="0.9"
            className="shout num -rotate-[4deg] text-[clamp(10rem,6rem+16vw,22rem)] leading-[0.75]! text-paper [-webkit-text-stroke:clamp(3px,0.4vw,5px)_var(--ink)] [filter:drop-shadow(0_14px_10px_rgba(37,28,89,.18))] [paint-order:stroke_fill]"
            aria-hidden
          >
            <span ref={num} className="n25 inline-block">25</span>
          </p>
          <div>
            <p className="kick">
              <i>04</i>
              {TRUST.kick}
            </p>
            {/* הכותרת נכנסת שורה אחרי שורה, מטושטשת ומחליקה מהצדדים, כמו הכותרות המדורגות בדף (data-line ב-DepthFX) */}
            <h2 id="trust-t" data-lines className="shout mt-4 text-[length:var(--t-title)]">
              <span data-line className="block">{TRUST.title[0]}</span>
              <span data-line className="block text-tag">{TRUST.title[1]}</span>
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

      {/* פס הבנקים: נוסע בלולאה (ארבעה עותקים זהים של הרשימה, כדי שגם במסך רחב לא ייפתח חור; רק הראשון נקרא בקורא מסך). שמות בטקסט,
          כי אין עדיין קבצי לוגו רשמיים (ראו למעלה). כשיגיעו הלוגואים, מחליפים את הטקסט בתמונות באותו li. */}
      <div ref={banks} className="banks overflow-hidden border-y border-hair bg-paper">
        <div className="marquee flex w-max py-6">
          {[0, 1, 2, 3].map((k) => (
            <ul key={k} aria-label={k ? undefined : "הבנקים שהתיק מוגש אליהם"} aria-hidden={k ? true : undefined} className="flex shrink-0 items-center">
              {TRUST.banks.map((b) => (
                <li key={b} className="shout whitespace-nowrap pe-[clamp(2.5rem,5vw,4.5rem)] text-[clamp(1.25rem,1rem+0.8vw,1.75rem)] text-ink/70">
                  {b}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
