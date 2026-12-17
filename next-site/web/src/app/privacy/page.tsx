import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import blocks from "@/content/privacy.json";

export const metadata: Metadata = { title: "פרטיות", alternates: { canonical: "/privacy" } };

export default function Page() {
  return <LegalPage blocks={blocks as [string, string][]} />;
}
