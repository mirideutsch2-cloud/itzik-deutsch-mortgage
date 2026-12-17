"use client";
// הטופס היחיד של הדף, בשלושה מקומות (הירו, מחשבון, סוף). שלושה שדות: באיזה שלב אתם, שם, טלפון.
// שליחה: lib/lead.ts. כתובת ה-Apps Script נכנסת ב-NEXT_PUBLIC_LEAD_ENDPOINT. בלעדיה הטופס במצב הדגמה:
// לא נשלח כלום, ועוברים לדף התודה, כדי שאפשר יהיה לבדוק את הזרימה.
import { useId, useRef, useState, type FormEvent, type PointerEvent } from "react";
import { useRouter } from "next/navigation";
import { buildLead, phoneError, sheets, submitLead } from "@/lib/lead";
import { CONSENT, CTA, REPLY, STAGES } from "@/lib/content";

const ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT ?? "";

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

/** מילוי כהה שגדל מהמקום שבו הסמן נכנס */
export const fillFrom = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
};

type Props = { form: string; title?: string; id?: string; className?: string };

export default function LeadForm({ form, title, id, className = "" }: Props) {
  const uid = useId();
  const router = useRouter();
  const [stage, setStage] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ stage?: string; name?: string; phone?: string; send?: string }>({});
  const [busy, setBusy] = useState(false);
  const trap = useRef<HTMLInputElement>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!stage) next.stage = "סמנו באיזה שלב אתם, כדי שאדע במה להתחיל.";
    if (!name.trim()) next.name = "איך לפנות אליכם?";
    const pe = phoneError(phone);
    if (pe) next.phone = pe;
    setErrors(next);
    if (Object.keys(next).length) {
      const first = next.stage ? `${uid}-s0` : next.name ? `${uid}-name` : `${uid}-phone`;
      document.getElementById(first)?.focus();
      return;
    }
    setBusy(true);
    const lead = buildLead({ form, fields: { stage, name, phone }, consent: CONSENT, trap: trap.current?.value, demo: !ENDPOINT });
    if (!ENDPOINT) {
      console.warn("[lead] NEXT_PUBLIC_LEAD_ENDPOINT חסר: מצב הדגמה, הליד לא נשלח", lead?.fields);
      router.push("/thanks?src=form");
      return;
    }
    const res = await submitLead(lead, sheets(ENDPOINT));
    if (res.ok) router.push(`/thanks?src=form&ref=${res.id.slice(0, 8)}`);
    else {
      setBusy(false);
      setErrors({ send: res.message });
    }
  };

  return (
    <form id={id} onSubmit={onSubmit} noValidate className={`grid gap-3 ${className}`} aria-label={title ?? "בדיקת החזר לפני החתימה"}>
      {title && <p className="text-[length:var(--t-body)] font-bold leading-tight">{title}</p>}
      <fieldset className="grid gap-2">
        <legend className="mb-2 text-[length:var(--t-tiny)] font-bold">באיזה שלב אתם?</legend>
        <span className="pills" role="radiogroup" aria-invalid={!!errors.stage} aria-describedby={errors.stage ? `${uid}-ei` : undefined}>
          {STAGES.map((st, i) => (
            <label key={st}>
              <input id={`${uid}-s${i}`} type="radio" name={`${uid}-stage`} value={st} checked={stage === st} onChange={() => setStage(st)} />
              <span>{st}</span>
            </label>
          ))}
        </span>
        {errors.stage && <p id={`${uid}-ei`} className="err !mt-0">{errors.stage}</p>}
      </fieldset>
      <div className="grid grid-cols-2 gap-3">
        <div className="field min-w-0">
          <label htmlFor={`${uid}-name`}>שם</label>
          <input id={`${uid}-name`} name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-en` : undefined} />
          {errors.name && <p id={`${uid}-en`} className="err">{errors.name}</p>}
        </div>
        <div className="field min-w-0">
          <label htmlFor={`${uid}-phone`}>טלפון</label>
          <input id={`${uid}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className="text-right" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${uid}-ep` : undefined} />
          {errors.phone && <p id={`${uid}-ep`} className="err">{errors.phone}</p>}
        </div>
      </div>
      <input ref={trap} type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute h-px w-px opacity-0" />
      <button type="submit" className="btn w-full" aria-busy={busy} onPointerEnter={fillFrom} data-cta={form}>
        <span>{busy ? "שולח לאיציק..." : CTA}</span>
        <span className="arr">
          <Arrow />
        </span>
      </button>
      {errors.send && (
        <p className="err" role="alert">
          {errors.send}
        </p>
      )}
      <p className="text-[length:var(--t-tiny)] leading-snug text-ink-soft">
        {REPLY}. {CONSENT}
      </p>
    </form>
  );
}
