// הצהרה טיפוגרפית אחרי ההירו, כמו בדף שמירי הביאה: שורות מדורגות, החצי השני בגוון מושתק.
import { LEDE } from "@/lib/content";

const LINES = [
  { t: "לפני שחותמים על החוזה,", pad: "md:ps-0", dim: false },
  { t: "כדאי לדעת בוודאות", pad: "md:ps-[22%]", dim: false },
  { t: "איזה החזר חודשי תוכלו", pad: "md:ps-[6%]", dim: true },
  { t: "לעמוד בו לאורך זמן.", pad: "md:ps-[34%]", dim: true },
];

export default function Statement() {
  return (
    <section aria-label={LEDE} className="wrap py-[clamp(4rem,12vw,9rem)]">
      <p aria-hidden className="shout grid gap-1 text-[clamp(2.2rem,1rem+4.6vw,5.5rem)] leading-[1.02]">
        {LINES.map((l) => (
          <span key={l.t} className={`block ${l.pad} ${l.dim ? "text-ink/35" : "text-ink"}`}>
            {l.t}
          </span>
        ))}
      </p>
    </section>
  );
}
