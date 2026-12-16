// הצהרה טיפוגרפית אחרי ההירו, כמו בדף שמירי הביאה: שורות מדורגות, החצי השני בגוון מושתק.
import Image from "next/image";
import { LEDE } from "@/lib/content";

const LINES = [
  { t: "לפני שחותמים על החוזה,", pad: "md:ps-0", dim: false },
  { t: "כדאי לדעת בוודאות", pad: "md:ps-[22%]", dim: false },
  { t: "איזה החזר חודשי תוכלו", pad: "md:ps-[6%]", dim: true },
  { t: "לעמוד בו לאורך זמן.", pad: "md:ps-[34%]", dim: true },
];

export default function Statement() {
  return (
    <section aria-label={LEDE} className="wrap overflow-x-clip py-[clamp(4rem,12vw,9rem)]">
      <p aria-hidden className="shout grid gap-1 text-[clamp(2.2rem,1rem+4.6vw,5.5rem)] leading-[1.02]">
        {LINES.map((l) => (
          <span key={l.t} data-line className={`block ${l.pad} ${l.dim ? "text-ink/35" : "text-ink"}`}>
            {l.t}
          </span>
        ))}
      </p>

      {/* המטבח: אותו עולם של ההירו. הדמויות עומדות על הרצפה, הראשים בגובה העדשה */}
      <div data-scene className="relative mt-[clamp(2.5rem,6vw,5rem)] aspect-[4/3] overflow-hidden rounded-[28px] md:aspect-[21/9]" aria-hidden>
        <Image src="/img/kitchen.webp" alt="" fill sizes="(min-width: 1360px) 1280px, 100vw" data-plate className="object-cover object-[35%_50%] grayscale contrast-[1.05] brightness-[1.03]" />
        <Image src="/img/doodles/signing.webp" alt="" width={417} height={1141} data-depth="1.2" className="absolute bottom-[3%] left-[30%] h-[47%] w-auto origin-bottom [animation:sway_5s_ease-in-out_infinite_alternate] [filter:drop-shadow(0_10px_6px_rgba(0,0,0,.22))] max-md:left-[18%] max-md:h-[52%]" />
        <Image src="/img/doodles/calculator.webp" alt="" width={432} height={1139} data-depth="0.7" className="absolute bottom-[10%] left-[56%] h-[40%] w-auto origin-bottom [animation:bob_3.8s_ease-in-out_infinite] [filter:drop-shadow(0_10px_6px_rgba(0,0,0,.22))] max-md:left-[58%] max-md:h-[44%]" />
      </div>
    </section>
  );
}
