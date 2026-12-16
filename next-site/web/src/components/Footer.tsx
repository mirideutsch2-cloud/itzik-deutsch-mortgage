import Image from "next/image";
import Link from "next/link";
import { PHONE, SLOGAN } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-night pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-12 text-wall md:pb-10">
      <div className="wrap flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Image src="/img/logo-dark.svg" alt="" width={50} height={30} className="h-[30px] w-auto" />
          <div>
            <p className="font-bold">איציק דייטש · יועץ משכנתאות</p>
            <p className="text-[0.9375rem] text-wall/75">{SLOGAN}</p>
          </div>
        </div>
        <p className="text-wall/85">
          וואטסאפ וטלפון:{" "}
          <a href={`tel:${PHONE.replace(/-/g, "")}`} className="font-bold text-wall">
            <bdi dir="ltr">{PHONE}</bdi>
          </a>{" "}
          · המשרד בבית שמש
        </p>
      </div>
      <div className="wrap mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-wall/15 pt-6 text-[0.875rem] text-wall/75">
        <nav aria-label="מידע משפטי" className="flex gap-5">
          <Link href="/accessibility" className="link">הצהרת נגישות</Link>
          <Link href="/privacy" className="link">מדיניות פרטיות</Link>
          <Link href="/terms" className="link">תנאי שימוש</Link>
        </nav>
        <p>עיצוב: מירי דייטש</p>
      </div>
    </footer>
  );
}
