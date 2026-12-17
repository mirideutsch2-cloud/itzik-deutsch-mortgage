// הצהרה טיפוגרפית אחרי ההירו, כמו בדף שמירי הביאה: שורות מדורגות, החצי השני בגוון מושתק, והבלוק ממורכז.
import Image from "next/image";
import { LEDE } from "@/lib/content";

const LINES = ["לפני שחותמים על החוזה,", "כדאי לדעת בוודאות", "איזה החזר חודשי תוכלו", "לעמוד בו לאורך זמן."];

/** ארבע שורות מדורגות, החצי השני בגוון מושתק, והבלוק כולו ממורכז. האנימציה (data-line) ב-DepthFX.
 *  משמש גם את כותרת "כבר 4 שנים" ב-Guide, כדי ששני הבלוקים ייראו ויזוזו אותו דבר. */
// הדירוג ביחידות em ולא באחוזים: הבלוק ברוחב התוכן שלו (כדי שיהיה ממורכז), ואחוזים היו שוברים את השורות
const PADS = ["md:ps-0", "md:ps-[3.2em]", "md:ps-[0.9em]", "md:ps-[5em]"];
export function Staggered({ lines, as: Tag = "p", id, className = "" }: { lines: string[]; as?: "p" | "h2"; id?: string; className?: string }) {
  return (
    <Tag id={id} aria-hidden={Tag === "p" || undefined} data-lines className={`shout mx-auto grid w-fit gap-1 text-[clamp(2.2rem,1rem+4.6vw,5.5rem)] ${className}`}>
      {lines.map((t, i) => (
        <span key={t} data-line className={`block ${PADS[i % PADS.length]} ${i >= lines.length / 2 ? "text-ink/35" : "text-ink"}`}>
          {t}
        </span>
      ))}
    </Tag>
  );
}

export default function Statement() {
  return (
    <section aria-label={LEDE} className="wrap overflow-x-clip py-[clamp(4rem,12vw,9rem)]">
      <Staggered lines={LINES} />

      {/* המטבח: אותו עולם של ההירו. הדמויות עומדות על הרצפה, הראשים בגובה העדשה */}
      <div data-scene className="relative mt-[clamp(2.5rem,6vw,5rem)] aspect-[4/3] overflow-hidden rounded-[28px] md:aspect-[21/9]" aria-hidden>
        <Image src="/img/kitchen.webp" alt="" fill sizes="(min-width: 1360px) 1280px, 100vw" data-plate className="object-cover object-[35%_50%] grayscale contrast-[1.05] brightness-[1.03]" />
        <Image src="/img/doodles/signing.webp" alt="" width={417} height={1141} data-depth="1.2" className="absolute bottom-[3%] left-[30%] h-[54%] w-auto origin-bottom [animation:sway_5s_ease-in-out_infinite_alternate] [filter:drop-shadow(0_10px_6px_rgba(0,0,0,.22))] max-md:left-[18%] max-md:h-[58%]" />
        <Image src="/img/doodles/calculator.webp" alt="" width={432} height={1139} data-depth="0.7" className="absolute bottom-[8%] left-[54%] h-[48%] w-auto -scale-x-100 origin-bottom [animation:bob_3.8s_ease-in-out_infinite] [filter:drop-shadow(0_10px_6px_rgba(0,0,0,.22))] max-md:left-[58%] max-md:h-[50%]" />
      </div>
    </section>
  );
}
