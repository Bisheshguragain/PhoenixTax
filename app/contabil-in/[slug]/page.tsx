import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContabilHounslow from "@/pages/contabil/ContabilHounslow";
import ContabilWolverhampton from "@/pages/contabil/ContabilWolverhampton";
import ContabilDudley from "@/pages/contabil/ContabilDudley";
import ContabilBirmingham from "@/pages/contabil/ContabilBirmingham";
import ContabilWalsall from "@/pages/contabil/ContabilWalsall";
import ContabilLondra from "@/pages/contabil/ContabilLondra";
import ContabilWestLondon from "@/pages/contabil/ContabilWestLondon";
import ContabilCoventry from "@/pages/contabil/ContabilCoventry";
import ContabilLeicester from "@/pages/contabil/ContabilLeicester";
import ContabilBristol from "@/pages/contabil/ContabilBristol";

const pages = {
  hounslow: { city: "Hounslow", region: "West London", Component: ContabilHounslow },
  wolverhampton: { city: "Wolverhampton", region: "West Midlands", Component: ContabilWolverhampton },
  dudley: { city: "Dudley", region: "West Midlands", Component: ContabilDudley },
  birmingham: { city: "Birmingham", region: "West Midlands", Component: ContabilBirmingham },
  walsall: { city: "Walsall", region: "West Midlands", Component: ContabilWalsall },
  londra: { city: "Londra", region: "Greater London", Component: ContabilLondra },
  "west-london": { city: "Londra de Vest", region: "Greater London", Component: ContabilWestLondon },
  coventry: { city: "Coventry", region: "West Midlands", Component: ContabilCoventry },
  leicester: { city: "Leicester", region: "East Midlands", Component: ContabilLeicester },
  bristol: { city: "Bristol", region: "South West England", Component: ContabilBristol },
} as const;

type Slug = keyof typeof pages;

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug as Slug];
  if (!page) return {};
  return {
    title: `Contabil în ${page.city}`,
    description: `Contabil român în ${page.city}, ${page.region}. Self Assessment, TVA, payroll, pensii și ajutor HMRC. Consultație gratuită în limba română.`,
    alternates: { canonical: `/contabil-in-${slug}`, languages: { ro: `/contabil-in-${slug}` } },
    openGraph: { locale: "ro_RO" },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug as Slug];
  if (!page) notFound();
  const Component = page.Component;
  return <Component />;
}
