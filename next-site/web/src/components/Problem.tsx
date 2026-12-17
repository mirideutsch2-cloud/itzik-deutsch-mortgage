"use client";
// הבעיה: החוזה על השולחן. דף נייר עם שני טורים, "מה הבנק בודק" ו"מה הוא לא בודק".
// הרגע: קו עט אדום נמתח מתחת לטור השני בגלילה, ואז החותמת "לא נבדק" נוחתת עליו.
import { useRef } from "react";
import { Mark, Strong } from "./Mark";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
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
          { scale: 2.6, autoAlpha: 0, rotate: 17 },
          { scale: 1, autoAlpha: 1, rotate: 0, duration: 0.5, ease: "power3.out", scrollTrigger: { trigger: ".sheet", start: "top 40%", toggleActions: "play none none reverse" } }
        );
        // הדף נוחת על השולחן מזווית, השורות נכתבות אחת אחרי השנייה, והחותמת מזיזה אותו קצת כשהיא נוחתת
        gsap.from(".sheet", { rotate: -6, rotateX: 28, y: 90, transformPerspective: 1100, scrollTrigger: { trigger: ".sheet", start: "top bottom", end: "top 45%", scrub: true } });
        gsap.from(".sheet li", { x: -24, opacity: 0, stagger: 0.12, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: ".sheet", start: "top 65%" } });
        gsap.fromTo(".sheet", { x: 0 }, { keyframes: { x: [0, -5, 4, -2, 0] }, duration: 0.35, delay: 0.32, scrollTrigger: { trigger: ".sheet", start: "top 40%", toggleActions: "play none none none" } });
        // כניסה לטור הטקסט: כל בלוק עולה בתורו (הכותרת והתווית כבר נכנסות ב-DepthFX)
        gsap.from(".lead > p:not(.kick), .lead > blockquote, .lead > .btn", { y: 36, opacity: 0, duration: 0.9, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: ".lead", start: "top 80%" } });
        // הדף מרחף כל הזמן, בעדינות: עולה, יורד, ונוטה קצת
        gsap.to(".hover", { y: -12, rotate: -1.2, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
        // "לא נבדק" פועם שוב ושוב
        gsap.to(".beat", { scale: 1.1, duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1 });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="problem" className="zone overflow-x-clip" aria-labelledby="problem-t">
      <div className="wrap grid items-center gap-12 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-16">
        <div className="lead">
          <p className="kick">
            <i>02</i>
            {PROBLEM.kick}
          </p>
          <h2 id="problem-t" className="shout mt-4 text-[length:var(--t-title)] [text-wrap:balance]">
            <span className="block">{PROBLEM.title[0]}</span>
            <span className="block">{PROBLEM.title[1]}</span>
          </h2>
          <p className="mt-6 max-w-[40ch] text-[length:var(--t-body)] leading-[1.5]"><Strong text={PROBLEM.p1} phrase={PROBLEM.p1Bold} /></p>
          <blockquote className="shout mt-8 border-s-[3px] border-tag ps-6 text-[length:var(--t-sub)] leading-tight md:text-[length:var(--t-head)]">
            <span className="block">{PROBLEM.quote[0]}</span>
            <span className="block"><Mark text={PROBLEM.quote[1]} word={PROBLEM.quoteMark} /></span>
          </blockquote>
          <CtaLink className="mt-8" cta="problem" />
        </div>

        {/* הדף על השולחן */}
        <div className="hover">
        <p className="sr-only">{PROBLEM.p2}</p>
        <figure className="sheet relative mx-auto w-full max-w-[460px] rotate-[2.5deg] rounded-[6px] bg-paper p-8 shadow-[0_2px_4px_rgba(37,28,89,.06),0_40px_70px_-30px_rgba(37,28,89,.45)] md:p-8">
          <figcaption className="flex items-center justify-between border-b border-hair pb-3 text-[length:var(--t-tiny)] font-bold text-ink-soft">
            <span>מה הבנק בודק</span>
            <span className="num">טופס 01</span>
          </figcaption>
          <ul className="mt-6 grid gap-3">
            {PROBLEM.checks.map((c) => (
              <li key={c} className="flex items-center gap-3 text-bank">
                <Check />
                <span className="text-ink">{c}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-b border-hair pb-3 text-[length:var(--t-tiny)] font-bold text-ink-soft">הבנק לא בודק</p>
          <ul className="relative mt-6 grid gap-3">
            {PROBLEM.misses.map((c) => (
              <li key={c} className="flex max-w-[64%] items-start gap-3 font-bold leading-snug text-tag">
                <Miss />
                <span>{c}</span>
              </li>
            ))}
            <svg className="pen pointer-events-none absolute -bottom-4 right-0 h-6 w-[64%]" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden>
              <path d="M298 10C220 4 140 18 60 9 40 7 18 12 2 16" fill="none" stroke="var(--tag)" strokeWidth="2.4" strokeLinecap="round" pathLength={1} strokeDasharray="1" />
            </svg>
          </ul>
          <div className="mt-12 flex items-end justify-between text-[length:var(--t-tiny)] text-ink-soft">
            <span>חתימה: ____________</span>
            <span className="num">תאריך: __ / __</span>
          </div>
          {/* החותמת: מלבן כפול בדיו אדומה, יושבת בשטח הריק ליד "הבנק לא בודק" ולא מסתירה טקסט */}
          <div className="stamp absolute bottom-[19%] left-[6%] -rotate-[11deg] text-tag mix-blend-multiply" aria-hidden>
            <div className="rounded-[10px] border-[3px] border-current p-[3px]">
              <div className="beat rounded-[6px] border border-current px-4 pb-2 pt-2 text-center">
                <b className="shout block text-[length:var(--t-head)] leading-none">לא נבדק</b>
                <span className="mt-1 block text-[length:var(--t-tiny)] font-bold">לפני החתימה</span>
              </div>
            </div>
          </div>
        </figure>
        </div>
      </div>
    </section>
  );
}

// סקשן נפרד אחרי הבעיה: איציק בגדול לאורך, ולידו הכרטיס "חייבים לבדוק עם יועץ משכנתאות" ככותרת. הכל ממורכז.
// איציק בשכבה מעל הכרטיס: הכתף שלו עולה על הקצה של הכרטיס, ולכרטיס יש ריפוד בצד הזה כדי שהטקסט לא יוסתר.
// בטלפון: איציק למעלה ויוצא מאחורי הכרטיס: התחתית שלו נכנסת מאחורי החלק העליון של הכרטיס, בלי רווח.
export function ProblemMust() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".note", { y: 40, opacity: 0, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: ".note", start: "top 85%" } });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="must" className="overflow-x-clip pb-[clamp(64px,4rem+4vw,144px)] md:pb-0" aria-labelledby="must-t">
      <div className="wrap flex flex-col items-center justify-center md:flex-row">
        <Image src="/img/itzik-cut.webp" alt="איציק דייטש" width={900} height={1200} sizes="(min-width: 768px) 360px, 280px" className="relative z-0 -mb-12 h-[clamp(24rem,14rem+16vw,34rem)] w-auto shrink-0 drop-shadow-[0_10px_18px_rgba(37,28,89,.2)] md:z-[2] md:-me-36 md:mb-0" />
        <div className="note relative z-[1] w-full max-w-[54ch] rounded-[var(--r-card)] border border-hair bg-paper p-6 text-center shadow-[0_24px_50px_-34px_rgba(37,28,89,.35)] md:p-8 md:ps-36">
          <h2 id="must-t" className="shout text-[length:var(--t-head)] leading-tight text-ink [text-wrap:balance]">
            <Mark text={PROBLEM.must} word={PROBLEM.mustMark} />
          </h2>
          <p className="mt-4 text-[length:var(--t-body)] leading-[1.5] text-ink-soft [text-wrap:pretty]"><Strong text={PROBLEM.p3} phrase={PROBLEM.p3Bold} /></p>
        </div>
      </div>
      {/* קו כחול דק מקצה לקצה, כמו בסוף הסקשן של "עוד לא": איציק עומד עליו ולא מתחיל באוויר (בטלפון הוא יוצא מאחורי הכרטיס) */}
      <div aria-hidden className="hidden border-t-[1.5px] border-ink md:block" />
    </section>
  );
}
