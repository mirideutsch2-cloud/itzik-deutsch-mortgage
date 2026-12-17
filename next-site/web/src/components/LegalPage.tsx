import Link from "next/link";
import Footer from "./Footer";
import { Logo } from "./Hero";

type Block = [string, string];

export default function LegalPage({ blocks }: { blocks: Block[] }) {
  return (
    <>
      <header className="wrap flex h-[68px] items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-ink no-underline">
          <Logo className="h-[30px] w-auto" />
          איציק דייטש · יועץ משכנתאות
        </Link>
        <Link href="/" className="link text-[length:var(--t-tiny)]">חזרה לדף</Link>
      </header>
      <main id="main" className="wrap max-w-[72ch] py-12 md:py-20">
        {blocks.map(([tag, text], i) =>
          tag === "h1" ? (
            <h1 key={i} className="shout text-[length:var(--t-title)]">{text}</h1>
          ) : tag === "h2" || tag === "h3" ? (
            <h2 key={i} className="mt-10 text-[length:var(--t-sub)] font-bold">{text}</h2>
          ) : tag === "li" ? (
            <p key={i} className="mt-2 ps-5 before:me-2 before:content-['·']">{text}</p>
          ) : (
            <p key={i} className="mt-4">{text}</p>
          )
        )}
      </main>
      <Footer />
    </>
  );
}
