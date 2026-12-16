import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import blocks from "@/content/terms.json";

export const metadata: Metadata = { title: "תנאי שימוש", alternates: { canonical: "/terms" } };

export default function Page() {
  return <LegalPage blocks={blocks as [string, string][]} />;
}
