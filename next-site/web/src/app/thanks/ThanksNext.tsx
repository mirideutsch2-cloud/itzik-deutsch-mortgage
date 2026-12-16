"use client";
// app/thanks/ThanksNext.tsx - reads ?src and ?ref, and says what happens now, when, and what is the one next step.
// Copy lives here per source. Write it with the client: the reply time is a promise, only write one they keep.
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { waLink } from "@/lib/lead";

// ---- edit per project (or import from lib/content.ts) ----
const OWNER = "איציק";
const REPLY = "תוך 24 שעות (לא כולל שבתות וחגים)";
const WHATSAPP = "053-638-0004";
const NEXT = { href: "/#calc", label: "בינתיים: המחשבון של ההחזר החודשי" }; // one secondary step, never back to the form
// ----------------------------------------------------------

type Src = "form" | "quiz" | "wa";
const SOURCES: Src[] = ["form", "quiz", "wa"];

const TITLE: Record<Src, string> = {
  form: `הפרטים אצלי.`,
  quiz: `תודה. התשובות שלכם אצל ${OWNER}.`,
  wa: "כמעט סיימנו: נשאר לשלוח בוואטסאפ.",
};

const LEAD: Record<Src, string> = {
  form: `אחזור אליכם ${REPLY}.`,
  quiz: `${OWNER} תעבור על התשובות ותחזור אליכם ${REPLY}, כבר עם מספרים ראשונים.`,
  wa: "הפרטים שמורים אצלנו. אם הוואטסאפ לא נפתח או שלא לחצתם שליחה, אפשר מכאן.",
};

export default function ThanksNext() {
  const q = useSearchParams();
  const raw = q.get("src") as Src | null;
  const src: Src = raw && SOURCES.includes(raw) ? raw : "form"; // whitelist: the param never reaches the page as text
  const ref = /^[a-f0-9]{8}$/.test(q.get("ref") ?? "") ? q.get("ref")! : "";
  return <ThanksBody src={src} refId={ref} />;
}

export function ThanksBody({ src, refId = "" }: { src: Src; refId?: string }) {
  const waMsg = `היי ${OWNER}, השארתי פרטים באתר${refId ? ` (מספר פנייה ${refId})` : ""}.`;
  return (
    <div className="flex max-w-[44rem] flex-col items-start gap-[var(--s-group,2.5rem)]">
      <div role="status">
        <p className="meta">{refId ? `מספר פנייה ${refId}` : "התקבל"}</p>
        <h1 className="t1 mt-4 max-w-[16ch]">{TITLE[src]}</h1>
        <p className="t3 mt-6 max-w-[38ch] !font-normal opacity-75">{LEAD[src]}</p>
        {src !== "wa" && (
          <p className="mt-3 opacity-75">
            {/* a phone number inside Hebrew text must be isolated, or the dash flips it */}
            השיחה תגיע מהמספר <bdi dir="ltr" className="num">{WHATSAPP}</bdi>
          </p>
        )}
      </div>

      {src === "wa" ? (
        <a href={waLink(WHATSAPP, waMsg)} target="_blank" rel="noopener noreferrer" className="btn" data-cta="thanks-wa">
          פתיחת וואטסאפ עם ההודעה
        </a>
      ) : (
        <section className="grid w-full justify-items-start gap-4 border-t border-[var(--line)] pt-6">
          <p className="t4">לא צריך להכין כלום לשיחה.</p>
          <a href={waLink(WHATSAPP, waMsg)} target="_blank" rel="noopener noreferrer" className="btn" data-cta="thanks-wa">
            לא רוצים לחכות? כתבו לי בוואטסאפ
          </a>
        </section>
      )}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href={NEXT.href} className="link font-medium">
          {NEXT.label}
        </Link>
        <Link href="/" className="link opacity-75">
          חזרה לאתר
        </Link>
      </div>
    </div>
  );
}
