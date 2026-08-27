import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocationPage from "@/pages/LocationPage";
import { UK_LOCATIONS } from "@/lib/locations";

export function generateStaticParams() {
  return UK_LOCATIONS.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const location = UK_LOCATIONS.find((item) => item.slug === slug);
  if (!location) return {};
  return {
    title: `Accountant in ${location.city}`,
    description: `Accountants in ${location.city}, ${location.region} for tax returns, self assessment, VAT, payroll, pension filing and HMRC support. Free consultation.`,
    alternates: { canonical: `/accountant-in-${location.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = UK_LOCATIONS.find((item) => item.slug === slug);
  if (!location) notFound();
  return <LocationPage city={location.city} slug={location.slug} region={location.region} nearbyAreas={location.nearbyAreas} customIntro={location.customIntro} />;
}
