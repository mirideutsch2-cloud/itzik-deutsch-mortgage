import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVars } from "./fonts";
import Boot from "@/components/Boot";
import { HEADLINES, LEDE, PHONE } from "@/lib/content";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${HEADLINES.a.kicker} · איציק דייטש`, template: "%s · איציק דייטש, יועץ משכנתאות" },
  description: LEDE,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "he_IL", siteName: "איציק דייטש · יועץ משכנתאות", title: HEADLINES.a.kicker, description: LEDE, images: [{ url: "/img/f6.webp", width: 1200, height: 671 }] },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = { themeColor: "#F7F4EE", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "איציק דייטש · יועץ משכנתאות",
  telephone: "+972" + PHONE.replace(/-/g, "").slice(1),
  areaServed: "IL",
  description: LEDE,
  url: SITE,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className={fontVars}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <Boot />
        {children}
      </body>
    </html>
  );
}
