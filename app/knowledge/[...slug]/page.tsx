import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KnowledgeTopicPage } from "@/components/KnowledgeHub";
import { knowledgeTopicBySlug, knowledgeTopics } from "@/lib/knowledge";

export function generateStaticParams() {
  return knowledgeTopics.filter((topic) => topic.visible !== false).map((topic) => ({ slug: topic.path.replace("/knowledge/", "").split("/") }));
}

function getTopic(slug: string[]) {
  const topic = knowledgeTopics.find((item) => item.path === `/knowledge/${slug.join("/")}`) ?? (slug.length === 1 ? knowledgeTopicBySlug[slug[0]] : undefined);
  return topic?.visible === false ? undefined : topic;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return {};
  return {
    title: topic.metaTitle,
    description: topic.metaDescription,
    alternates: { canonical: topic.path },
    robots: { index: true, follow: true },
    openGraph: { title: `${topic.metaTitle} | Phoenix Tax Accountancy`, description: topic.metaDescription, url: topic.path, type: "website", locale: "en_GB" },
    twitter: { card: "summary_large_image", title: `${topic.metaTitle} | Phoenix Tax Accountancy`, description: topic.metaDescription },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();
  return <KnowledgeTopicPage topic={topic} />;
}
