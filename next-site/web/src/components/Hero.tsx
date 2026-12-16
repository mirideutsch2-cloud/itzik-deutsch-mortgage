"use client";
// הירו: פוסטר "בלגן מול סדר" (פריים 12 שאושר). משמאל ההצעות מתפזרות, באמצע הכותרת עם מפתח כרום מאחוריה
// ולוח זכוכית לפניה, ומימין הסדר: איציק והטופס. מסך אחד בדיוק, הטופס כבר כאן, בלי pin.
import { useEffect, useRef } from "react";
import Image from "next/image";
import LeadForm from "./LeadForm";
import { HEADLINES, LEDE, PHONE, type Variant } from "@/lib/content";

const MESS = [
  { k: "ריבית פריים", v: "+0.4%", q: true, r: -9, d: 14, top: 14, left: 5 },
  { k: "הצעה מבנק א׳", v: "₪6,240", q: true, r: 7, d: -10, top: 30, left: 25 },
  { k: "קל״צ · 25 שנה", r: -4, d: 18, top: 50, left: 3 },
  { k: "הצעה מבנק ב׳", v: "₪5,980", q: true, r: 12, d: -16, top: 64, left: 20 },
  { k: "משתנה כל 5", q: true, r: -14, d: 8, top: 80, left: 5 },
  { k: "ביטוח חיים + נכס", r: 5, d: -12, top: 44, left: 36 },
  { k: "דמי פתיחת תיק", q: true, r: -6, d: 10, top: 84, left: 33 },
];

export function ChromeKey() {
  return (
    <svg viewBox="0 0 900 300" className="h-auto w-full" aria-hidden>
      <defs>
        <linearGradient id="cr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FDFDFE" />
          <stop offset=".22" stopColor="#B9BCCB" />
          <stop offset=".45" stopColor="#5D6079" />
          <stop offset=".5" stopColor="#E8E9F0" />
          <stop offset=".7" stopColor="#9DA0B3" />
          <stop offset="1" stopColor="#F4F4F8" />
        </linearGradient>
        <linearGradient id="sh" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="url(#cr)" stroke="#6E7188" strokeWidth="2">
        <path fillRule="evenodd" d="M150 30a120 120 0 1 1 0 240a120 120 0 1 1 0-240zm0 75a45 45 0 1 0 0 90a45 45 0 1 0 0-90z" />
        <path d="M262 122h600a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14H262z" />
        <path d="M700 178h44v56h-44zM780 178h34v80h-34z" />
      </g>
      <rect x="290" y="126" width="560" height="8" rx="4" fill="url(#sh)" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return <Image src="/img/logo.svg" alt="" width={50} height={30} className={className} priority />;
}

export default function Hero({ variant = "a" }: { variant?: Variant }) {
  const ref = useRef<HTMLElement>(null);
  const h = HEADLINES[variant];

  useEffect(() => {
    const el = ref.current!;
    if (!matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
        el.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
      });
    };
    el.addEventListener("pointermove", move);
    return () => {
      el.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} id="top" className="hero relative isolate grid h-svh grid-rows-[56px_minmax(0,1fr)_auto] md:grid-rows-[68px_minmax(0,1fr)_auto] overflow-hidden px-4 pb-4 md:min-h-[560px] md:px-8 md:pb-7" style={{ ["--mx" as string]: 0, ["--my" as string]: 0 }}>
      <header className="relative z-[6] flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 font-bold text-ink no-underline">
          <Logo className="h-[30px] w-auto" />
          <span className="hidden sm:inline">איציק דייטש · יועץ משכנתאות</span>
          <span className="sr-only sm:hidden">איציק דייטש, יועץ משכנתאות</span>
        </a>
        <a href={`tel:${PHONE.replace(/-/g, "")}`} className="flex items-center gap-2 font-bold text-ink no-underline" aria-label={`התקשרו לאיציק: ${PHONE}`}>
          <i className="size-2 rounded-full bg-[var(--ok)] [animation:ping_2s_infinite]" aria-hidden />
          <bdi dir="ltr">{PHONE}</bdi>
        </a>
      </header>

      {/* הבלגן */}
      <div className="mess pointer-events-none absolute inset-y-0 left-0 right-1/2 z-0 max-md:inset-x-0 max-md:top-[34%] max-md:bottom-[44%]" aria-hidden>
        {MESS.map((m, i) => (
          <span
            key={m.k}
            className={`absolute whitespace-nowrap rounded-[10px] border border-hair bg-paper px-3.5 py-2.5 text-[0.875rem] leading-tight shadow-[0_10px_24px_-14px_rgba(37,28,89,.35)] max-md:px-2.5 max-md:py-1.5 max-md:text-[0.75rem] ${i > 3 ? "max-md:hidden" : ""}`}
            style={{
              top: `${m.top}%`,
              left: `${m.left}%`,
              rotate: `${m.r}deg`,
              translate: `calc(var(--mx) * ${m.d}px) calc(var(--my) * ${m.d}px)`,
              animation: `float 6s ease-in-out ${-i * 0.7}s infinite alternate`,
            }}
          >
            {m.k}
            {m.v && <b className="shout block text-[1.6rem] max-md:text-[1.25rem]">{m.v}</b>}
            {m.q && <b className="ms-1 font-bold text-tag">?</b>}
          </span>
        ))}
      </div>

      {/* הכרום: מפתח ענק מאחורי הכותרת */}
      <div className="chrome pointer-events-none absolute left-1/2 top-[22%] z-[1] w-[min(82vw,1180px)] -translate-x-1/2 -rotate-[8deg] max-md:top-[9%] max-md:w-[130vw] max-md:-rotate-[10deg]" aria-hidden>
        <div style={{ transform: "translateX(calc(var(--mx) * -20px))" }}>
          <ChromeKey />
        </div>
      </div>

      {/* הכותרת */}
      <div className="relative z-[2] self-center text-center max-md:self-start max-md:pt-[2svh] md:-mt-[4svh]">
        <p className="kick max-md:!hidden">
          <s />
          בדיקת החזר לפני החתימה
          <s />
        </p>
        <h1 className="mt-2.5">
          <span className="shout -mt-[0.12em] block overflow-hidden pb-[0.06em] pt-[0.16em] text-[clamp(4.6rem,1rem+10svh,6.4rem)] md:text-[clamp(5.5rem,1rem+19svh,15rem)] leading-[0.8]">
            <span className="block [animation:rise_.9s_var(--e-breath)_both]">
              {h.big.split(" ").slice(0, -1).join(" ")} <em className="not-italic text-tag">{h.big.split(" ").slice(-1)}</em>
            </span>
          </span>
          <span className="shout mt-3 block text-[1.7rem] md:text-[clamp(1.6rem,1rem+2.2svh,2.6rem)]">{h.rest}</span>
        </h1>
      </div>

      {/* הזכוכית: לפני הכותרת, בגבול בין הבלגן לסדר. אין טקסט מתחתיה שצריך לקרוא */}
      <div
        className="glass pointer-events-none absolute z-[3] rounded-[28px] border border-white/80 max-md:right-[10%] max-md:top-[31%] max-md:h-[28%] max-md:w-[34vw] max-md:rounded-[20px] md:max-lg:hidden lg:left-[calc(50%-24vw)] lg:top-[10%] lg:h-[calc(50%-4svh)] lg:w-[clamp(130px,14vw,210px)]"
        style={{
          backdropFilter: "blur(5px) saturate(1.3)",
          WebkitBackdropFilter: "blur(5px) saturate(1.3)",
          background: "linear-gradient(115deg,rgba(255,255,255,.55),rgba(255,255,255,.08) 40%,rgba(255,255,255,.22))",
          boxShadow: "inset 1px 1px 0 rgba(255,255,255,.9),inset -1px -1px 0 rgba(37,28,89,.08),0 30px 60px -30px rgba(37,28,89,.4)",
          transform: "translateX(calc(var(--mx) * 24px))",
          animation: "slide-in 1.2s .3s var(--e-breath) both",
        }}
        aria-hidden
      />

      {/* הסדר */}
      <div className="relative z-[4] grid w-full gap-2 justify-self-start md:w-[440px] md:gap-3">
        <div className="flex items-center gap-3.5 rounded-[var(--r-card)] border border-hair bg-paper px-3.5 py-3 max-md:px-2.5 max-md:py-2 md:[@media(max-height:680px)]:hidden">
          <Image src="/img/itzik-head.webp" alt="איציק דייטש" width={104} height={104} className="size-[52px] shrink-0 rounded-full object-cover max-md:size-10" priority />
          <p className="text-[0.875rem] leading-snug text-ink-soft">
            <b className="text-[1rem] text-ink">איציק דייטש</b> · יועץ משכנתאות. {LEDE}
          </p>
        </div>
        <div className="rounded-[var(--r-card)] border border-hair bg-paper p-4 max-md:p-3">
          <LeadForm form="hero" id="hero-form" />
        </div>
      </div>
    </section>
  );
}
