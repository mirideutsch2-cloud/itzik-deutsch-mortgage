"use client";
// מאוחר מדי: שני מסלולים על ציר. בגלילה שניהם מתמלאים יחד, אבל המסלול "אחרי החתימה" נשבר בתחנה השלישית,
// ו"לפני החתימה" מגיע עד המפתח.
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LATE } from "@/lib/content";
import { MOTION_OK } from "@/lib/motion";
import { CtaLink } from "./CtaLink";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function Track({ kind, t, items }: { kind: "after" | "before"; t: string; items: string[] }) {
  const bad = kind === "after";
  return (
    <div className={`track track-${kind} relative rounded-[var(--r-card)] border p-6 md:p-8 ${bad ? "border-hair bg-paper/60" : "border-ink bg-paper"}`}>
      <p className={`text-[0.9375rem] font-bold ${bad ? "text-ink-soft" : "text-ink"}`}>{t}</p>
      <ol className="relative mt-6 grid gap-8 md:grid-cols-3 md:gap-6">
        {/* הקו */}
        <span aria-hidden className="absolute right-[11px] top-3 bottom-3 w-[2px] bg-hair md:inset-x-3 md:top-[11px] md:bottom-auto md:h-[2px] md:w-auto">
          <span className={`fill absolute inset-0 origin-top md:origin-right ${bad ? "bg-tag" : "bg-ink"}`} />
        </span>
        {items.map((it, i) => (
          <li key={it} className={`st relative flex gap-4 md:block ${bad && i === 2 ? "broken" : ""}`}>
            <span
              aria-hidden
              className={`dot relative z-[1] grid size-6 shrink-0 place-items-center rounded-full border-2 bg-paper text-[0.75rem] font-bold ${bad ? "border-tag text-tag" : "border-ink text-ink"}`}
            >
              {bad && i === 2 ? "!" : i + 1}
            </span>
            <span className={`block md:mt-4 ${bad && i === 2 ? "font-bold text-tag" : ""}`}>{it}</span>
          </li>
        ))}
      </ol>
      {bad ? (
        <svg aria-hidden className="crack pointer-events-none absolute left-[12%] top-[46%] hidden h-16 w-10 md:block" viewBox="0 0 40 64">
          <path d="M20 0 10 18l14 8-12 14 10 8-6 16" fill="none" stroke="var(--tag)" strokeWidth="2" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
        </svg>
      ) : (
        <svg aria-hidden className="key absolute -top-5 left-6 h-12 w-12 text-ink" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="16" cy="24" r="8" />
          <path d="M24 24h18M36 24v6M41 24v4" />
          <rect x="5" y="30" width="7" height="13" rx="2" transform="rotate(-18 8 36)" fill="var(--tag)" stroke="none" />
        </svg>
      )}
    </div>
  );
}

export default function Late() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const desk = matchMedia("(min-width: 768px)").matches;
        const st = { trigger: ".tracks", start: "top 75%", end: "bottom 55%", scrub: 0.5 };
        const prop = desk ? "scaleX" : "scaleY";
        gsap.fromTo(".track-before .fill", { [prop]: 0 }, { [prop]: 1, ease: "none", scrollTrigger: st });
        const tl = gsap.timeline({ scrollTrigger: st });
        tl.fromTo(".track-after .fill", { [prop]: 0 }, { [prop]: 0.78, ease: "none", duration: 0.8 })
          .to(".crack path", { strokeDashoffset: 0, duration: 0.15 })
          .to(".track-after", { x: 6, duration: 0.03, yoyo: true, repeat: 3 }, "<")
          .to(".track-after", { rotate: -0.6, duration: 0.05 });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="late" aria-labelledby="late-t" className="zone">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
          <div>
            <p className="kick">
              <i>07</i>
              <s />
              {LATE.kick}
            </p>
            <h2 id="late-t" className="shout mt-4 text-[length:var(--t-title)]">
              {LATE.title[0]}
              <br />
              <span className="text-tag">{LATE.title[1]}</span>
            </h2>
          </div>
          <p className="max-w-[56ch] self-end">{LATE.p}</p>
        </div>
        <div className="tracks mt-12 grid gap-8">
          <Track kind="after" t={LATE.after.t} items={LATE.after.items} />
          <Track kind="before" t={LATE.before.t} items={LATE.before.items} />
        </div>
        <CtaLink className="mt-10" cta="late" />
      </div>
    </section>
  );
}
