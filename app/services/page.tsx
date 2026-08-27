import type { Metadata } from "next";
import Services from "@/pages/Services";

export const metadata: Metadata = {
  title: "Tax & Accountancy Services",
  description: "Explore accountancy, VAT returns, payroll, pension filing, self assessment, personal tax returns and HMRC enquiry defence services.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return <Services />;
}
