// app/thanks/page.tsx - the page after a lead is saved (references/convert.md §7).
// Its own URL so it can be measured and used as an ad destination: /thanks?src=form | quiz | wa  (&ref=8 hex chars)
// - noindex: nobody should land here from Google.
// - The conversion event fires from lib/lead.ts when the lead is saved, NOT on page view, so a refresh does not count twice.
// - ?src is read in a small client part (ThanksNext) inside <Suspense>. That keeps this page static, which matters for
//   `output: "export"` on Cloudflare (Level 1): reading searchParams on the server would make it dynamic.
//   The fallback is the "form" version, so the page is complete without JavaScript.
// - The URL never carries name / phone / email. Only the source and a short reference id.
import type { Metadata } from "next";
import { Suspense } from "react";
import ThanksNext, { ThanksBody } from "./ThanksNext";

export const metadata: Metadata = {
  title: "תודה, קיבלנו",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main id="main" className="wrap grid min-h-svh items-center py-[clamp(3rem,10vh,8rem)]">
      <Suspense fallback={<ThanksBody src="form" />}>
        <ThanksNext />
      </Suspense>
    </main>
  );
}
