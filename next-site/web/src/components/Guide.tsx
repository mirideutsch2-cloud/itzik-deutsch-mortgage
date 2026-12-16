"use client";
// המדריך: איציק עומד לפני "עוד לא" ענק. המילה עוברת מקו מתאר לאדום מלא וזזה לאט מאחוריו,
// והפסקה מתבהרת מילה אחרי מילה. איציק נגמר בדיוק על הקו שבו הקיר מתחלף לפס התיקים.
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GUIDE } from "@/lib/content";
import { MOTION_OK } from "@/lib/motion";
import { CtaLink } from "./CtaLink";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Guide() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(".giant", { xPercent: 5 }, { xPercent: -5, ease: "none", scrollTrigger: { trigger: ".stage", start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(".giant", { color: "rgba(229,33,32,0)" }, { color: "rgba(229,33,32,1)", ease: "none", scrollTrigger: { trigger: ".stage", start: "top 70%", end: "center 55%", scrub: true } });
        // השיחה: קודם הזוג שואל, ואז איציק עונה
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".stage", start: "top 60%" } });
        tl.from(".bub1", { scale: 0.4, opacity: 0, duration: 0.45, ease: "back.out(2)" }).from(".bub2", { scale: 0.4, opacity: 0, duration: 0.45, ease: "back.out(2)" }, "+=0.7");
        const ot = gsap.timeline({ scrollTrigger: { trigger: ".office", start: "top 60%" } });
        ot.from(".obub1", { scale: 0.4, opacity: 0, duration: 0.45, ease: "back.out(2)" }).from(".obub2", { scale: 0.4, opacity: 0, duration: 0.45, ease: "back.out(2)" }, "+=0.7");
        gsap.fromTo(
          ".w",
          { opacity: 0.18, filter: "blur(3px)" },
          { opacity: 1, filter: "blur(0px)", stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".para", start: "top 85%", end: "bottom 50%", scrub: true } }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="guide" aria-labelledby="guide-t" className="pt-[clamp(64px,4rem+4vw,120px)]">
      <div className="wrap md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10">
        <div className="relative z-[3]">
          <p className="kick">
            <i>03</i>
            <s />
            {GUIDE.kick}
          </p>
          <h2 id="guide-t" className="shout mt-4 text-[length:var(--t-title)]">
            {GUIDE.title} <span className="text-tag">״{GUIDE.word}״</span>
          </h2>
          <p className="para mt-6 max-w-[46ch] text-[1.125rem] md:text-[1.25rem]">
            {GUIDE.p.split(" ").map((w, i) => (
              <span key={i} className="w">
                {w}{" "}
              </span>
            ))}
          </p>
          <CtaLink className="mt-8" cta="guide" />
        </div>

        <div className="stage relative mt-10 h-[min(64svh,560px)] overflow-hidden md:mt-0 md:h-[min(78svh,720px)]">
          <p
            aria-hidden
            className="giant shout absolute right-0 top-[4%] z-0 grid select-none whitespace-nowrap text-start text-[clamp(6rem,30vw,11rem)] md:text-[clamp(8rem,15vw,17rem)] leading-[0.82] [-webkit-text-stroke:2px_var(--tag)]"
          >
            {GUIDE.word.split(" ").map((x) => (
              <span key={x}>{x}</span>
            ))}
          </p>
          <Image
            src="/img/itzik-cut.webp"
            alt="איציק דייטש, יועץ משכנתאות"
            width={900}
            height={1200}
            sizes="(min-width: 768px) 40vw, 80vw"
            className="absolute bottom-0 left-[44%] z-[1] h-[92%] max-md:left-[60%] max-md:h-[84%] w-auto max-w-none -translate-x-1/2 drop-shadow-[-18px_10px_24px_rgba(80,55,20,.22)]"
          />
          {/* הזוג המאויר מדבר עם איציק */}
          <Image src="/img/doodles/couple-key.webp" alt="" width={615} height={1142} className="absolute bottom-0 left-0 z-[2] h-[58%] max-md:h-[46%] w-auto origin-bottom [animation:sway_4.6s_ease-in-out_infinite_alternate]" aria-hidden />
          <p className="bub1 absolute bottom-[60%] max-md:bottom-[48%] left-[2%] z-[3] max-w-[15ch] origin-bottom-left rounded-[18px] border-2 border-ink bg-paper px-4 py-2.5 text-[0.9375rem] font-bold leading-snug text-ink after:absolute after:-bottom-[9px] after:left-6 after:size-4 after:rotate-45 after:border-b-2 after:border-r-2 after:border-ink after:bg-paper">
            מצאנו דירה! אפשר לחתום?
          </p>
          <p className="bub2 absolute left-[48%] top-[6%] z-[3] max-w-[17ch] origin-bottom-right rounded-[18px] bg-ink px-4 py-2.5 text-[0.9375rem] font-bold leading-snug text-wall after:absolute after:-bottom-[7px] after:right-8 after:size-4 after:rotate-45 after:bg-ink max-md:left-[40%]">
            עוד לא. קודם בודקים איזה החזר באמת מתאים לכם.
          </p>
        </div>
      </div>

      {/* פס התיקים: הקיר מתחלף כאן, ואיציק נגמר בדיוק על הקו */}
      <div className="border-t-[1.5px] border-ink bg-paper">
        <div className="wrap grid gap-4 py-10 md:grid-cols-[1fr_1fr_auto] md:items-start md:gap-8 md:py-14">
          {GUIDE.stories.map((s, i) => (
            <article key={s.tab} className="relative rounded-[var(--r-card)] border border-hair bg-wall p-6 pt-8">
              <span className="absolute -top-3 right-6 rounded-[6px] bg-ink px-3 py-1 text-[0.8125rem] font-bold text-wall">
                תיק {i + 1} · {s.tab}
              </span>
              <p>{s.text}</p>
            </article>
          ))}
          <p className="grid text-[0.875rem] text-ink-soft md:pt-2">
            {GUIDE.sign.split(" · ").map((x) => (
              <span key={x} className="whitespace-nowrap">{x}</span>
            ))}
          </p>
        </div>
      </div>
      {/* המשרד: איציק יושב מאחורי השולחן מול הזוג. המצלמה בגובה עיניים של יושבים,
          לכן איציק נחתך בדיוק בקו העליון של השולחן, והזוג (קרוב יותר) גדול יותר. */}
      <div className="bg-paper"><div className="wrap pb-[clamp(3rem,6vw,5rem)]">
        <div className="office relative aspect-[4/3] overflow-hidden rounded-[28px] md:aspect-[16/9]">
          <div className="absolute inset-y-0 left-[-23.3%] w-[133.3%] md:inset-0 md:w-full">
            <Image src="/img/office.webp" alt="" fill sizes="(min-width: 1360px) 1280px, 133vw" className="object-cover grayscale contrast-[1.05] brightness-[1.03]" />
            <Image
              src="/img/itzik-desk.webp"
              alt="איציק דייטש יושב במשרד מול זוג"
              width={676}
              height={810}
              sizes="(min-width: 768px) 14vw, 30vw"
              className="absolute bottom-[47.9%] left-[63%] h-[27.5%] w-auto max-w-none -translate-x-1/2 grayscale contrast-[1.08] brightness-[0.9] [filter:grayscale(1)_contrast(1.08)_brightness(.9)_drop-shadow(-14px_6px_10px_rgba(0,0,0,.35))]"
            />
            {/* צל מגע על השולחן מתחת לאיציק, כדי שישב בתוך החדר ולא מעליו */}
            <span aria-hidden className="absolute bottom-[45.6%] left-[63%] h-[3%] w-[15%] -translate-x-1/2 rounded-[50%] bg-black/35 blur-[6px]" />
            <Image
              src="/img/doodles/couple-seated.webp"
              alt=""
              aria-hidden
              width={722}
              height={850}
              sizes="(min-width: 768px) 32vw, 60vw"
              className="absolute bottom-[2%] left-[24%] h-[64%] w-auto origin-bottom [animation:sway_5s_ease-in-out_infinite_alternate] [filter:drop-shadow(0_10px_6px_rgba(0,0,0,.22))]"
            />
            <p className="obub1 absolute left-[30%] max-md:left-[24%] top-[10%] max-w-[16ch] origin-bottom-left rounded-[18px] border-2 border-ink bg-paper px-4 py-2.5 text-[0.9375rem] font-bold leading-snug text-ink after:absolute after:-bottom-[9px] after:left-6 after:size-4 after:rotate-45 after:border-b-2 after:border-r-2 after:border-ink after:bg-paper max-md:text-[0.8125rem]">
              כמה נוכל לעמוד בו כל חודש?
            </p>
            <p className="obub2 absolute left-[66%] max-md:left-[50%] max-md:top-[4%] top-[8%] max-w-[17ch] origin-bottom-left rounded-[18px] bg-ink px-4 py-2.5 text-[0.9375rem] font-bold leading-snug text-wall after:absolute after:-bottom-[7px] after:left-6 after:size-4 after:rotate-45 after:bg-ink max-md:text-[0.8125rem]">
              בואו נחשב את זה יחד, לפני החתימה.
            </p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
