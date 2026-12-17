"use client";
// הטופס נפתח במקום: כל קישור לטופס הסוף (#final-form) פותח חלון מעל הדף, במקום לגלול את הגולש למטה.
// בלי JavaScript הקישור עדיין עובד כרגיל ומגיע לטופס בתחתית.
import { useEffect, useRef } from "react";
import LeadForm from "./LeadForm";
import { FORM_TITLE } from "@/lib/content";

export default function LeadModal() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href="#final-form"]');
      if (!a || !ref.current) return;
      e.preventDefault();
      ref.current.showModal();
      document.documentElement.classList.add("dlg-lock");
    };
    const dlg = ref.current;
    const onClose = () => document.documentElement.classList.remove("dlg-lock");
    document.addEventListener("click", onClick);
    dlg?.addEventListener("close", onClose);
    return () => {
      document.removeEventListener("click", onClick);
      dlg?.removeEventListener("close", onClose);
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={FORM_TITLE}
      onClick={(e) => e.target === ref.current && ref.current?.close()} // לחיצה על הרקע סוגרת
      className="lead-dialog m-auto w-[min(520px,calc(100%-32px))] max-h-[calc(100svh-32px)] overflow-auto rounded-[var(--r-card)] border border-hair bg-paper p-0 text-ink shadow-[0_40px_80px_-30px_rgba(37,28,89,.55)] backdrop:bg-ink/45 backdrop:backdrop-blur-[2px]"
    >
      <div className="relative p-6 pt-16 md:p-8 md:pt-16">
        <button type="button" onClick={() => ref.current?.close()} aria-label="סגירה" className="absolute end-4 top-4 grid size-10 place-items-center rounded-full border border-hair text-[length:var(--t-sub)] leading-none text-ink">
          ×
        </button>
        <LeadForm form="modal" id="modal-form" title={FORM_TITLE} />
      </div>
    </dialog>
  );
}
