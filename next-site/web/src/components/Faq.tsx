// שאלות נפוצות: אקורדיון של details, עובד בלי JS. השאלה על העמלה מחכה לתשובה של איציק (ראו content.ts).
import { FAQ } from "@/lib/content";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-t" className="zone bg-paper">
      <div className="wrap grid gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-14">
        <div>
          <p className="kick">
            <i>08</i>
            <s />
            {FAQ.kick}
          </p>
          <h2 id="faq-t" className="shout mt-4 text-[length:var(--t-title)]">{FAQ.title}</h2>
        </div>
        <div className="border-t border-ink">
          {FAQ.items.map((f) => (
            <details key={f.q} data-rise className="faq group border-b border-hair">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[1.1875rem] font-bold md:text-[1.3125rem] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border border-ink text-[1.25rem] leading-none transition-transform duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-wall">+</span>
              </summary>
              <p className="max-w-[60ch] pb-6 text-[1.0625rem] leading-[1.75] text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
