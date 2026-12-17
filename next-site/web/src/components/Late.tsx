"use client";
// מאוחר מדי: שני כרטיסים זה מול זה. בכל אחד ציר קצר: דירה, חתימה, מפתח. ההבדל היחיד הוא איפה יושבת "בדיקת ההחזר":
// אחרי החתימה (הקטע שאחרי החתימה נצבע אדום, והתוצאה רועדת) או לפניה (הקו כולו כחול, והתוצאה נחתמת בשקט).
// כך רואים במבט אחד למה הסדר חשוב. הסיפור של כל כרטיס מתנגן בלופ, שוב ושוב. מתחת: מי שכבר חתם.
import { useRef } from "react";
import { Mark, Strong } from "./Mark";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LATE } from "@/lib/content";
import { MOTION_OK } from "@/lib/motion";
import { CtaLink } from "./CtaLink";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const X = () => (
  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
const V = () => (
  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);

function Path({ kind, t, items }: { kind: "after" | "before"; t: string; items: string[] }) {
  const bad = kind === "after";
  const chip = (
    <span className={`chip relative z-[2] inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-[length:var(--t-tiny)] font-bold shadow-[0_10px_20px_-10px_rgba(37,28,89,.5)] ${bad ? "bg-tag text-white" : "bg-ink text-wall"}`}>
      בדיקת החזר
    </span>
  );
  const node = (label: string, strong = false) => (
    <span className="relative z-[1] grid justify-items-center gap-2 text-center">
      <span className={`size-4 rounded-full border-[3px] bg-paper ${strong ? "border-ink" : "border-ink/40"}`} />
      <span className={`text-[length:var(--t-tiny)] leading-tight ${strong ? "font-bold" : "text-ink-soft"}`}>{label}</span>
    </span>
  );
  return (
    <article className={`path path-${kind} relative flex flex-col rounded-[var(--r-card)] border p-6 md:p-8 ${bad ? "border-hair bg-paper/70" : "border-ink bg-paper shadow-[0_40px_80px_-50px_rgba(37,28,89,.55)]"}`}>
      <p className="flex items-center gap-2 text-[length:var(--t-body)] font-bold">
        <span className={`grid size-7 place-items-center rounded-full ${bad ? "bg-tag/10 text-tag" : "bg-ink text-wall"}`}>{bad ? <X /> : <V />}</span>
        {t}
      </p>

      {/* הציר: הקו, שלוש תחנות, והבדיקה במקום שלה */}
      <div className="relative mt-8 grid grid-cols-[auto_1fr_auto_1fr_auto] items-start">
        <span aria-hidden className="absolute inset-x-2 top-[7px] h-[3px] rounded-full bg-hair">
          <span className={`line absolute inset-y-0 right-0 w-1/2 origin-right ${bad ? "bg-ink/40" : "bg-ink"}`} />
          <span className={`line absolute inset-y-0 left-0 w-1/2 origin-right ${bad ? "bg-tag" : "bg-ink"}`} />
        </span>
        {node("מצאתם דירה")}
        <span className="flex justify-center -mt-[9px]">{bad ? null : chip}</span>
        {node("חתימה על החוזה", true)}
        <span className="flex justify-center -mt-[9px]">{bad ? chip : null}</span>
        {node("מפתח")}
      </div>

      <ol className="mt-8 grid gap-3">
        {items.slice(0, 2).map((it, i) => (
          <li key={it} className="flex items-center gap-3 text-[length:var(--t-body)]">
            <span className="shout num grid size-8 shrink-0 place-items-center rounded-full border border-hair text-[length:var(--t-body)]">{i + 1}</span>
            {it}
          </li>
        ))}
      </ol>
      <p className={`result mt-6 flex items-center gap-3 rounded-[14px] p-4 text-[length:var(--t-body)] font-bold md:mt-auto md:translate-y-0 ${bad ? "bg-tag/10 text-tag" : "bg-ink text-wall"}`}>
        <span className={`grid size-8 shrink-0 place-items-center rounded-full ${bad ? "bg-tag text-white" : "bg-wall text-ink"}`}>{bad ? <X /> : <V />}</span>
        {items[2]}
      </p>
    </article>
  );
}

export default function Late() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".path").forEach((card) => {
          const bad = card.classList.contains("path-after");
          // כניסה: כל כרטיס נכנס מהצד שלו, נוטה קצת ומתיישר (אחרי החתימה מימין, לפני החתימה משמאל)
          gsap.from(card, { x: bad ? 110 : -110, y: 40, rotate: bad ? 3 : -3, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 85%" } });
          // הסיפור: הקו מתמלא, "בדיקת החזר" נוחתת במקום שלה, הצעדים נכתבים, והתוצאה. עצירה, ומההתחלה
          const result = card.querySelector(".result");
          const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.6, defaults: { immediateRender: false } });
          tl.fromTo(card.querySelectorAll(".line"), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power2.inOut", stagger: 0.35 }, 0.2)
            .fromTo(card.querySelector(".chip"), { y: -46, opacity: 0, rotate: bad ? -12 : 10 }, { y: 0, opacity: 1, rotate: 0, duration: 0.7, ease: "back.out(2.6)" }, bad ? 0.95 : 0.55)
            .fromTo(card.querySelectorAll("ol li"), { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out" }, 0.4)
            .fromTo(result, { y: 20, opacity: 0, scale: 1 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, 1.1);
          if (bad) tl.to(result, { keyframes: { x: [0, -8, 7, -5, 3, 0] }, duration: 0.45, ease: "none" });
          else tl.fromTo(result, { scale: 0.96 }, { scale: 1, duration: 0.5, ease: "back.out(3)" }, "<0.2");
          tl.to({}, { duration: 1.4 }); // התוצאה נשארת על המסך רגע לפני שהלופ מתחיל שוב
          ScrollTrigger.create({ trigger: card, start: "top 75%", end: "bottom top", onToggle: (st) => (st.isActive ? tl.play() : tl.pause()) });
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="late" aria-labelledby="late-t" className="zone overflow-x-clip">
      <div className="wrap">
        <div className="text-center">
          <p className="kick">
            <i>07</i>
            {LATE.kick}
          </p>
          <h2 id="late-t" className="shout mt-4 text-[length:var(--t-title)]">
            <span className="block">{LATE.title[0]}</span>
            <span className="block"><Mark text={LATE.title[1]} word={LATE.titleMark} /></span>
          </h2>
          <p data-rise className="mx-auto mt-6 max-w-[60ch] text-[length:var(--t-body)] leading-[1.5]"><Strong text={LATE.p} phrase={LATE.pBold} /></p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Path kind="after" t={LATE.after.t} items={LATE.after.items} />
          <Path kind="before" t={LATE.before.t} items={LATE.before.items} />
        </div>

        {/* כבר חתמתם: הטקסט, הכפתור מתחתיו, ובצד שמאל הדמות שחותמת מסדרת האיורים */}
        <div data-rise className="mt-16 grid items-end gap-8 border-t border-hair pt-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
          <div>
            <h3 className="shout text-[length:var(--t-title)]">
              <span className="block">{LATE.signed.t[0]}</span>
              <span className="block"><Mark text={LATE.signed.t[1]} word={LATE.signed.mark} /></span>
            </h3>
            <p className="mt-6 max-w-[60ch] text-[length:var(--t-body)] leading-[1.5]"><Strong text={LATE.signed.p} phrase={LATE.signed.pBold} /></p>
            <CtaLink className="mt-8" cta="late" />
          </div>
          <Image src="/img/doodles/signing.webp" alt="" aria-hidden width={417} height={1141} sizes="(min-width: 768px) 140px, 100px" className="pointer-events-none mx-auto h-[220px] w-auto origin-bottom md:mx-0 md:h-[clamp(260px,24vw,340px)] [filter:drop-shadow(0_10px_6px_rgba(37,28,89,.14))]" />
        </div>
      </div>
    </section>
  );
}
