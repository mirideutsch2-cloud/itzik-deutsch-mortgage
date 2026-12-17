"use client";
// המדריך: הכותרת בשורות מדורגות וממורכזות, כמו ההצהרה שאחרי ההירו, ומתחתיה "לפעמים התשובה הנכונה היא עוד לא".
// אחר כך האיש עם הכובע (מהסדרה המאוירת) לפני "עוד לא" ענק (המילה עוברת מקו מתאר לאדום מלא וזזה לאט מאחוריו), ולידו הפסקה
// שמתבהרת מילה אחרי מילה. הדמות נגמרת בדיוק על הקו שבו הקיר מתחלף לפס התיקים.
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GUIDE } from "@/lib/content";
import { MOTION_OK } from "@/lib/motion";
import { CtaLink } from "./CtaLink";
import { Staggered } from "./Statement";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ביטוי המפתח המודגש בפסקה (המילים מפוצלות לאנימציה, אז מסמנים לפי אינדקס מילים)
const BOLD_FROM = GUIDE.p.slice(0, GUIDE.p.indexOf(GUIDE.pBold)).split(" ").length - 1;
const BOLD_TO = BOLD_FROM + GUIDE.pBold.split(" ").length;

export default function Guide() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(".giant", { xPercent: 5 }, { xPercent: -5, ease: "none", scrollTrigger: { trigger: ".stage", start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(".giant", { color: "rgba(229,33,32,0)" }, { color: "rgba(229,33,32,1)", ease: "none", scrollTrigger: { trigger: ".stage", start: "top 70%", end: "center 55%", scrub: true } });
        gsap.fromTo(
          ".w",
          { opacity: 0.18, filter: "blur(3px)" }, // נחשף מילה אחר מילה, ונגמר כשהפסקה ברבע התחתון של המסך
          { opacity: 1, filter: "blur(0px)", stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".para", start: "top 92%", end: "bottom 78%", scrub: true } }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="guide" aria-labelledby="guide-t" className="overflow-x-clip pt-[clamp(64px,4rem+4vw,144px)]">
      <div className="wrap text-center">
        <p className="kick">
          <i>03</i>
          {GUIDE.kick}
        </p>
        <Staggered as="h2" id="guide-t" lines={GUIDE.lines} className="mt-4 text-start" />
      </div>

      <div className="wrap mt-[clamp(2rem,5vw,4rem)] md:grid md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-center md:gap-12">
        <div className="stage relative h-[min(64svh,560px)] overflow-hidden md:h-[min(78svh,720px)]">
          <div className="absolute right-0 md:right-[16%] top-[4%] z-0 text-start">
            <p className="text-[length:var(--t-sub)] font-bold">
              {GUIDE.quote} <span className="sr-only">{GUIDE.word}</span>
            </p>
            <p
              aria-hidden
              className="giant shout mt-2 grid select-none whitespace-nowrap text-start text-[clamp(6rem,30vw,11rem)] md:text-[clamp(8rem,15vw,17rem)] leading-[0.82]! [-webkit-text-stroke:2px_var(--tag)]"
            >
              {GUIDE.word.split(" ").map((x) => (
                <span key={x}>{x}</span>
              ))}
            </p>
          </div>
          {/* האיש עם הכובע קורא את ההצעה מול "עוד לא" (התמונה של איציק עברה לכרטיס בסקשן הבעיה) */}
          <Image src="/img/doodles/reading.webp" alt="" width={437} height={1132} sizes="(min-width: 768px) 22vw, 40vw" className="absolute bottom-0 left-[40%] z-[2] h-[88%] max-md:left-[56%] max-md:h-[80%] w-auto max-w-none -translate-x-1/2 origin-bottom [animation:sway_4.6s_ease-in-out_infinite_alternate]" aria-hidden />
        </div>

        <div className="relative z-[3] py-12 md:py-0">
          <p className="para max-w-[46ch] text-[length:var(--t-body)]">
            {GUIDE.p.split(" ").map((w, i) => (
              <span key={i} className={i >= BOLD_FROM && i < BOLD_TO ? "w font-bold text-ink" : "w"}>
                {w}{" "}
              </span>
            ))}
          </p>
          <CtaLink className="mt-8" cta="guide" />
        </div>
      </div>

      {/* פס התיקים: הקיר מתחלף כאן, והדמות נגמרת בדיוק על הקו */}
      <div className="border-t-[1.5px] border-ink bg-paper">
        <div className="wrap py-12 md:py-16">
          <h3 className="shout text-[length:var(--t-head)]">{GUIDE.storiesTitle}</h3>
          {/* סיפור אחד גדול, אחד קטן, ולצדם הזוג עם המפתח (הסוף הטוב של הסיפור). הטקסט עצמו לא השתנה */}
          <div className="mt-8 grid items-end gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)_auto] md:gap-8">
            {GUIDE.stories.map((s, i) => (
              <article key={s.tab} data-rise className={`relative rounded-[var(--r-card)] border border-hair bg-wall p-6 pt-8 ${i === 0 ? "md:p-8 md:pt-12" : ""}`}>
                <span className="absolute -top-3 right-6 rounded-[6px] bg-ink px-3 py-1 text-[length:var(--t-tiny)] font-bold text-wall">
                  תיק {i + 1} · {s.tab}
                </span>
                <p className={i === 0 ? "text-[length:var(--t-sub)] font-bold leading-[1.45]" : ""}>{s.text}</p>
              </article>
            ))}
            <Image src="/img/doodles/couple-key.webp" alt="" aria-hidden width={615} height={1142} sizes="160px" className="mx-auto h-[13rem] w-auto md:h-[17rem]" />
          </div>
        </div>
      </div>
      {/* המשרד: איציק יושב מאחורי השולחן מול הזוג. המצלמה בגובה עיניים של יושבים,
          לכן איציק נחתך בדיוק בקו העליון של השולחן, והזוג (קרוב יותר) גדול יותר. */}
      <div className="bg-paper"><div className="wrap pb-[clamp(4rem,8vw,6rem)]">
        <div className="relative">
          <div data-scene className="office relative aspect-[4/3] overflow-hidden rounded-[28px] md:aspect-[16/9]">
            <div className="absolute inset-y-0 left-0 w-[133.3%] md:inset-0 md:w-full">
              <Image src="/img/office-itzik.webp" alt="איציק דייטש יושב במשרד ומדבר עם זוג" fill sizes="(min-width: 1360px) 1280px, 133vw" data-plate className="object-cover" />
            </div>
          </div>
          {/* הזוג בשכבה מעל הצילום, מחוץ למסכה: הרגליים יוצאות מגבול הכרטיס */}
          <Image
            src="/img/doodles/couple-seated.webp"
            alt=""
            aria-hidden
            width={722}
            height={850}
            data-para="0.3"
            sizes="(min-width: 768px) 32vw, 60vw"
            className="pointer-events-none absolute -bottom-[10%] -left-[3%] z-[2] h-[78%] w-auto origin-bottom [filter:drop-shadow(0_10px_6px_rgba(0,0,0,.22))]"
          />
        </div>
      </div>
      </div>
    </section>
  );
}
