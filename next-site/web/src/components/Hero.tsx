"use client";
// הירו לפי המבנה שמירי הביאה: כותרת ענקית בשתי שורות מדורגות, לידה תווית והמשך המשפט, טור מספרים בצד,
// ומתחת פס צילום רחב ומעוגל. הטופס יושב על הצילום, כי בדף לידים הטופס חייב להיות במסך הראשון.
import Image from "next/image";
import { Mark, NoBreak } from "./Mark";
import LeadForm from "./LeadForm";
import { HEADLINE, HEADLINE_MARK, HEADLINES, SLOGAN, type Variant } from "@/lib/content";

export function Logo({ className = "" }: { className?: string }) {
  return <Image src="/img/logo.svg" alt="" width={50} height={30} className={className} priority />;
}

const STATS = [
  { n: "24", l: "שעות עד שאחזור אליכם" },
  { n: "4", l: "שנים בתחום" },
  { n: "25", l: "שנות ניסיון של המשרד השותף" },
];

export default function Hero({ variant = "a" }: { variant?: Variant }) {
  const h = HEADLINES[variant];

  return (
    <>
    <section
      id="top"
      className="hero relative grid h-svh grid-rows-[56px_auto_minmax(0,1fr)] gap-y-3 overflow-hidden px-4 pb-4 md:min-h-[580px] md:grid-rows-[76px_auto_minmax(0,1fr)] md:gap-y-[clamp(1rem,2.5svh,2rem)] md:px-[50px] md:pb-[clamp(1rem,3svh,2rem)]"
    >
      <header className="flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 font-bold text-ink no-underline">
          {/* הלוגו האמיתי (הסמל מ-logo.svg) בגובה שני שורות הטקסט, והטקסט כולו בכחול */}
          <Logo className="h-[34px] w-auto sm:h-[42px]" />
          <span className="grid leading-tight">
            <span className="text-[length:var(--t-body)]">איציק דייטש</span>
            <span className="hidden text-[length:var(--t-tiny)] font-normal text-ink sm:block">{SLOGAN}</span>
          </span>
        </a>
        <a href="#hero-form" className="flex items-center gap-2 rounded-full border border-ink px-4 py-2 font-bold text-ink no-underline">
          <i className="size-2 rounded-full bg-tag" aria-hidden />
          בדיקת החזר
        </a>
      </header>

      {/* הכותרת: שורה ראשונה בקצה, השנייה מוזזת פנימה, וביניהן התווית והמשך המשפט */}
      <div className="grid md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-12">
        <div>
          <p className="inline-block rounded-full border border-ink px-3 py-1 text-[length:var(--t-body)] font-bold lg:hidden">{h.kicker}</p>
          {/* במחשב: השאלה היא הכותרת, ומשפט ההבטחה יורד לכותרת משנה. בנייד נשאר כמו שהיה.
              גודל: 90px (כלל דף נחיתה, ~7vw), אבל לא יותר מ-6.6vw, כדי שבמסך 1280 השאלה תישאר בשתי שורות ליד שלושת הנתונים (שם יוצא ~85px) */}
          <h1 className="shout mt-3 max-w-[22ch] text-[length:var(--t-hero)] [@media(max-height:700px)]:max-md:text-[1.9rem] [@media(max-height:640px)]:md:text-[2.5rem] md:mt-4 md:text-[min(var(--t-hero),calc(0.5rem+10.5svh))] lg:mt-0 lg:text-[min(var(--t-hero),calc(0.5rem+10.5svh),6.6vw)]" data-layout-ok="Atletico line box is taller than its glyphs; lines do not touch visually">
            <span className="block lg:hidden"><NoBreak text={HEADLINE[0]} /></span>
            <span className="block lg:hidden"><Mark text={HEADLINE[1]} word={HEADLINE_MARK} /></span>
            <span className="hidden lg:block"><Mark text={h.kicker} word={h.mark} /></span>
          </h1>
          <p data-sub className="mt-[clamp(0.75rem,2svh,1.5rem)] hidden max-w-[40ch] text-[length:var(--t-sub)] font-bold text-ink lg:block">
            {HEADLINE.join(" ")}.
          </p>
        </div>

        {/* שלושה נתונים בשורה אחת, באותו גובה, עם קו דק ביניהם. גדולים, ויורדים חלקם על פס הצילום וחלקם מעליו */}
        <dl className="hidden pt-2 text-start lg:relative lg:z-[3] lg:flex lg:items-stretch lg:self-end lg:translate-y-[74%] lg:divide-x lg:divide-hair">
          {STATS.map((s) => (
            <div key={s.l} className="px-[clamp(1rem,1.6vw,2rem)] first:ps-0 last:pe-0">
              <dt className="sr-only">{s.l}</dt>
              <dd data-count className="shout text-[clamp(4rem,1rem+9svh,8.5rem)] leading-none text-ink">{s.n}</dd>
              <dd className="mt-2 max-w-[13ch] text-[length:var(--t-body)] text-ink-soft">{s.l}</dd>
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
        <Image src="/img/doodles/phone.webp" alt="" width={484} height={1151} data-pop data-depth="0.9" className="pointer-events-none absolute bottom-[14%] left-[30%] z-[1] hidden h-[60%] w-auto [filter:drop-shadow(0_10px_6px_rgba(0,0,0,.22))] origin-bottom md:block lg:hidden" aria-hidden />
        <Image src="/img/doodles/reading.webp" alt="" width={437} height={1132} data-pop data-depth="0.6" className="pointer-events-none absolute bottom-[22%] left-[44%] z-[1] hidden h-[52%] w-auto [filter:drop-shadow(0_10px_6px_rgba(0,0,0,.22))] origin-bottom md:block lg:hidden" aria-hidden />
        <div data-card className="relative z-[2] rounded-[var(--r-card)] border border-hair bg-paper p-4 shadow-[0_40px_80px_-40px_rgba(37,28,89,.45)] md:absolute md:right-[clamp(1rem,2.5vw,2.5rem)] md:top-1/2 md:w-[440px] md:-translate-y-1/2 md:p-6">
          <LeadForm form="hero" id="hero-form" />
        </div>
      </div>
    </section>

    {/* בטלפון: שלושת הנתונים בשורה קטנה מיד מתחת לטופס של ההירו (במחשב הם בתוך ההירו). מחוץ להירו, כדי שההירו ימשיך להיכנס במסך אחד */}
    <dl className="wrap grid grid-cols-3 divide-x divide-hair pt-6 text-center md:hidden" aria-label="בקצרה">
      {STATS.map((s) => (
        <div key={s.l} className="px-2">
          <dt className="sr-only">{s.l}</dt>
          <dd className="shout text-[length:var(--t-title)] leading-none text-ink">{s.n}</dd>
          <dd className="mt-1 text-[length:var(--t-tiny)] leading-snug text-ink-soft">{s.l}</dd>
        </div>
      ))}
    </dl>
    </>
  );
}
