"use client";
// איך זה עובד: דרך אחת שמתמלאת באדום עם הגלילה. בכל תחנה שלב, ולידו דמות מאוירת שעושה בדיוק את השלב הזה.
// במחשב התחנות מתחלפות צדדים סביב הקו, בנייד הקו בצד והכל בטור אחד. המספר הגדול מאחור זז לאט (עומק).
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CtaLink } from "./CtaLink";
import { STEPS } from "@/lib/content";
import { MOTION_OK } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ART = [
  { src: "/img/doodles/phone.webp", w: 484, h: 1151 },
  { src: "/img/doodles/reading.webp", w: 437, h: 1132 },
  { src: "/img/doodles/couple-seated.webp", w: 722, h: 850 },
  { src: "/img/doodles/calculator.webp", w: 432, h: 1139 },
  { src: "/img/doodles/couple-key.webp", w: 615, h: 1142 },
];

export default function Steps() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // "כמה זמן זה לוקח?" ו"כמה זה עולה?": הכותרת עולה מתוך מסכה, אותה כניסה כמו כותרות הסקשנים בדף
        gsap.from(".ask-t", { yPercent: 70, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1, stagger: 0.15, ease: "expo.out", clearProps: "clipPath", scrollTrigger: { trigger: ".ask", start: "top 85%" } });
        gsap.fromTo(".road-fill", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".road", start: "top 62%", end: "bottom 62%", scrub: 0.4 } });
        gsap.utils.toArray<HTMLElement>(".stop").forEach((li, i) => {
          const side = i % 2 ? 1 : -1;
          const tl = gsap.timeline({ scrollTrigger: { trigger: li, start: "top 70%", toggleActions: "play none none reverse" } });
          tl.from(li.querySelector(".node"), { scale: 0, duration: 0.5, ease: "back.out(3)" })
            .from(li.querySelector(".txt"), { x: 70 * side, opacity: 0, duration: 0.8, ease: "expo.out" }, 0.05)
            .from(li.querySelector(".art"), { y: 90, scale: 0.75, opacity: 0, duration: 0.9, ease: "back.out(1.5)" }, 0.15);
          gsap.fromTo(li.querySelector(".ghost"), { yPercent: 35 }, { yPercent: -35, ease: "none", scrollTrigger: { trigger: li, start: "top bottom", end: "bottom top", scrub: true } });
          ScrollTrigger.create({ trigger: li, start: "top 62%", onEnter: () => li.classList.add("on"), onLeaveBack: () => li.classList.remove("on") });
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="steps" aria-labelledby="steps-t" className="zone overflow-x-clip">
      <div className="wrap">
        {/* כותרת ממורכזת בשתי שורות: "5 שלבים מהשיחה הראשונה" / "ועד שהכסף מועבר למוכר" */}
        <div className="text-center">
          <p className="kick">
            <i>05</i>
            {STEPS.kick}
          </p>
          <h2 id="steps-t" className="shout mt-4 text-[length:var(--t-title)]">
            <span className="block">{STEPS.title[0]}</span>
            <span className="block">{STEPS.title[1]}</span>
          </h2>
        </div>

        <ol className="road relative mt-[clamp(3rem,7vw,6rem)] grid gap-[clamp(4rem,9vw,9rem)]">
          <span aria-hidden className="absolute inset-y-0 start-[21px] w-[2px] bg-hair md:start-1/2 md:translate-x-1/2">
            <span className="road-fill absolute inset-0 origin-top bg-tag" />
          </span>
          {STEPS.items.map((it, i) => {
            const a = ART[i];
            const flip = i % 2 === 1;
            return (
              <li key={it.t} className="stop group relative grid grid-cols-[minmax(0,1fr)_88px] items-center gap-4 ps-16 md:grid-cols-2 md:gap-[clamp(4rem,10vw,9rem)] md:ps-0">
                <span className="node shout num absolute start-0 top-0 z-[1] grid size-11 place-items-center rounded-full border-2 border-hair bg-paper text-[length:var(--t-sub)] text-ink-soft transition-colors duration-300 group-[.on]:border-tag group-[.on]:bg-tag group-[.on]:text-white md:start-1/2 md:top-1/2 md:size-14 md:-translate-y-1/2 md:translate-x-1/2">
                  {i + 1}
                </span>
                <div className={`txt relative ${flip ? "md:order-2" : ""}`}>
                  <span aria-hidden className="ghost shout num pointer-events-none absolute -top-[0.45em] start-[-0.06em] -z-[1] select-none text-[clamp(6rem,4rem+8vw,12rem)] leading-none text-ink/[0.06]">
                    0{i + 1}
                  </span>
                  <h3 className="shout text-[length:var(--t-head)]">{it.t}</h3>
                  <p className="mt-3 max-w-[34ch] text-[length:var(--t-body)] leading-[1.5] text-ink-soft">{it.d}</p>
                </div>
                <div className={`art flex justify-center ${flip ? "md:order-1 md:justify-end" : "md:justify-start"}`} aria-hidden>
                  <Image
                    src={a.src}
                    alt=""
                    width={a.w}
                    height={a.h}
                    sizes="240px"
                    className={`h-[150px] w-auto max-w-none md:h-[clamp(200px,22vw,290px)] origin-bottom [filter:drop-shadow(0_14px_10px_rgba(37,28,89,.16))]`}
                  />
                </div>
              </li>
            );
          })}
        </ol>

        {/* זמנים ומחירים בגלוי: שני כרטיסים. הגבר עם הכובע והחשבון הארוך עומד על קו המסגרת העליון של "כמה זמן זה לוקח?",
            בשכבה מעל הכרטיס: הנעליים על הקו, הגוף מעליו */}
        <div className="mt-16 grid gap-4 md:mt-[clamp(14rem,22vw,20rem)] md:grid-cols-2 md:gap-6">
          {[STEPS.time, STEPS.cost].map((g, gi) => (
            <div key={g.t} data-rise className={`ask relative rounded-[var(--r-card)] border border-hair bg-paper p-6`}>
              {gi === 0 && (
                <Image src="/img/doodles/reading.webp" alt="" aria-hidden width={437} height={1132} sizes="(min-width: 768px) 140px, 100px" className="pointer-events-none absolute bottom-[calc(100%-6px)] left-[12%] z-[2] h-[200px] w-auto max-md:hidden origin-bottom md:h-[clamp(230px,20vw,300px)] [animation:sway_5s_ease-in-out_infinite_alternate] [filter:drop-shadow(0_10px_6px_rgba(37,28,89,.14))]" />
              )}
              {/* בטלפון בלבד: אותו גבר עם הכובע עובר לכרטיס "כמה זה עולה?", בחלק הלבן הריק משמאל לכותרת ולשורה הראשונה.
                  הראש יוצא קצת מעל הכרטיס (בין הכרטיסים), והרגליים על הקו שמעל "פגישת ייעוץ". לא מסתיר טקסט */}
              {gi === 1 && (
                <Image src="/img/doodles/reading.webp" alt="" aria-hidden width={437} height={1132} sizes="70px" className="pointer-events-none absolute -top-4 left-6 z-[2] h-[160px] w-auto origin-bottom md:hidden [animation:sway_5s_ease-in-out_infinite_alternate] [filter:drop-shadow(0_10px_6px_rgba(37,28,89,.14))]" />
              )}
              <h3 className="ask-t shout text-[length:var(--t-head)] leading-none">{g.t}</h3>
              <ul className="mt-4 grid gap-3">
                {g.items.map((x) => {
                  const [k, ...v] = x.split(": ");
                  return (
                    <li key={x} className="border-t border-hair pt-3 leading-[1.5]">
                      <b className="block">{k}</b>
                      <span className="text-ink-soft">{v.join(": ")}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* איפה: שורה אחת לרוחב מתחת לשני הכרטיסים, והכפתור בסוף השורה */}
        <div data-rise className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-[var(--r-card)] bg-ink p-6 text-wall md:mt-16 md:flex-nowrap md:px-8">
          <h3 className="shout shrink-0 text-[length:var(--t-title)] leading-none">{STEPS.where.t}</h3>
          <p className="leading-[1.5] text-wall/85 md:flex-1">{STEPS.where.d}</p>
          <div className="grid shrink-0 justify-items-start gap-2">
            <CtaLink label={STEPS.cta} cta="steps" />
            <p className="text-[length:var(--t-tiny)] text-wall/70">השיחה הראשונה עליי.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
