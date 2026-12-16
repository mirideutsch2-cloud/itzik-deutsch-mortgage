"use client";
// הבעיה: החוזה על השולחן. דף נייר עם שני טורים, "מה הבנק בודק" ו"מה הוא לא בודק".
// הרגע: קו עט אדום נמתח מתחת לטור השני בגלילה, ואז החותמת "לא נבדק" נוחתת עליו.
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Stamp from "./Stamp";
import { CtaLink } from "./CtaLink";
import { PROBLEM } from "@/lib/content";
import { MOTION_OK } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Check = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12 3 3 5-6" />
  </svg>
);
const Miss = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v6M12 16.5v.5" />
  </svg>
);

export default function Problem() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".sheet", start: "top 70%", end: "bottom 60%", scrub: 0.6 } });
        tl.fromTo(".pen path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", duration: 1 });
        gsap.fromTo(
          ".stamp",
          { scale: 2.4, autoAlpha: 0, rotate: 8 },
          { scale: 1, autoAlpha: 1, rotate: -14, duration: 0.5, ease: "power3.out", scrollTrigger: { trigger: ".sheet", start: "top 40%", toggleActions: "play none none reverse" } }
        );
        gsap.from(".sheet", { rotate: 0, y: 40, scrollTrigger: { trigger: ".sheet", start: "top bottom", end: "top 40%", scrub: true } });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="problem" className="zone overflow-x-clip" aria-labelledby="problem-t">
      <div className="wrap grid items-center gap-12 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-16">
        <div>
          <p className="kick">
            <i>02</i>
            <s />
            {PROBLEM.kick}
          </p>
          <h2 id="problem-t" className="shout mt-4 text-[length:var(--t-title)]">
            {PROBLEM.title[0]}
            <br />
            {PROBLEM.title[1]}
          </h2>
          <p className="mt-6 max-w-[52ch]">{PROBLEM.p1}</p>
          <p className="mt-4 max-w-[52ch] font-bold">{PROBLEM.p2}</p>
          <p className="mt-4 max-w-[52ch] text-ink-soft">{PROBLEM.p3}</p>
          <blockquote className="shout mt-8 border-s-[3px] border-tag ps-5 text-[length:var(--t-sub)] leading-tight md:text-[2rem]">
            {PROBLEM.quote[0]}
            <br />
            {PROBLEM.quote[1]}
          </blockquote>
          <CtaLink className="mt-8" cta="problem" />
        </div>

        {/* הדף על השולחן */}
        <figure className="sheet relative mx-auto w-full max-w-[460px] rotate-[2.5deg] rounded-[6px] bg-paper p-7 shadow-[0_2px_4px_rgba(37,28,89,.06),0_40px_70px_-30px_rgba(37,28,89,.45)] md:p-9">
          <figcaption className="flex items-center justify-between border-b border-hair pb-3 text-[0.8125rem] font-bold text-ink-soft">
            <span>מה הבנק בודק</span>
            <span className="num">טופס 01</span>
          </figcaption>
          <ul className="mt-5 grid gap-3">
            {PROBLEM.checks.map((c) => (
              <li key={c} className="flex items-center gap-3 text-bank">
                <Check />
                <span className="text-ink">{c}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-b border-hair pb-3 text-[0.8125rem] font-bold text-ink-soft">הבנק לא בודק</p>
          <ul className="relative mt-5 grid gap-3">
            {PROBLEM.misses.map((c) => (
              <li key={c} className="flex items-center gap-3 font-bold text-tag">
                <Miss />
                <span>{c}</span>
              </li>
            ))}
            <svg className="pen pointer-events-none absolute -bottom-4 right-0 h-6 w-[88%]" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden>
              <path d="M298 10C220 4 140 18 60 9 40 7 18 12 2 16" fill="none" stroke="var(--tag)" strokeWidth="2.4" strokeLinecap="round" pathLength={1} strokeDasharray="1" />
            </svg>
          </ul>
          <div className="mt-10 flex items-end justify-between text-[0.75rem] text-ink-soft">
            <span>חתימה: ____________</span>
            <span className="num">תאריך: __ / __</span>
          </div>
          <div className="stamp absolute -bottom-10 left-2 text-tag md:-bottom-8 md:-left-10">
            <Stamp text="לא נבדק · לפני החתימה · " center={<b className="shout text-[1.6rem] leading-none">לא נבדק</b>} size={132} rotate={0} fontSize={12} />
          </div>
        </figure>
      </div>
    </section>
  );
}
