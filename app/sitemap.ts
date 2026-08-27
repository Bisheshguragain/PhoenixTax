import type { MetadataRoute } from "next";
import { UK_LOCATIONS } from "@/lib/locations";
import { knowledgeTopics } from "@/lib/knowledge";
import { knowledgeGuides } from "@/lib/guides";

export const dynamic = "force-static";

const siteUrl = "https://www.phoenixtaxaccountancy.co.uk";
const serviceSlugs = ["accountancy", "vat-returns", "payroll", "pension-filing", "pension-declaration", "self-assessment", "personal-tax-return", "hmrc-tax-enquiry-defence"];
const contabilSlugs = ["hounslow", "wolverhampton", "dudley", "birmingham", "walsall", "londra", "west-london", "coventry", "leicester", "bristol"];
const sitemapUrl = (path = "") => `${siteUrl}${path}/`;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: sitemapUrl(), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: sitemapUrl("/services"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: sitemapUrl("/contact"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: sitemapUrl("/privacy-policy"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: sitemapUrl("/terms"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: sitemapUrl("/knowledge"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: sitemapUrl("/mtd-itsa"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...serviceSlugs.map((slug) => ({ url: sitemapUrl(`/services/${slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...UK_LOCATIONS.map((location) => ({ url: sitemapUrl(`/accountant-in-${location.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...contabilSlugs.map((slug) => ({ url: sitemapUrl(`/contabil-in-${slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 })),
    ...knowledgeTopics.filter((topic) => topic.visible !== false).map((topic) => ({ url: sitemapUrl(topic.path), lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...knowledgeGuides.map((guide) => ({ url: sitemapUrl(`/knowledge/guides/${guide.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.75 })),
  ];
}
