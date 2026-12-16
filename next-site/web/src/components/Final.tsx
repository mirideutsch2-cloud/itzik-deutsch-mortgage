"use client";
// סוף טוב: הדירה באור בוקר, והמפתח עם התגית האדומה תלוי מלמעלה ומתנדנד לפי הסמן (פיזיקה של מטוטלת).
// זה הרגע שלא קיים בשום ספרייה. הטופס מונח על השולחן.
import { useEffect, useRef } from "react";
import Image from "next/image";
import LeadForm from "./LeadForm";
import { FINAL } from "@/lib/content";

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
      vel += -angle * 0.012; // כוח החזרה
      vel *= 0.985; // חיכוך
      angle += vel;
      el.style.rotate = `${angle}deg`;
      if (running) raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (lastX !== null) {
        const r = el.getBoundingClientRect();
        const near = Math.abs(e.clientX - (r.left + r.width / 2)) < 320;
        if (near) vel += Math.max(-1.4, Math.min(1.4, (e.clientX - lastX) * 0.05));
      }
      lastX = e.clientX;
    };
    vel = 1.6; // נדנוד קטן כשנכנסים
    const io = new IntersectionObserver(([en]) => {
      running = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    window.addEventListener("pointermove", move);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <div ref={ref} aria-hidden className="absolute right-[10%] top-0 z-[4] w-[56px] origin-top md:left-[46%] md:right-auto md:w-[84px]">
      <svg viewBox="0 0 70 280" className="h-auto w-full overflow-visible">
        <line x1="35" y1="0" x2="35" y2="160" stroke="#9A7B2E" strokeWidth="1.5" />
        <circle cx="35" cy="172" r="12" fill="none" stroke="#B8954A" strokeWidth="4" />
        <rect x="16" y="180" width="22" height="48" rx="6" fill="#E52120" transform="rotate(-10 27 204)" />
        <circle cx="45" cy="196" r="11" fill="#C9A24E" />
        <circle cx="45" cy="196" r="4" fill="#F7F4EE" />
        <rect x="42" y="205" width="6" height="56" rx="2" fill="#C9A24E" />
        <path d="M48 236h6v5h-6zM48 247h8v5h-8z" fill="#C9A24E" />
      </svg>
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
              {FINAL.title[0]}
              <br />
              <span className="text-tag">{FINAL.title[1]}</span>
            </h2>
            <p data-rise className="mt-5 max-w-[46ch] text-[1.125rem] leading-[1.75]">{FINAL.p1}</p>
            <p data-rise className="mt-3 max-w-[46ch] font-bold leading-[1.7]">{FINAL.p2}</p>
            <div className="mt-6 rounded-[var(--r-card)] border border-hair bg-paper p-5 shadow-[0_30px_60px_-36px_rgba(37,28,89,.45)] md:p-6">
              <LeadForm form="final" id="final-form" title="בואו נבדוק ביחד" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
