import type { Metadata } from "next";
import { KnowledgeHub } from "@/components/KnowledgeHub";

export const metadata: Metadata = {
  title: "UK Tax & HMRC Knowledge Hub",
  description: "Useful UK tax FAQs and practical guides for Companies House, HMRC, PAYE, CIS, Corporation Tax and workplace pensions.",
  alternates: { canonical: "/knowledge" },
  openGraph: { title: "UK Tax & HMRC Knowledge Hub | Phoenix Tax Accountancy", description: "UK tax FAQs and practical guides for Companies House, HMRC, PAYE, CIS, Corporation Tax and workplace pensions." },
};

export default function Page() {
  return <KnowledgeHub />;
}
