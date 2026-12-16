"use client";
// הירו לפי המבנה שמירי הביאה: כותרת ענקית בשתי שורות מדורגות, לידה תווית והמשך המשפט, טור מספרים בצד,
// ומתחת פס צילום רחב ומעוגל. הטופס יושב על הצילום, כי בדף לידים הטופס חייב להיות במסך הראשון.
import Image from "next/image";
import LeadForm from "./LeadForm";
import { HEADLINES, PHONE, type Variant } from "@/lib/content";

export function Logo({ className = "" }: { className?: string }) {
  return <Image src="/img/logo.svg" alt="" width={50} height={30} className={className} priority />;
}

const STATS = [
  { n: "24", l: "שעות עד שאחזור אליכם" },
  { n: "4", l: "שנים בליווי משכנתאות" },
  { n: "25", l: "שנות ניסיון של החברה השותפה" },
];

export default function Hero({ variant = "a" }: { variant?: Variant }) {
  const h = HEADLINES[variant];
  const words = h.big.split(" ");
  const first = words.slice(0, -1).join(" ");
  const last = words[words.length - 1];

  return (
    <section
      id="top"
      className="hero relative grid h-svh grid-rows-[56px_auto_minmax(0,1fr)] gap-y-3 overflow-hidden px-4 pb-4 md:min-h-[580px] md:grid-rows-[76px_auto_minmax(0,1fr)] md:gap-y-[clamp(1rem,2.5svh,2rem)] md:px-[clamp(1.25rem,3vw,3rem)] md:pb-[clamp(1rem,3svh,2rem)]"
    >
      <header className="flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 font-bold text-ink no-underline">
          <Logo className="h-[30px] w-auto" />
          <span className="hidden sm:inline">איציק דייטש · יועץ משכנתאות</span>
          <span className="sr-only sm:hidden">איציק דייטש, יועץ משכנתאות</span>
        </a>
        <a href={`tel:${PHONE.replace(/-/g, "")}`} className="flex items-center gap-2 rounded-full border border-hair px-4 py-2 font-bold text-ink no-underline" aria-label={`התקשרו לאיציק: ${PHONE}`}>
          <i className="size-2 rounded-full bg-[var(--ok)]" aria-hidden />
          <bdi dir="ltr">{PHONE}</bdi>
        </a>
      </header>

      {/* הכותרת: שורה ראשונה בקצה, השנייה מוזזת פנימה, וביניהן התווית והמשך המשפט */}
      <div className="grid md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-10">
        <h1 className="grid gap-y-[0.08em]" data-layout-ok="Atletico line box is taller than its glyphs; lines do not touch visually">
          <span className="shout block text-[clamp(4rem,1rem+8svh,4.75rem)] leading-[1.1] md:text-[clamp(4.5rem,1rem+13svh,14rem)]">{first}</span>
          <span className="flex flex-wrap items-end gap-x-[clamp(1rem,3vw,3rem)] gap-y-2">
            <span className="hidden max-w-[30ch] pb-[0.7em] md:block">
              <span className="inline-block rounded-full border border-ink px-3 py-1 text-[0.8125rem] font-bold">בדיקת החזר לפני החתימה</span>
              <span className="shout mt-3 block text-[clamp(1.4rem,0.6rem+2svh,2.1rem)] leading-tight">{h.rest}</span>
            </span>
            <span className="shout block text-[clamp(4rem,1rem+8svh,4.75rem)] leading-[1.1] text-tag md:me-auto md:text-[clamp(4.5rem,1rem+13svh,14rem)] md:ps-[6%]">{last}</span>
          </span>
          <span className="shout mt-1 block text-[1.5rem] leading-tight md:hidden">{h.rest}</span>
        </h1>

        <dl className="hidden gap-[clamp(0.75rem,2svh,1.5rem)] pt-2 text-start lg:grid">
          {STATS.map((s) => (
            <div key={s.l}>
              <dt className="sr-only">{s.l}</dt>
              <dd data-count className="shout text-[clamp(2rem,1rem+3svh,3.25rem)] leading-none text-ink">{s.n}</dd>
              <dd className="mt-1 max-w-[16ch] text-[0.75rem] font-bold text-ink-soft">{s.l}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* פס הצילום: המפתח עובר מיד ליד. במחשב הטופס יושב עליו, בנייד מתחתיו */}
      <div data-band-wrap className="relative grid min-h-0 content-start gap-3 md:block">
        <div data-band className="relative h-[25svh] overflow-hidden rounded-[18px] md:absolute md:inset-0 md:h-auto md:rounded-[28px] [@media(max-height:700px)]:max-md:h-[15svh]">
          <Image src="/img/room.webp" alt="" fill sizes="100vw" priority data-plate className="scale-[1.05] object-cover object-[30%_50%] grayscale contrast-[1.05] brightness-[1.03]" />
          <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(37,28,89,.28),transparent_45%)] max-md:hidden" />
          <Image src="/img/doodles/moving-box.webp" alt="" width={881} height={873} data-pop data-depth="1" className="pointer-events-none absolute bottom-[4%] left-[22%] h-[72%] w-auto [filter:drop-shadow(0_10px_6px_rgba(0,0,0,.22))] origin-bottom [animation:sway_4.6s_ease-in-out_infinite_alternate] md:hidden" aria-hidden />
        </div>
        {/* אנשי הקו: מאוירים בשחור-לבן עם פריט אחד בצבע המותג, עומדים ליד איציק. כל אחד זז בקצב משלו */}
        <Image src="/img/doodles/moving-box.webp" alt="" width={881} height={873} data-pop data-depth="1.3" className="pointer-events-none absolute bottom-[5%] left-[3%] z-[1] h-[68%] w-auto [filter:drop-shadow(0_10px_6px_rgba(0,0,0,.22))] origin-bottom [animation:sway_4.6s_ease-in-out_infinite_alternate] max-md:hidden" aria-hidden />
        <Image src="/img/doodles/phone.webp" alt="" width={484} height={1151} data-pop data-depth="0.9" className="pointer-events-none absolute bottom-[14%] left-[30%] z-[1] hidden h-[60%] w-auto [filter:drop-shadow(0_10px_6px_rgba(0,0,0,.22))] origin-bottom [animation:bob_3.8s_ease-in-out_infinite] md:block" aria-hidden />
        <Image src="/img/doodles/reading.webp" alt="" width={437} height={1132} data-pop data-depth="0.6" className="pointer-events-none absolute bottom-[22%] left-[44%] z-[1] hidden h-[52%] w-auto [filter:drop-shadow(0_10px_6px_rgba(0,0,0,.22))] origin-bottom [animation:sway_5.4s_ease-in-out_-1.3s_infinite_alternate] md:block" aria-hidden />
        <div data-card className="relative z-[2] rounded-[var(--r-card)] border border-hair bg-paper p-4 shadow-[0_40px_80px_-40px_rgba(37,28,89,.45)] md:absolute md:right-[clamp(1rem,2.5vw,2.5rem)] md:top-1/2 md:w-[440px] md:-translate-y-1/2 md:p-5">
          <LeadForm form="hero" id="hero-form" />
        </div>
      </div>
    </section>
  );
}
