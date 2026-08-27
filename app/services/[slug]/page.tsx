import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AccountancyPage from "@/pages/services/Accountancy";
import VatReturnsPage from "@/pages/services/VatReturns";
import PayrollPage from "@/pages/services/Payroll";
import PensionFilingPage from "@/pages/services/PensionFiling";
import PensionDeclarationPage from "@/pages/services/PensionDeclaration";
import SelfAssessmentPage from "@/pages/services/SelfAssessment";
import PersonalTaxReturnPage from "@/pages/services/PersonalTaxReturn";
import HmrcEnquiryPage from "@/pages/services/HmrcEnquiry";

const services = {
  accountancy: { title: "Accountancy Services", description: "Expert accountancy for sole traders and limited companies in London, West London, Birmingham and Wolverhampton.", Component: AccountancyPage },
  "vat-returns": { title: "VAT Returns & MTD Filing", description: "VAT registration, MTD-compliant VAT Returns and digital record support for businesses in London, West London and the West Midlands.", Component: VatReturnsPage },
  payroll: { title: "Payroll & PAYE Services", description: "Managed payroll, PAYE, payslips and RTI submissions for employers in London, West London, Birmingham and the West Midlands.", Component: PayrollPage },
  "pension-filing": { title: "Pension Filing & Auto-Enrolment", description: "Workplace pension filing, payroll coordination and auto-enrolment support for employers in London, West London and the West Midlands.", Component: PensionFilingPage },
  "pension-declaration": { title: "Pension Re-Declaration", description: "Pension re-enrolment and declaration of compliance support for employers in London and the West Midlands, with deadline-focused guidance.", Component: PensionDeclarationPage },
  "self-assessment": { title: "Self Assessment Tax Return", description: "Self assessment tax returns for sole traders, landlords and self-employed clients in London and the West Midlands.", Component: SelfAssessmentPage },
  "personal-tax-return": { title: "Personal Tax Return", description: "Accurate personal tax returns for employees, directors and investors in London, West London, Birmingham and the West Midlands.", Component: PersonalTaxReturnPage },
  "hmrc-tax-enquiry-defence": { title: "HMRC Enquiry Defence", description: "Professional support for HMRC enquiries, compliance checks and investigations. Protect deadlines, organise records and respond clearly.", Component: HmrcEnquiryPage },
} as const;

type Slug = keyof typeof services;

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services[slug as Slug];
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services[slug as Slug];
  if (!service) notFound();
  const Component = service.Component;
  return <Component />;
}
