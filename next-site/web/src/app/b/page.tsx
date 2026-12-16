import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { HEADLINES } from "@/lib/content";

// גרסה B למודעות: רק הכותרת שונה. canonical לדף הראשי, כדי שגוגל לא יראה שני דפים כפולים.
export const metadata: Metadata = { title: { absolute: `${HEADLINES.b.kicker} · איציק דייטש` }, alternates: { canonical: "/" } };

export default function Page() {
  return <Landing variant="b" />;
}
