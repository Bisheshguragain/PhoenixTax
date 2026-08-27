import type { Metadata } from "next";
import Home from "@/pages/Home";

export const metadata: Metadata = {
  title: "Tax Return Accountants in London | Phoenix Tax",
  description: "Accountants for tax returns, self assessment, VAT, payroll and pension filing in London, West London and the West Midlands. Free consultation.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <Home />;
}
