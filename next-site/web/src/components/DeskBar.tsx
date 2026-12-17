"use client";
// מחשב בלבד: פס עליון דק שמופיע אחרי ההירו, עם טלפון וכפתור קטן. נעלם כשהטופס על המסך.
import { useEffect, useState } from "react";

export default function DeskBar({ phone, label, heroId = "top", formId = "final-form" }: { phone: string; label: string; heroId?: string; formId?: string }) {
  const [past, setPast] = useState(false);
  const [atForm, setAtForm] = useState(false);
  useEffect(() => {
    const hero = document.getElementById(heroId);
    const form = document.getElementById(formId);
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.target === hero) setPast(!e.isIntersecting && e.boundingClientRect.top < 0);
        if (e.target === form) setAtForm(e.isIntersecting);
      }
    });
    if (hero) io.observe(hero);
    if (form) io.observe(form);
    return () => io.disconnect();
  }, [heroId, formId]);
  const show = past && !atForm;
  return (
    <div
      inert={!show}
      data-cta-location="desk-bar"
      className={`fixed inset-x-0 top-0 z-40 hidden border-b border-hair bg-[color-mix(in_oklab,var(--wall)_90%,transparent)] backdrop-blur-md transition-transform duration-300 ease-out motion-reduce:transition-none md:block ${show ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="wrap flex h-14 items-center justify-between gap-6">
        <span className="font-bold text-ink">איציק דייטש · יועץ משכנתאות</span>
        <div className="flex items-center gap-5">
          <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="num font-bold text-ink">{phone}</a>
          <a href="#final-form" data-cta="desk-bar" className="btn !min-h-10 !py-2 text-[length:var(--t-tiny)]">{label}</a>
        </div>
      </div>
    </div>
  );
}
