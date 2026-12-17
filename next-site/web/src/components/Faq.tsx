"use client";
// שאלות נפוצות: אקורדיון של details, עובד בלי JS. השאלה על העמלה מחכה לתשובה של איציק (ראו content.ts).
// כניסה: הקו העליון נמתח, וכל שאלה נחשפת מלמטה בתורה.
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FAQ } from "@/lib/content";
import { MOTION_OK } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Faq() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".faq-list", start: "top 80%" } });
        tl.from(".faq-rule", { scaleX: 0, duration: 0.9, ease: "power3.inOut" })
          .from(".faq", { y: 46, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 0.8, stagger: 0.12, ease: "expo.out", clearProps: "clipPath" }, 0.25);
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="faq" aria-labelledby="faq-t" className="zone bg-paper">
      <div className="wrap grid gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-16">
        <div>
          <p className="kick">
            <i>08</i>
            {FAQ.kick}
          </p>
          <h2 id="faq-t" className="shout mt-4 text-[length:var(--t-title)]">{FAQ.title}</h2>
          {/* דמות מסדרת האיורים: מישהו עם טלפון, רגע לפני שהוא שואל */}
          <Image src="/img/doodles/phone.webp" alt="" aria-hidden width={484} height={1151} sizes="(min-width: 768px) 150px, 90px" className="pointer-events-none mx-auto mt-8 h-[180px] w-auto origin-bottom -scale-x-100 md:h-[clamp(240px,22vw,320px)] [filter:drop-shadow(0_10px_6px_rgba(37,28,89,.14))]" />
        </div>
        <div className="faq-list relative">
          <span aria-hidden className="faq-rule absolute inset-x-0 top-0 h-px origin-right bg-ink" />
          {/* hover: השאלה זזה מעט פנימה וה-+ מתמלא בכחול (תגובה עדינה וחד-פעמית, לפי הסקיל) */}
          {FAQ.items.map((f) => (
            <details key={f.q} className="faq group border-b border-hair">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 transition-[padding] duration-300 hover:ps-2 text-[length:var(--t-sub)] font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border border-ink text-[length:var(--t-sub)] leading-none transition-[transform,background-color,color] duration-300 group-hover:bg-ink group-hover:text-wall group-open:rotate-45 group-open:bg-ink group-open:text-wall">+</span>
              </summary>
              <p className="max-w-[60ch] pb-6 text-[length:var(--t-body)] leading-[1.5] text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
