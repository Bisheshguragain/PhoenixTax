// Phoenix Knowledge cross-linking: every educational topic points to a relevant service without implying that general guidance is tailored advice.
import type { KnowledgeGuide } from "./guides";

export type KnowledgeServiceLink = {
  href: string;
  label: string;
  description: string;
};

const accountancy: KnowledgeServiceLink = { href: "/services/accountancy", label: "Accountancy Services", description: "Support with company records, year-end accounts and compliance planning." };
const hmrcDefence: KnowledgeServiceLink = { href: "/services/hmrc-tax-enquiry-defence", label: "HMRC Enquiry Defence", description: "Structured support for HMRC correspondence, checks and enquiries." };
const payroll: KnowledgeServiceLink = { href: "/services/payroll", label: "Payroll & PAYE Services", description: "Managed payroll, PAYE and RTI reporting for employers." };
const vat: KnowledgeServiceLink = { href: "/services/vat-returns", label: "VAT Returns & MTD Filing", description: "VAT registration, digital records and MTD-compliant VAT returns." };
const pensionFiling: KnowledgeServiceLink = { href: "/services/pension-filing", label: "Pension Filing & Auto-Enrolment", description: "Workplace pension setup, filing and auto-enrolment support." };
const pensionDeclaration: KnowledgeServiceLink = { href: "/services/pension-declaration", label: "Pension Re-Declaration", description: "Re-enrolment and declaration support for employers." };
const selfAssessment: KnowledgeServiceLink = { href: "/services/self-assessment", label: "Self Assessment Tax Return", description: "Self Assessment support for sole traders, landlords and self-employed clients." };
const personalTax: KnowledgeServiceLink = { href: "/services/personal-tax-return", label: "Personal Tax Return", description: "Personal tax return support for directors, employees and investors." };

export const topicServiceLinks: Record<string, KnowledgeServiceLink[]> = {
  "companies-house": [accountancy],
  hmrc: [hmrcDefence],
  paye: [payroll],
  cis: [accountancy, selfAssessment],
  "corporation-tax": [accountancy],
  pensions: [pensionFiling, pensionDeclaration],
  vat: [vat],
  "self-assessment": [selfAssessment, personalTax],
};

export function servicesForTopic(topicSlug: string) {
  return topicServiceLinks[topicSlug] ?? [accountancy];
}

export function servicesForGuide(guide: Pick<KnowledgeGuide, "topicSlug" | "categoryLabel">) {
  if (guide.categoryLabel === "Making Tax Digital") return [vat, selfAssessment];
  return servicesForTopic(guide.topicSlug);
}
