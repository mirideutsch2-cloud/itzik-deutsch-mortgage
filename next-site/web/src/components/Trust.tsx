"use client";
// למה לסמוך: מנוחה כהה אחרי שני רגעים. 25 ענק שסופר מ-0, ושתי עובדות. בלי אנימציה נוספת.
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
    <section ref={ref} id="trust" aria-labelledby="trust-t" className="zone bg-ink text-wall">
      <div className="wrap grid items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
        <p data-para="0.9" className="shout num text-[clamp(10rem,6rem+16vw,22rem)] leading-[0.75]! text-wall" aria-hidden>
          <span ref={num}>25</span>
        </p>
        <div>
          <p className="kick !text-wall/70">
            <i>04</i>
            <s />
            {TRUST.kick}
          </p>
          <h2 id="trust-t" className="shout mt-4 text-[length:var(--t-title)]">
            {TRUST.title[0]}
            <br />
            <span className="text-[var(--tag-on-ink)]">{TRUST.title[1]}</span>
          </h2>
          <p data-rise className="mt-5 max-w-[52ch] text-[1.125rem] leading-[1.5] text-wall/85">{TRUST.p}</p>
          <ul className="mt-8 grid gap-6 border-t border-wall/20 pt-6 sm:grid-cols-2">
            {TRUST.points.map((p) => (
              <li key={p.t} data-rise>
                <b className="shout block text-[2rem]">{p.t}</b>
                <span className="text-wall/80">{p.d}</span>
              </li>
            ))}
          </ul>
          <ul aria-label="הבנקים שהתיק מוגש אליהם" className="mt-8 flex flex-wrap gap-2">
            {TRUST.banks.map((b) => (
              <li key={b} data-rise className="rounded-full border border-wall/30 px-4 py-1.5 text-[0.9375rem] font-bold text-wall/90">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
