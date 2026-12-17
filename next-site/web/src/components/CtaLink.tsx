"use client";
// כפתור שמוביל לטופס הקרוב. אותו כפתור אדום, אותו משפט.
import { Arrow, fillFrom } from "./LeadForm";
import { CTA } from "@/lib/content";

export function CtaLink({ label = CTA, href = "#final-form", className = "", cta }: { label?: string; href?: string; className?: string; cta: string }) {
  return (
    <a href={href} className={`btn ${className}`} onPointerEnter={fillFrom} data-cta={cta}>
      <span>{label}</span>
      <span className="arr">
        <Arrow />
      </span>
    </a>
  );
}
