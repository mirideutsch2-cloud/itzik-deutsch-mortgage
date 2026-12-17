// הפוטר: חתימה גדולה של איציק עם הסלוגן, ולידה דרכי הקשר כמו כרטיס ביקור. למטה: מידע משפטי וקרדיט.
import Image from "next/image";
import Link from "next/link";
import { DESIGNER, PHONE, SLOGAN, WA_TEXT, WHATSAPP } from "@/lib/content";
import { waLink } from "@/lib/lead";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-night pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-[clamp(3.5rem,8vw,6.5rem)] text-wall md:pb-8">
      <div className="wrap grid gap-12 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-16">
        <div>
          <Image src="/img/logo-dark.svg" alt="" width={50} height={30} className="h-10 w-auto" />
          <p className="shout mt-6 text-[clamp(2.6rem,1.4rem+4.4vw,5.5rem)]">
            איציק דייטש
            <span className="mt-2 block text-[0.5em] text-wall/45">{SLOGAN}</span>
          </p>
          <p className="mt-4 text-[1.0625rem] text-wall/75">יועץ משכנתאות</p>
        </div>

        <dl className="grid gap-px overflow-hidden rounded-[var(--r-card)] bg-wall/15 sm:grid-cols-2">
          <div className="bg-night p-5 sm:col-span-2">
            <dt className="text-[0.875rem] text-wall/60">וואטסאפ וטלפון</dt>
            <dd className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href={`tel:${PHONE.replace(/-/g, "")}`} className="shout text-[1.75rem] text-wall no-underline" data-cta="footer">
                <bdi dir="ltr">{PHONE}</bdi>
              </a>
              <a href={waLink(WHATSAPP, WA_TEXT)} target="_blank" rel="noopener" className="rounded-full border border-wall/40 px-4 py-1.5 font-bold text-wall no-underline hover:bg-wall hover:text-night">
                וואטסאפ
              </a>
            </dd>
          </div>
          <div className="bg-night p-5 sm:col-span-2">
            <dt className="text-[0.875rem] text-wall/60">המשרד</dt>
            <dd className="mt-1 font-bold">בית שמש</dd>
          </div>
        </dl>
      </div>

      <div className="wrap mt-[clamp(3rem,6vw,5rem)] flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-wall/15 pt-6 text-[0.875rem] text-wall/70">
        <nav aria-label="מידע משפטי" className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/accessibility" className="link">הצהרת נגישות</Link>
          <Link href="/privacy" className="link">מדיניות פרטיות</Link>
          <Link href="/terms" className="link">תנאי שימוש</Link>
        </nav>
        <p>
          {DESIGNER.credit}{" "}
          {/* אין כתובת עדיין: הלינק מוכן, ויקבל href ברגע שתתווסף כתובת ב-DESIGNER.url */}
          <a href={DESIGNER.url || undefined} className="font-bold text-wall" target={DESIGNER.url ? "_blank" : undefined} rel={DESIGNER.url ? "noopener" : undefined}>
            {DESIGNER.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
