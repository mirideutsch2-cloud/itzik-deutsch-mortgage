"use client";
// סוף טוב: הדירה באור בוקר, והמפתח המאויר עם התגית האדומה תלוי מלמעלה ומתנדנד לפי הסמן (פיזיקה של מטוטלת).
// זה הרגע שלא קיים בשום ספרייה. הטופס מונח על השולחן.
import { useEffect, useRef } from "react";
import { Mark, Strong } from "./Mark";
import Image from "next/image";
import LeadForm from "./LeadForm";
import { FINAL, FORM_TITLE } from "@/lib/content";

function HangingKey() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (!matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    let angle = 0,
      vel = 0,
      lastX: number | null = null,
      raf = 0,
      running = true;
    const tick = () => {
      vel += -angle * 0.004; // כוח החזרה (חלש = נדנוד איטי)
      vel *= 0.992; // חיכוך
      angle += vel;
      el.style.rotate = `${angle}deg`;
      if (running) raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (lastX !== null) {
        const r = el.getBoundingClientRect();
        const near = Math.abs(e.clientX - (r.left + r.width / 2)) < 320;
        if (near) vel += Math.max(-0.8, Math.min(0.8, (e.clientX - lastX) * 0.03));
      }
      lastX = e.clientX;
    };
    // הנפילה: המפתח מחכה מעל המסגרת, וכשהסקשן נכנס הוא נופל, נמתח על החוט, קופץ קצת ונעצר,
    // ומהמכה מתחיל להתנדנד חזק (translate לנפילה, rotate לנדנוד, כך שהשניים לא דורסים זה את זה)
    el.style.translate = "0 -115%";
    let dropped = false;
    const drop = () => {
      dropped = true;
      el.animate(
        [
          { translate: "0 -115%", easing: "cubic-bezier(.55,0,1,.45)" },
          { translate: "0 7%", offset: 0.55, easing: "cubic-bezier(.3,0,.4,1)" },
          { translate: "0 -4%", offset: 0.75, easing: "ease-in-out" },
          { translate: "0 1.5%", offset: 0.9 },
          { translate: "0 0" },
        ],
        { duration: 1300, fill: "forwards" }
      );
      setTimeout(() => (vel += 2.6), 700); // הנחיתה בקצה החוט מעיפה אותו לנדנוד
    };
    const io = new IntersectionObserver(([en]) => {
      running = en.isIntersecting;
      if (!dropped && en.isIntersecting) drop();
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(tick);
    }, { rootMargin: "0px 0px -35% 0px" }); // נופל כשראש הסקשן עבר שליש מהמסך, כדי שרואים את הנפילה
    // מסתכלים על הסקשן ולא על המפתח: המפתח מחכה מעל המסגרת, ולכן הוא עצמו לא "נראה" עד שהוא נופל
    io.observe(el.closest("section") ?? el);
    window.addEventListener("pointermove", move);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <div ref={ref} aria-hidden className="absolute right-[8%] top-0 z-[4] w-[78px] origin-[29%_0] md:left-[22%] md:right-auto md:w-[clamp(110px,9vw,140px)]">
      {/* המפתח בשפת האיורים: קו שחור, מילוי לבן, והתגית האדומה כפרט הצבע היחיד */}
      <Image src="/img/doodles/key-hang.webp" alt="" width={562} height={1953} sizes="140px" className="h-auto w-full [filter:drop-shadow(0_12px_8px_rgba(37,28,89,.18))]" />
    </div>
  );
}

export default function Final() {
  return (
    <section id="final" aria-labelledby="final-t" className="relative overflow-hidden">
      <div className="relative min-h-[100svh]">
        <Image src="/img/f6.webp" alt="" fill sizes="100vw" data-para="0.8" className="scale-[1.14] object-cover object-[70%_50%] max-md:object-[62%_50%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(253,253,252,0)_20%,rgba(253,253,252,.92)_62%)] max-md:bg-[linear-gradient(180deg,rgba(253,253,252,.2),rgba(253,253,252,.95)_45%)]" aria-hidden />
        <HangingKey />
        <div className="wrap relative z-[3] grid min-h-[100svh] items-center py-16 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] max-md:pt-[34svh]">
          <div>
            <h2 id="final-t" className="shout text-[length:var(--t-title)]">
              <span className="block">{FINAL.title[0]}</span>
              <span className="block"><Mark text={FINAL.title[1]} word={FINAL.titleMark} /></span>
            </h2>
            <p data-rise className="mt-6 max-w-[46ch] text-[length:var(--t-body)] leading-[1.5]"><Strong text={FINAL.p1} phrase={FINAL.p1Bold} className="" /></p>
            <p data-rise className="mt-3 max-w-[46ch] font-bold leading-[1.5]">{FINAL.p2}</p>
            <div className="mt-6 rounded-[var(--r-card)] border border-hair bg-paper p-6 shadow-[0_30px_60px_-36px_rgba(37,28,89,.45)] md:p-6">
              <LeadForm form="final" id="final-form" title={FORM_TITLE} />
            </div>
            <p data-rise className="mt-4 font-bold">{FINAL.refi}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
