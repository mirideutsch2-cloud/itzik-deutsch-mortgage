import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import blocks from "@/content/accessibility.json";

export const metadata: Metadata = { title: "הצהרת נגישות", alternates: { canonical: "/accessibility" } };

export default function Page() {
  return <LegalPage blocks={blocks as [string, string][]} />;
}
