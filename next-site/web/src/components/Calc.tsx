"use client";
// מחשבון: הגולש עושה משהו. שלושה ערכים עם מחוון ו-+/-, וההחזר מתחלף כמו מונה. ליד: הטופס להחזר המדויק.
// תנועה: כרטיס המחשבון והטופס נכנסים מהצדדים ונעים בעומק שונה בגלילה (פרלקס), והטופס מרחף כל הזמן בעדינות.
import { useEffect, useMemo, useRef, useState } from "react";
import { Mark } from "./Mark";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import LeadForm from "./LeadForm";
import { CALC } from "@/lib/content";
import { MOTION_OK } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Knob = { key: "amount" | "years" | "rate"; label: string; min: number; max: number; step: number; fmt: (v: number) => string };
const KNOBS: Knob[] = [
  { key: "amount", label: "סכום המשכנתא", min: 200000, max: 3000000, step: 50000, fmt: (v) => `₪${v.toLocaleString("he-IL")}` },
  { key: "years", label: "מספר שנים", min: 5, max: 30, step: 1, fmt: (v) => `${v} שנים` },
  { key: "rate", label: "ריבית משוערת", min: 1, max: 8, step: 0.1, fmt: (v) => `${v.toFixed(1)}%` },
];

function pmt(amount: number, years: number, rate: number) {
  const r = rate / 100 / 12;
  const n = years * 12;
  return r === 0 ? amount / n : (amount * r) / (1 - Math.pow(1 + r, -n));
}

/** מונה: כל ספרה גוללת לערך החדש */
function Odometer({ value }: { value: number }) {
  const s = Math.round(value).toLocaleString("he-IL");
  return (
    <span className="inline-flex" dir="ltr" aria-hidden>
      {s.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="relative inline-block h-[1em] w-[0.42em] overflow-hidden">
            <span className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-[700ms] ease-[var(--e-breath)] motion-reduce:transition-none" style={{ transform: `translateY(-${Number(ch)}em)` }}>
              {Array.from({ length: 10 }, (_, d) => (
                <span key={d} className="block h-[1em] text-center leading-none">
                  {d}
                </span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} className="inline-block leading-none">
            {ch}
          </span>
        )
      )}
    </span>
  );
}

export default function Calc() {
  const [v, setV] = useState({ amount: 1200000, years: 25, rate: 4.5 });
  const pay = useMemo(() => pmt(v.amount, v.years, v.rate), [v]);
  const [said, setSaid] = useState(Math.round(pay));
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => {
    clearTimeout(t.current);
    t.current = setTimeout(() => setSaid(Math.round(pay)), 500); // קורא מסך: רק אחרי שהערך נרגע
  }, [pay]);

  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const st = { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true };
        gsap.fromTo(".calc-card", { y: 70 }, { y: -40, ease: "none", scrollTrigger: st });
        gsap.fromTo(".calc-side", { y: 140 }, { y: -90, ease: "none", scrollTrigger: st });
        gsap.from(".calc-card", { x: 60, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".calc-card", start: "top 85%" } });
        gsap.from(".calc-form", { x: -60, rotate: -2, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".calc-side", start: "top 85%" } });
        gsap.from(".calc-card .knob", { y: 24, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".calc-card", start: "top 70%" } });
        gsap.to(".calc-float", { y: -10, rotate: 0.6, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });
    },
    { scope: ref }
  );

  const set = (k: Knob, val: number) => setV((o) => ({ ...o, [k.key]: Math.min(k.max, Math.max(k.min, Math.round(val / k.step) * k.step)) }));

  return (
    <section ref={ref} id="calc" aria-labelledby="calc-t" className="zone overflow-x-clip bg-[linear-gradient(180deg,var(--wall),var(--calm))]">
      <div className="wrap grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-14">
        <div>
          <p className="kick">
            <i>06</i>
            {CALC.kick}
          </p>
          <h2 id="calc-t" className="shout mt-4 text-[length:var(--t-title)]">
            {CALC.title}
          </h2>
          {/* "בואו לבדוק...": מודגש וגדול, עם חץ בקו של האיורים שמצביע למטה אל המחשבון */}
          <p className="mt-6 flex items-end gap-3">
            <span className="shout text-[length:var(--t-head)] leading-[1.05] text-ink">{CALC.ask}</span>
            <svg viewBox="0 0 64 76" aria-hidden className="h-[clamp(52px,5vw,72px)] w-auto shrink-0 translate-y-[45%] text-ink [animation:bob_1.6s_ease-in-out_infinite]" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M56 6C30 6 12 22 16 66" />
              <path d="M5 54l11 13 12-11" />
            </svg>
          </p>
          <div className="calc-card mt-8 rounded-[var(--r-card)] border border-hair bg-paper p-6 md:p-8">
            <p className="text-[length:var(--t-tiny)] font-bold text-ink-soft">{CALC.result}</p>
            <p className="shout num mt-2 flex items-baseline gap-2 text-[clamp(4.5rem,3rem+5vw,8rem)] leading-none text-ink">
              <Odometer value={pay} />
              <span className="text-[0.45em]">₪</span>
            </p>
            <p className="sr-only" aria-live="polite">
              ההחזר החודשי המשוער: {said.toLocaleString("he-IL")} שקלים
            </p>
            <div className="mt-8 grid gap-7">
              {KNOBS.map((k) => (
                <div key={k.key} className="knob">
                  <div className="flex items-center justify-between gap-3">
                    <label htmlFor={`k-${k.key}`} className="font-bold">
                      {k.label}
                    </label>
                    <div className="flex items-center gap-2">
                      <button type="button" className="grid size-10 place-items-center rounded-full border border-hair text-[length:var(--t-sub)] hover:border-ink" onClick={() => set(k, v[k.key] - k.step)} aria-label={`פחות ${k.label}`}>
                        −
                      </button>
                      <output htmlFor={`k-${k.key}`} className="num min-w-[9ch] text-center font-bold" dir="ltr">
                        {k.fmt(v[k.key])}
                      </output>
                      <button type="button" className="grid size-10 place-items-center rounded-full border border-hair text-[length:var(--t-sub)] hover:border-ink" onClick={() => set(k, v[k.key] + k.step)} aria-label={`יותר ${k.label}`}>
                        +
                      </button>
                    </div>
                  </div>
                  <input
                    id={`k-${k.key}`}
                    type="range"
                    min={k.min}
                    max={k.max}
                    step={k.step}
                    value={v[k.key]}
                    onChange={(e) => set(k, Number(e.target.value))}
                    aria-valuetext={k.fmt(v[k.key])}
                    className="mt-3 w-full accent-[var(--ink)]"
                  />
                </div>
              ))}
            </div>
            <p className="mt-6 text-[length:var(--t-tiny)] font-bold text-tag">{CALC.note}</p>
          </div>
        </div>
        <div className="calc-side md:pt-24">
          <div className="calc-float md:sticky md:top-8"><div className="calc-form rounded-[var(--r-card)] border-t-[3px] border-tag bg-paper p-6 shadow-[0_30px_60px_-36px_rgba(37,28,89,.4)]">
            <h3 className="shout text-[length:var(--t-head)] leading-tight">
              <span className="block">{CALC.formTitle[0]}</span>
              <span className="block"><Mark text={CALC.formTitle[1]} word={CALC.formMark} /></span>
            </h3>
            <LeadForm form="calc" className="mt-5" />
          </div></div>
        </div>
      </div>
    </section>
  );
}
