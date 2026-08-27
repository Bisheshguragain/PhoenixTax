import type { Metadata } from "next";
import PhoenixMtdItsaCampaign from "@/components/PhoenixMtdItsaCampaign";

/**
 * MTD ITSA campaign route — search-led acquisition page for qualifying
 * self-employed people and landlords, built on the Phoenix Tax design system.
 */
const siteUrl = "https://www.phoenixtaxaccountancy.co.uk";

export const metadata: Metadata = {
  title: "MTD ITSA Accountants for Sole Traders & Landlords",
  description: "MTD ITSA, Self Assessment and CIS support for UK sole traders, landlords, drivers and tradespeople. Fixed-price tax help from £150.",
  alternates: { canonical: "/mtd-itsa" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: `${siteUrl}/mtd-itsa`,
    title: "MTD ITSA Accountants | Phoenix Tax Accountancy",
    description: "MTD ITSA, Self Assessment and CIS tax support for UK sole traders, landlords, tradespeople and drivers.",
    images: [{ url: "/mtd-itsa/opengraph-image", width: 1200, height: 630, alt: "Phoenix Tax Accountancy MTD ITSA support" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MTD ITSA Accountants | Phoenix Tax Accountancy",
    description: "Practical MTD ITSA, Self Assessment and CIS support for UK sole traders and landlords.",
    images: ["/mtd-itsa/opengraph-image"],
  },
};

const faqItems = [
  {
    question: "What is Making Tax Digital for Income Tax Self Assessment (MTD ITSA)?",
    answer: "MTD ITSA is HMRC’s programme for eligible sole traders and landlords to keep digital records and send updates using compatible software. The requirements and start date depend on qualifying income and individual circumstances.",
  },
  {
    question: "Who needs to use MTD ITSA?",
    answer: "HMRC states that sole traders and landlords registered for Self Assessment may need MTD for Income Tax where qualifying income exceeds the relevant threshold. The first phase applies from 6 April 2026 for qualifying income over £50,000 in 2024 to 2025, with further thresholds scheduled for later years.",
  },
  {
    question: "Can a CIS subcontractor get help with MTD ITSA and a tax refund?",
    answer: "Yes. CIS subcontractors can need support with income records, deductible business expenses, CIS deductions and their Self Assessment position. Phoenix Tax can review the information required for accurate reporting and any potential repayment position.",
  },
  {
    question: "How much does a Self Assessment tax return cost?",
    answer: "Phoenix Tax campaign pricing starts at £150 for a straightforward Self Assessment return. The final quote depends on the number of income sources, records and the work required, and is agreed before work begins.",
  },
] as const;

const accountingServiceSchema = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": `${siteUrl}/#accounting-service`,
  name: "Phoenix Tax Accountancy Ltd",
  url: siteUrl,
  telephone: "+447518075357",
  email: "info@phoenixtaxaccountancy.co.uk",
  areaServed: ["Hounslow", "West London", "Birmingham", "Dudley", "Wolverhampton", "United Kingdom"],
  serviceType: ["Making Tax Digital for Income Tax support", "Self Assessment tax returns", "CIS tax support"],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function MtdItsaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(accountingServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PhoenixMtdItsaCampaign />
    </>
  );
}
