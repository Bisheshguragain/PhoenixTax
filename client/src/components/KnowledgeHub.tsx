// Phoenix Knowledge visual system: navy authority, oxblood action, antique-gold rules and restrained compliance line icons.
import Link from "next/link";
import { Building2, ClipboardCheck, Landmark, MonitorCog, ReceiptText, ScrollText, ShieldCheck, WalletCards, type LucideIcon } from "lucide-react";
import Layout from "@/components/Layout";
import type { KnowledgeTopic } from "@/lib/knowledge";
import { knowledgeTopics } from "@/lib/knowledge";
import { guidesForTopic } from "@/lib/guides";
import { servicesForTopic } from "@/lib/knowledgeServices";

const siteUrl = "https://www.phoenixtaxaccountancy.co.uk";

const topicIcon: Record<string, LucideIcon> = {
  "companies-house": Building2,
  hmrc: ShieldCheck,
  paye: WalletCards,
  cis: ClipboardCheck,
  "corporation-tax": Landmark,
  pensions: ScrollText,
  vat: ReceiptText,
  "self-assessment": ScrollText,
  mtd: MonitorCog,
};

function TopicMark({ topicSlug }: { topicSlug: string }) {
  const Icon = topicIcon[topicSlug] ?? ShieldCheck;
  return <span className="knowledge-topic-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></span>;
}

function Header({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section style={{ background: "linear-gradient(115deg, #1e3a5f, #162a46)", color: "white", padding: "clamp(3rem, 7vw, 5.5rem) 0" }}>
      <div className="container" style={{ maxWidth: "1040px" }}>
        <p style={{ color: "#c9a84c", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.16em", margin: "0 0 0.75rem" }}>{eyebrow}</p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.15rem, 5vw, 4rem)", lineHeight: 1.08, maxWidth: "800px", margin: "0 0 1rem" }}>{title}</h1>
        <p style={{ color: "rgba(255,255,255,0.83)", fontSize: "clamp(1rem, 2vw, 1.15rem)", lineHeight: 1.75, maxWidth: "760px", margin: 0 }}>{intro}</p>
      </div>
    </section>
  );
}

export function KnowledgeHub() {
  return (
    <Layout>
      <Header eyebrow="PHOENIX TAX KNOWLEDGE" title="Tax, Companies House & HMRC Knowledge Hub" intro="Straightforward answers to frequently searched UK tax, payroll, CIS, company compliance and workplace pension questions. Explore a topic, read practical guides and find the next step for your situation." />
      <main className="knowledge-content">
        <section className="knowledge-topic-index" style={{ padding: "clamp(3rem, 6vw, 5rem) 0", background: "#f8f9fc" }}>
          <div className="container">
            <div style={{ maxWidth: "720px", marginBottom: "2rem" }}>
              <p style={{ color: "#d63031", fontWeight: 800, letterSpacing: "0.12em", fontSize: "0.75rem", margin: "0 0 0.5rem" }}>EXPLORE BY TOPIC</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, color: "#1a1a2e", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", margin: 0 }}>Long-tail answers for everyday UK compliance questions</h2>
            </div>
            <div className="knowledge-topic-grid">
              {knowledgeTopics.filter((topic) => topic.visible !== false).map((topic) => {
                const primaryService = servicesForTopic(topic.slug)[0];
                return <article key={topic.slug} className="knowledge-topic-card" style={{ display: "flex", flexDirection: "column", background: "white", border: "1px solid #e6e8ef", borderTop: "4px solid #d63031", borderRadius: "10px", padding: "1.5rem", color: "inherit", boxShadow: "0 6px 20px rgba(16,24,40,0.05)", transition: "transform 0.2s, box-shadow 0.2s" }}>
                  <div style={{ marginBottom: "0.85rem" }}><TopicMark topicSlug={topic.slug} /></div>
                  <h2 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 800, letterSpacing: "-0.02em", color: "#1a1a2e", fontSize: "1.08rem", margin: "0 0 0.65rem" }}><Link href={topic.path} style={{ color: "inherit", textDecoration: "none" }}>{topic.title.replace("FAQs", "Help")}</Link></h2>
                  <p style={{ color: "#5d6575", fontSize: "0.9rem", lineHeight: 1.65, margin: "0 0 1rem" }}>{topic.intro}</p>
                  <div style={{ display: "grid", gap: "0.65rem", marginTop: "auto" }}><Link href={topic.path} style={{ color: "#d63031", fontWeight: 800, fontSize: "0.85rem", textDecoration: "none" }}>Read {topic.faqs.length} FAQs →</Link><Link href={primaryService.href} className="knowledge-service-link">{primaryService.label} →</Link></div>
                </article>;
              })}
            </div>
          </div>
        </section>
        <section className="knowledge-guide-directory" style={{ padding: "clamp(3rem, 6vw, 4.5rem) 0", background: "#fff" }}>
          <div className="container">
            <div style={{ maxWidth: "850px", marginBottom: "2rem" }}>
              <p style={{ color: "#d63031", fontWeight: 800, letterSpacing: "0.12em", fontSize: "0.75rem", margin: "0 0 0.5rem" }}>IN-DEPTH PRACTICAL GUIDES</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, color: "#1a1a2e", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", margin: "0 0 0.8rem" }}>Source-backed reading for every compliance topic</h2>
              <p style={{ color: "#5d6575", lineHeight: 1.7, margin: 0 }}>Explore linked practical guides for Companies House, HMRC, payroll, CIS, Corporation Tax, pensions, VAT, Self Assessment and Making Tax Digital. Every guide includes official further-reading links.</p>
            </div>
            <div className="guide-library-grid">
              {knowledgeTopics.filter((topic) => topic.visible !== false).map((topic) => {
                const topicGuides = guidesForTopic(topic.slug).filter((guide) => guide.categoryLabel !== "Making Tax Digital");
                return <section key={topic.slug} className="guide-library-topic"><div className="guide-library-topic-head"><TopicMark topicSlug={topic.slug} /><div><p>{topic.title.replace("FAQs", "Guides")}</p><Link href={topic.path}>View topic FAQs →</Link></div></div><div className="guide-library-links">{topicGuides.map((guide) => <Link key={guide.slug} href={`/knowledge/guides/${guide.slug}`}><strong>{guide.title}</strong><span>{guide.excerpt}</span><em>Read guide →</em></Link>)}</div></section>;
              })}
              <section className="guide-library-topic"><div className="guide-library-topic-head"><TopicMark topicSlug="mtd" /><div><p>Making Tax Digital Guides</p><Link href="/knowledge/self-assessment#making-tax-digital-faqs">View MTD FAQs →</Link></div></div><div className="guide-library-links">{guidesForTopic("self-assessment").filter((guide) => guide.categoryLabel === "Making Tax Digital").map((guide) => <Link key={guide.slug} href={`/knowledge/guides/${guide.slug}`}><strong>{guide.title}</strong><span>{guide.excerpt}</span><em>Read guide →</em></Link>)}</div></section>
            </div>
          </div>
        </section>
        <section className="knowledge-how-to" style={{ padding: "clamp(3rem, 6vw, 4.5rem) 0", background: "white" }}>
          <div className="container knowledge-split" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.2fr) minmax(280px, 0.8fr)", gap: "2rem", alignItems: "start" }}>
            <div>
              <p style={{ color: "#d63031", fontWeight: 800, letterSpacing: "0.12em", fontSize: "0.75rem", margin: "0 0 0.5rem" }}>HOW TO USE THIS HUB</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, color: "#1a1a2e", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", margin: "0 0 1rem" }}>Start with a question. Finish with clarity.</h2>
              <p style={{ color: "#5d6575", lineHeight: 1.75, margin: 0 }}>Our articles explain common terms and processes in plain English. The FAQ headings mirror the long-tail questions that company directors, employers, contractors and self-employed clients commonly search before they need professional help.</p>
            </div>
            <aside style={{ background: "#1a1a2e", color: "white", borderRadius: "10px", padding: "1.5rem" }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", margin: "0 0 0.6rem" }}>Need advice on your own position?</h2>
              <p style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.65, fontSize: "0.9rem", margin: "0 0 1rem" }}>Guides are educational. Get tailored support for deadlines, HMRC correspondence or filing work.</p>
              <Link href="/contact" className="btn-phoenix-red" style={{ textDecoration: "none", justifyContent: "center", width: "100%" }}>Get a Free Consultation →</Link>
            </aside>
          </div>
        </section>
      </main>
    </Layout>
  );
}

export function KnowledgeTopicPage({ topic }: { topic: KnowledgeTopic }) {
  const faqGroups = [
    {
      id: `${topic.slug}-faqs`,
      eyebrow: topic.slug === "self-assessment" ? "SELF ASSESSMENT FAQS" : "COMMONLY SEARCHED QUESTIONS",
      title: topic.slug === "self-assessment" ? "Self Assessment Tax Return FAQs" : topic.title,
      intro: "These answers are for general information. For a deadline, tax calculation or personal filing decision, contact Phoenix Tax Accountancy for advice based on your records and circumstances.",
      faqs: topic.faqs,
    },
    ...(topic.faqSections ?? []),
  ];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((group) => group.faqs).map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Knowledge Hub", item: `${siteUrl}/knowledge` },
      { "@type": "ListItem", position: 3, name: topic.title, item: `${siteUrl}${topic.path}` },
    ],
  };
  const relatedTopics = topic.relatedSlugs.map((slug) => knowledgeTopics.find((item) => item.slug === slug && item.visible !== false)).filter(Boolean) as KnowledgeTopic[];
  const topicGuides = guidesForTopic(topic.slug).filter((guide) => guide.categoryLabel !== "Making Tax Digital");
  const mtdGuides = topic.slug === "self-assessment" ? guidesForTopic(topic.slug).filter((guide) => guide.categoryLabel === "Making Tax Digital") : [];
  const services = servicesForTopic(topic.slug);

  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Header eyebrow={topic.eyebrow} title={topic.title} intro={topic.intro} />
      <main className="knowledge-content">
        <section style={{ background: "#f8f9fc", padding: "1rem 0" }}>
          <div className="container" style={{ fontSize: "0.82rem", color: "#687083", display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link><span>›</span><Link href="/knowledge" style={{ color: "inherit", textDecoration: "none" }}>Knowledge Hub</Link><span>›</span><span style={{ color: "#1a1a2e", fontWeight: 700 }}>{topic.title}</span>
          </div>
        </section>
        <section className="knowledge-topic-guides" style={{ padding: "clamp(3rem, 6vw, 4.5rem) 0", background: "white" }}>
          <div className="container">
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
              {topic.keywords.map((keyword) => <span key={keyword} style={{ fontSize: "0.75rem", color: "#1e3a5f", background: "#e9f0f8", borderRadius: "20px", padding: "0.35rem 0.65rem", fontWeight: 700 }}>{keyword}</span>)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
              {topicGuides.map((guide) => (
                <article key={guide.slug} style={{ border: "1px solid #e4e7ee", borderRadius: "10px", padding: "1.35rem", background: "#fff", borderTop: "3px solid #c9a84c" }}>
                  <p style={{ color: "#d63031", fontWeight: 800, fontSize: "0.75rem", letterSpacing: "0.1em", margin: "0 0 0.55rem" }}>PRACTICAL GUIDE</p>
                  <h2 style={{ color: "#1a1a2e", fontFamily: "'Inter', sans-serif", fontWeight: 800, letterSpacing: "-0.02em", fontSize: "1.06rem", lineHeight: 1.35, margin: "0 0 0.65rem" }}>{guide.title}</h2>
                  <p style={{ color: "#5d6575", fontSize: "0.9rem", lineHeight: 1.65, margin: "0 0 1rem" }}>{guide.excerpt}</p>
                  <Link href={`/knowledge/guides/${guide.slug}`} style={{ display: "inline-flex", color: "#d63031", fontSize: "0.85rem", fontWeight: 800, textDecoration: "none" }}>Read the full guide →</Link>
                </article>
              ))}
            </div>
            {mtdGuides.length > 0 && <section id="making-tax-digital-guides" style={{ marginTop: "2.5rem", paddingTop: "2.25rem", borderTop: "2px solid #e0e5ed", scrollMarginTop: "7rem" }}><p style={{ color: "#d63031", fontWeight: 800, fontSize: "0.75rem", letterSpacing: "0.12em", margin: "0 0 0.5rem" }}>MAKING TAX DIGITAL PRACTICAL GUIDES</p><h2 style={{ color: "#1a1a2e", fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(1.55rem, 2.8vw, 2.1rem)", margin: "0 0 1rem" }}>Prepare for digital tax record keeping and reporting</h2><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>{mtdGuides.map((guide) => <article key={guide.slug} style={{ border: "1px solid #e4e7ee", borderRadius: "10px", padding: "1.35rem", background: "#fff", borderTop: "3px solid #1e3a5f" }}><p style={{ color: "#d63031", fontWeight: 800, fontSize: "0.75rem", letterSpacing: "0.1em", margin: "0 0 0.55rem" }}>PRACTICAL GUIDE</p><h3 style={{ color: "#1a1a2e", fontFamily: "'Inter', sans-serif", fontWeight: 800, letterSpacing: "-0.02em", fontSize: "1.06rem", lineHeight: 1.35, margin: "0 0 0.65rem" }}>{guide.title}</h3><p style={{ color: "#5d6575", fontSize: "0.9rem", lineHeight: 1.65, margin: "0 0 1rem" }}>{guide.excerpt}</p><Link href={`/knowledge/guides/${guide.slug}`} style={{ display: "inline-flex", color: "#d63031", fontSize: "0.85rem", fontWeight: 800, textDecoration: "none" }}>Read the full guide →</Link></article>)}</div></section>}
            {topic.slug === "self-assessment" && <aside style={{ marginTop: "2rem", padding: "1.35rem", border: "1px solid #c9a84c", borderLeft: "4px solid #d63031", borderRadius: "0 10px 10px 0", background: "linear-gradient(100deg, #fff8ea, #ffffff)" }}><p style={{ color: "#d63031", fontWeight: 800, fontSize: "0.75rem", letterSpacing: "0.1em", margin: "0 0 0.4rem" }}>MTD ITSA SUPPORT</p><h2 style={{ color: "#1a1a2e", fontFamily: "'Playfair Display', serif", fontSize: "1.35rem", margin: "0 0 0.45rem" }}>Need a practical MTD ITSA plan?</h2><p style={{ color: "#5d6575", fontSize: "0.9rem", lineHeight: 1.65, margin: "0 0 0.8rem" }}>Explore support for compatible digital records, quarterly updates, Self Assessment and CIS reporting.</p><Link href="/mtd-itsa" style={{ color: "#1e3a5f", fontWeight: 800, fontSize: "0.9rem", textDecoration: "none" }}>Visit the MTD ITSA campaign →</Link></aside>}
            <section className="knowledge-service-panel"><div><p>RELEVANT PHOENIX TAX SERVICE{services.length > 1 ? "S" : ""}</p><h2>Apply this guidance to your own position</h2><span>Choose the service that matches the filing, records or HMRC support you need.</span></div><div className="knowledge-service-actions">{services.map((service) => <Link key={service.href} href={service.href}><strong>{service.label}</strong><small>{service.description}</small><em>View service →</em></Link>)}</div></section>
          </div>
        </section>
        <section className="knowledge-faq-section" style={{ padding: "clamp(3rem, 6vw, 4.75rem) 0", background: "#f8f9fc" }}>
          <div className="container" style={{ maxWidth: "960px" }}>
            {faqGroups.map((group, groupIndex) => (
              <section key={group.id} id={group.id} style={{ scrollMarginTop: "7rem", paddingTop: groupIndex ? "clamp(3rem, 6vw, 4.5rem)" : 0, marginTop: groupIndex ? "clamp(3rem, 6vw, 4.5rem)" : 0, borderTop: groupIndex ? "2px solid #d9dfe8" : "none" }}>
                <p style={{ color: "#d63031", fontWeight: 800, letterSpacing: "0.12em", fontSize: "0.75rem", margin: "0 0 0.5rem" }}>{group.eyebrow}</p>
                <h2 style={{ color: "#1a1a2e", fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3vw, 2.6rem)", margin: "0 0 0.75rem" }}>{group.title}</h2>
                <p style={{ color: "#5d6575", lineHeight: 1.7, margin: "0 0 1.75rem" }}>{group.intro}</p>
                <div style={{ display: "grid", gap: "0.75rem" }}>
                  {group.faqs.map((faq, index) => (
                    <details key={faq.question} className="knowledge-faq-record" style={{ background: "white", border: "1px solid #e1e5ec", borderRadius: "8px", padding: "0 1rem" }}>
                      <summary style={{ cursor: "pointer", color: "#1a1a2e", fontWeight: 800, fontSize: "0.96rem", lineHeight: 1.45, padding: "1rem 1.75rem 1rem 0", listStyle: "none" }}>
                        <span style={{ color: "#d63031", marginRight: "0.55rem" }}>{String(index + 1).padStart(2, "0")}</span>{faq.question}
                      </summary>
                      <div style={{ borderTop: "1px solid #edf0f4", padding: "0.9rem 0 1rem", color: "#545d6e", fontSize: "0.92rem", lineHeight: 1.72 }}>{faq.answer}</div>
                    </details>
                  ))}
                </div>
                {group.sourceUrl && group.sourceLabel && <a href={group.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", marginTop: "1.25rem", color: "#1e3a5f", fontWeight: 800, fontSize: "0.85rem", textDecoration: "none" }}>Read {group.sourceLabel} ↗</a>}
              </section>
            ))}
          </div>
        </section>
        <section className="knowledge-official-panel" style={{ padding: "clamp(2.5rem, 5vw, 4rem) 0", background: "#1a1a2e" }}>
          <div className="container knowledge-split" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(260px, 0.7fr)", gap: "2rem", alignItems: "center" }}>
            <div>
              <p style={{ color: "#c9a84c", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.12em", margin: "0 0 0.5rem" }}>OFFICIAL GUIDANCE</p>
              <h2 style={{ color: "white", fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.3rem)", margin: "0 0 0.65rem" }}>Check the current rules before acting</h2>
              <p style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.7, margin: 0 }}>Tax rules and filing processes can change. Read the relevant official guidance and contact us if you need help applying it to your business or personal position.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a href={topic.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn-phoenix-outline" style={{ textDecoration: "none", justifyContent: "center" }}>Read {topic.sourceLabel} ↗</a>
              <Link href="/contact" className="btn-phoenix-red" style={{ textDecoration: "none", justifyContent: "center" }}>Review your filing position →</Link>
            </div>
          </div>
        </section>
        {relatedTopics.length > 0 && <section style={{ padding: "3rem 0", background: "white" }}><div className="container"><p style={{ color: "#d63031", fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.12em", margin: "0 0 0.5rem" }}>RELATED TAX GUIDES</p><div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>{relatedTopics.map((related) => <Link key={related.slug} href={related.path} style={{ border: "1px solid #dfe4ec", borderRadius: "6px", color: "#1e3a5f", padding: "0.75rem 1rem", textDecoration: "none", fontWeight: 700, fontSize: "0.85rem" }}>{related.title} →</Link>)}</div></div></section>}
      </main>
    </Layout>
  );
}
