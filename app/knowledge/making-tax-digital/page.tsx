import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";

export const metadata: Metadata = {
  title: "Making Tax Digital Information",
  description: "Making Tax Digital FAQs are now included in our combined Self Assessment and Making Tax Digital guide.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/knowledge/self-assessment#making-tax-digital" },
};

export default function MakingTaxDigitalLegacyPage() {
  return <Layout><main className="knowledge-content" style={{ minHeight: "52vh", padding: "clamp(4rem, 10vw, 7rem) 0", background: "#f8f9fc" }}><section className="container" style={{ maxWidth: "760px" }}><p style={{ color: "#d63031", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.12em" }}>KNOWLEDGE HUB UPDATE</p><h1 style={{ color: "#1a1a2e", fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.2rem)" }}>Making Tax Digital FAQs are now part of our Self Assessment guide.</h1><p style={{ color: "#5d6575", lineHeight: 1.75 }}>The combined page keeps Self Assessment and MTD information together, with separate FAQ sections for each topic.</p><Link href="/knowledge/self-assessment#making-tax-digital" className="btn-phoenix-red" style={{ textDecoration: "none", marginTop: "1rem" }}>Read the combined guide →</Link></section></main></Layout>;
}
