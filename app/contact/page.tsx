import type { Metadata } from "next";
import Contact from "@/pages/Contact";

export const metadata: Metadata = {
  title: "Contact Phoenix Tax Accountancy",
  description: "Contact Phoenix Tax Accountancy for a free consultation on tax returns, VAT, payroll, pensions and HMRC enquiries. Romanian-speaking advisors available.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <Contact />;
}
