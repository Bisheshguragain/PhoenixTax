// Phoenix Knowledge visual system: practical content uses fireline cues and calmer sans-led guidance cards beneath editorial hero moments.
import Link from "next/link";
import { Flame } from "lucide-react";
import Layout from "@/components/Layout";
import type { KnowledgeGuide } from "@/lib/guides";
import { servicesForGuide } from "@/lib/knowledgeServices";

const siteUrl = "https://www.phoenixtaxaccountancy.co.uk";
const articleDate = "2026-08-26";
const logoUrl = "https://d2xsxph8kpxj0f.cloudfront.net/106322544/eLqpbjXgNmpJfFuyCS5D6E/phoenix_logo_official_745130d9.png";

function guideTopicPath(guide: KnowledgeGuide) {
  if (["paye", "cis", "corporation-tax", "pensions"].includes(guide.topicSlug)) return `/knowledge/hmrc/${guide.topicSlug}`;
  return `/knowledge/${guide.topicSlug}`;
}

export default function KnowledgeGuidePage({ guide }: { guide: KnowledgeGuide }) {
  const services = servicesForGuide(guide);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: guide.title,
    description: guide.metaDescription,
    url: `${siteUrl}/knowledge/guides/${guide.slug}`,
    "@id": `${siteUrl}/knowledge/guides/${guide.slug}#article`,
    mainEntityOfPage: `${siteUrl}/knowledge/guides/${guide.slug}`,
    author: { "@type": "Organization", name: "Phoenix Tax Accountancy", url: siteUrl },
    publisher: { "@type": "Organization", name: "Phoenix Tax Accountancy", url: siteUrl, logo: { "@type": "ImageObject", url: logoUrl } },
    articleSection: `${guide.categoryLabel ?? "Companies House"} Guidance`,
    about: { "@type": "Thing", name: guide.categoryLabel ?? "Companies House" },
    keywords: [guide.categoryLabel ?? "Companies House", guide.title, "UK tax and compliance guide"].join(", "),
    datePublished: articleDate,
    dateModified: articleDate,
    isAccessibleForFree: true,
    inLanguage: "en-GB",
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Knowledge Hub", item: `${siteUrl}/knowledge` },
      { "@type": "ListItem", position: 3, name: `${guide.categoryLabel ?? "Companies House"} FAQs`, item: `${siteUrl}${guideTopicPath(guide)}` },
      { "@type": "ListItem", position: 4, name: guide.title, item: `${siteUrl}/knowledge/guides/${guide.slug}` },
    ],
  };

  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section style={{ background: "linear-gradient(115deg, #1e3a5f, #162a46)", color: "white", padding: "clamp(3rem, 7vw, 5.5rem) 0" }}>
        <div className="container">
          <p style={{ color: "#c9a84c", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.16em", margin: "0 0 0.8rem" }}>{(guide.categoryLabel ?? "Companies House").toUpperCase()} PRACTICAL GUIDE</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(2.25rem, 5vw, 4rem)", lineHeight: 1.08, maxWidth: "1100px", margin: "0 0 1rem" }}>{guide.title}</h1>
          <p style={{ color: "rgba(255,255,255,0.82)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "940px", margin: 0 }}>{guide.excerpt}</p>
          <p style={{ color: "#c9a84c", fontSize: "0.82rem", fontWeight: 700, margin: "1rem 0 0" }}>{guide.readingMinutes} minute read · Educational guide · Check official guidance before acting</p>
        </div>
      </section>

      <main className="knowledge-content">
        <section style={{ background: "#f8f9fc", padding: "1rem 0" }}>
          <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", color: "#687083", fontSize: "0.82rem" }}>
            <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link><span>›</span>
            <Link href="/knowledge" style={{ color: "inherit", textDecoration: "none" }}>Knowledge Hub</Link><span>›</span>
            <Link href={guideTopicPath(guide)} style={{ color: "inherit", textDecoration: "none" }}>{guide.categoryLabel ?? "Companies House"} FAQs</Link><span>›</span>
            <span style={{ color: "#1a1a2e", fontWeight: 700 }}>{guide.title}</span>
          </div>
        </section>

        <article className="container guide-wide-content" style={{ paddingTop: "clamp(2.5rem, 6vw, 4.75rem)", paddingBottom: "clamp(3.5rem, 7vw, 5.5rem)" }}>
          <div className="guide-reading-note">
            <span className="guide-reading-mark" aria-hidden="true"><Flame size={20} strokeWidth={1.8} /></span><p><strong>Phoenix practical method:</strong> each section separates the key action, the evidence to retain and the point at which it is sensible to obtain support. This is general information, not tailored legal, tax or accounting advice.</p>
          </div>

          <div className="guide-section-grid">
            {guide.sections.map((section, sectionIndex) => (
              <section key={section.heading} className={`guide-section-card ${sectionIndex === 3 ? "guide-section-card--ink" : ""}`}>
                <p style={{ color: sectionIndex === 3 ? "#c9a84c" : "#d63031", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.12em", margin: "0 0 0.55rem" }}>SECTION {String(sectionIndex + 1).padStart(2, "0")}</p>
                <h2 style={{ fontFamily: "'Inter', sans-serif", color: sectionIndex === 3 ? "#fff" : "#1a1a2e", fontWeight: 800, letterSpacing: "-0.03em", fontSize: "clamp(1.28rem, 2vw, 1.7rem)", lineHeight: 1.2, margin: "0 0 1rem" }}>{section.heading}</h2>
                <ul className="guide-bullet-list">
                  {section.paragraphs.map((paragraph) => (
                    <li key={paragraph}><span className="guide-bullet-icon" aria-hidden="true">✓</span><span>{paragraph}</span></li>
                  ))}
                </ul>
                {section.checklist && <div style={{ marginTop: "1.1rem", paddingTop: "1rem", borderTop: "1px solid #e4e9f0" }}><p style={{ color: "#1e3a5f", fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.1em", margin: "0 0 0.6rem" }}>KEY CHECKS</p><ul className="guide-bullet-list compact">{section.checklist.map((item) => <li key={item}><span className="guide-bullet-icon" aria-hidden="true">•</span><span>{item}</span></li>)}</ul></div>}
              </section>
            ))}
          </div>

          <section style={{ borderTop: "2px solid #e0e5ed", paddingTop: "2.25rem", marginTop: "3rem" }}>
            <p style={{ color: "#d63031", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.12em", margin: "0 0 0.65rem" }}>OFFICIAL FURTHER READING</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a2e", fontWeight: 800, fontSize: "1.8rem", margin: "0 0 1rem" }}>References and current guidance</h2>
            <ol style={{ paddingLeft: "1.4rem", color: "#4f5868", lineHeight: 1.75 }}>{guide.sources.map((source) => <li key={source.url} style={{ marginBottom: "0.6rem" }}><a href={source.url} target="_blank" rel="noopener noreferrer" style={{ color: "#1e3a5f", fontWeight: 700 }}>{source.label} ↗</a></li>)}</ol>
          </section>

          <section className="guide-service-panel">
            <div><p>RELEVANT PHOENIX TAX SERVICE{services.length > 1 ? "S" : ""}</p><h2>Need help applying this to your own records?</h2><span>Phoenix Tax can help you organise records, understand your filing position and prepare for {guide.categoryLabel ?? "Companies House"} and HMRC obligations.</span></div>
            <div className="guide-service-actions">{services.map((service) => <Link key={service.href} href={service.href}><strong>{service.label}</strong><small>{service.description}</small><em>Explore service →</em></Link>)}<Link href="/contact" className="guide-service-contact">Review your filing position →</Link></div>
          </section>
          <nav style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "2rem" }}>{guide.relatedPaths.map((item) => <Link key={item.href} href={item.href} style={{ color: "#1e3a5f", fontSize: "0.88rem", fontWeight: 800, textDecoration: "none", border: "1px solid #dce2ec", borderRadius: "6px", padding: "0.7rem 0.85rem" }}>{item.label} →</Link>)}</nav>
        </article>
      </main>
    </Layout>
  );
}
