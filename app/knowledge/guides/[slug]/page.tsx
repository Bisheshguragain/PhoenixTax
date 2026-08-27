import type { Metadata } from "next";
import { notFound } from "next/navigation";
import KnowledgeGuidePage from "@/components/KnowledgeGuide";
import { knowledgeGuideBySlug, knowledgeGuides } from "@/lib/guides";

export function generateStaticParams() {
  return knowledgeGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = knowledgeGuideBySlug[slug];
  if (!guide) return {};
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: `/knowledge/guides/${guide.slug}` },
    robots: { index: true, follow: true },
    openGraph: { title: `${guide.metaTitle} | Phoenix Tax`, description: guide.metaDescription, url: `/knowledge/guides/${guide.slug}`, type: "article", locale: "en_GB" },
    twitter: { card: "summary_large_image", title: `${guide.metaTitle} | Phoenix Tax`, description: guide.metaDescription },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = knowledgeGuideBySlug[slug];
  if (!guide) notFound();
  return <KnowledgeGuidePage guide={guide} />;
}
