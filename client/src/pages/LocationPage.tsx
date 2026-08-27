"use client";

/**
 * LocationPage — pre-built, statically-renderable landing page for each UK city.
 * Each city gets its own URL (e.g. /accountant-in-bristol) with unique:
 *   - <title> tag
 *   - meta description
 *   - H1 heading
 *   - Intro paragraph
 *   - JSON-LD LocalBusiness schema with areaServed
 * This allows Googlebot to index each page independently for local SEO.
 */
import { useEffect } from "react";
import Link from "next/link";
import Layout from "@/components/Layout";

interface LocationPageProps {
  city: string;
  region: string;
  slug: string;
  nearbyAreas?: string[];
  customIntro?: string;
}

const LOGO_URL = "https://cdn-assets-us.s3.us-east-1.amazonaws.com/s/p/phoenix-tax-accountancy/webdev-static-assets/phoenix-logo.png";

export default function LocationPage({ city, region, slug, nearbyAreas = [], customIntro }: LocationPageProps) {
  const allAreas = [city, ...nearbyAreas].filter(Boolean);
  const areaList = allAreas.join(", ");

  const pageTitle = `Accountant in ${city} | Tax & Accountancy Services | Phoenix Tax Accountancy`;
  const metaDesc = `Expert accountants in ${city}, ${region}. Self assessment, VAT returns, payroll, pension filing and HMRC enquiry defence. Serving ${city}${nearbyAreas.length ? `, ${nearbyAreas.slice(0, 3).join(", ")}` : ""} and surrounding areas. Free consultation — call 0751 807 5357.`;

  useEffect(() => {
    document.title = pageTitle;

    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) { el = document.createElement("meta"); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };

    setMeta("description", metaDesc);
    setMeta("keywords", `accountant ${city}, tax return ${city}, self assessment ${city}, VAT returns ${city}, payroll ${city}, HMRC enquiry ${city}, accountant ${region}, Phoenix Tax Accountancy`);
    setMeta("og:title", pageTitle, true);
    setMeta("og:description", metaDesc, true);
    setMeta("og:image", LOGO_URL, true);
    setMeta("og:url", `https://www.phoenixtaxaccountancy.co.uk/accountant-in-${slug}`, true);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement("link"); canonical.setAttribute("rel", "canonical"); document.head.appendChild(canonical); }
    canonical.setAttribute("href", `https://www.phoenixtaxaccountancy.co.uk/accountant-in-${slug}`);

    let schemaEl = document.getElementById("location-schema");
    if (!schemaEl) { schemaEl = document.createElement("script"); schemaEl.id = "location-schema"; schemaEl.setAttribute("type", "application/ld+json"); document.head.appendChild(schemaEl); }
    schemaEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AccountingService",
      "name": "Phoenix Tax Accountancy",
      "description": metaDesc,
      "telephone": "+447518075357",
      "email": "info@phoenixtaxaccountancy.co.uk",
      "url": `https://www.phoenixtaxaccountancy.co.uk/accountant-in-${slug}`,
      "logo": LOGO_URL,
      "areaServed": allAreas.map(a => ({ "@type": "City", "name": a })),
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Denning House, Suite 204, 1A George Street",
        "addressLocality": "Wolverhampton",
        "postalCode": "WV2 4DP",
        "addressCountry": "GB"
      },
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "09:00", "closes": "18:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday"], "opens": "09:00", "closes": "14:00" }
      ],
      "priceRange": "££",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": `Accountancy Services in ${city}`,
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": `Self Assessment Tax Return ${city}` } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": `VAT Returns ${city}` } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": `Payroll Services ${city}` } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": `HMRC Enquiry Defence ${city}` } },
        ]
      }
    });

    return () => {
      document.title = "Phoenix Tax Accountancy | Accountants in Hounslow, Birmingham & Wolverhampton";
    };
  }, [city, region, slug, pageTitle, metaDesc]);

  const intro = customIntro || `Phoenix Tax Accountancy provides expert tax and accountancy services to individuals and businesses in ${city}, ${region}. Whether you need help with your self assessment tax return, VAT returns, payroll, pension filing, or HMRC enquiry defence — our qualified accountants are here to help. We serve clients across ${areaList} and the surrounding areas, offering a personal, professional service at transparent fixed prices. Romanian-speaking advisors available.`;

  const services = [
    { icon: "📊", title: "Accountancy Services", href: "/services/accountancy", desc: `Annual accounts, bookkeeping and cloud accounting for businesses in ${city}.` },
    { icon: "🧾", title: "VAT Returns", href: "/services/vat-returns", desc: `MTD-compliant VAT return filing for ${city} businesses.` },
    { icon: "💼", title: "Payroll Services", href: "/services/payroll", desc: `PAYE payroll, RTI submissions and CIS payroll for ${city} employers.` },
    { icon: "📝", title: "Self Assessment", href: "/services/self-assessment", desc: `Self assessment tax returns for sole traders and self-employed in ${city}.` },
    { icon: "👤", title: "Personal Tax Return", href: "/services/personal-tax-return", desc: `Personal tax returns for employees and directors in ${city}.` },
    { icon: "🛡️", title: "HMRC Enquiry Defence", href: "/services/hmrc-tax-enquiry-defence", desc: `Expert HMRC investigation defence for ${city} taxpayers.` },
    { icon: "🏦", title: "Pension Filing", href: "/services/pension-filing", desc: `Auto-enrolment and pension compliance for ${city} businesses.` },
    { icon: "📋", title: "Pension Declaration", href: "/services/pension-declaration", desc: `Triennial re-enrolment and re-declaration for ${city} employers.` },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section style={{ backgroundColor: "#1e3a5f", backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(214,48,49,0.12) 0%, transparent 60%)", padding: "3.5rem 0 4rem" }}>
        <div className="container">
          <nav className="breadcrumb" style={{ marginBottom: "1.5rem" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>Home</Link>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
            <span style={{ color: "#c9a84c" }}>Accountant in {city}</span>
          </nav>

          <style>{`
            .loc-hero-grid { display: grid; grid-template-columns: 1fr 340px; gap: 3rem; align-items: start; }
            .loc-panel-sticky { position: sticky; top: 100px; }
            @media (max-width: 900px) { .loc-hero-grid { grid-template-columns: 1fr; } .loc-panel-sticky { position: static; } }
          `}</style>
          <div className="loc-hero-grid">
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.625rem", marginBottom: "1.25rem", alignItems: "center" }}>
                <div className="urgency-badge">
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#d63031", display: "inline-block" }} />
                  Serving {city} &amp; Surrounding Areas
                </div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "rgba(37,211,102,0.12)", color: "#25d366", border: "1px solid rgba(37,211,102,0.35)", borderRadius: "20px", padding: "0.3rem 0.875rem", fontSize: "0.78rem", fontWeight: "700" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#25d366", display: "inline-block", animation: "blink-dot 1.2s ease-in-out infinite" }} />
                  Accepting New Clients
                </div>
              </div>
              <style>{`@keyframes blink-dot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.2; transform: scale(0.7); } }`}</style>
              <h1 style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", fontWeight: "800", color: "white", lineHeight: "1.2", marginBottom: "1rem", fontFamily: "'Playfair Display', serif" }}>
                Expert Accountants in {city}
              </h1>
              <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.78)", lineHeight: "1.7", marginBottom: "1.5rem" }}>
                Phoenix Tax Accountancy — qualified accountants serving {city}, {region} and surrounding areas. Self assessment, VAT, payroll, pension filing and HMRC enquiry defence. Romanian-speaking advisors available.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem" }}>
                <Link href="/contact" className="btn-phoenix-red" style={{ textDecoration: "none", padding: "0.875rem 2rem" }}>Get Free Quote →</Link>
                <a href="https://wa.me/447518075357" target="_blank" rel="noopener noreferrer" className="btn-phoenix-green" style={{ textDecoration: "none", padding: "0.875rem 1.5rem" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Consultation Panel */}
            <div className="loc-panel-sticky" style={{ backgroundColor: "#1a1a2e", borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.35)", border: "1px solid rgba(201,168,76,0.25)" }}>
              <div style={{ backgroundColor: "#d63031", padding: "1.4rem 1.5rem", textAlign: "center" }}>
                <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.16em", color: "rgba(255,255,255,0.85)", textTransform: "uppercase", margin: "0 0 0.3rem" }}>FREE CONSULTATION</p>
                <h3 style={{ fontSize: "1.2rem", fontWeight: "800", color: "white", margin: 0, fontFamily: "'Playfair Display', serif" }}>Accountant in {city}</h3>
              </div>
              <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <a href="https://wa.me/447518075357" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.75rem", backgroundColor: "#25d366", borderRadius: "8px", padding: "0.875rem 1rem", textDecoration: "none" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  <div><div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.8)", fontWeight: "600", textTransform: "uppercase" }}>WhatsApp</div><div style={{ color: "white", fontWeight: "800", fontSize: "0.95rem" }}>0751 807 5357</div></div>
                </a>
                <a href="tel:+447518075357" style={{ display: "flex", alignItems: "center", gap: "0.75rem", backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "8px", padding: "0.875rem 1rem", textDecoration: "none" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.45 2 2 0 0 1 3.59 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.37a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z"/></svg>
                  <div><div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.6)", fontWeight: "600", textTransform: "uppercase" }}>Call</div><div style={{ color: "white", fontWeight: "800", fontSize: "0.95rem" }}>0751 807 5357</div></div>
                </a>
                <a href="mailto:info@phoenixtaxaccountancy.co.uk" style={{ display: "flex", alignItems: "center", gap: "0.75rem", backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "8px", padding: "0.875rem 1rem", textDecoration: "none" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  <div><div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.6)", fontWeight: "600", textTransform: "uppercase" }}>Email</div><div style={{ color: "white", fontWeight: "700", fontSize: "0.78rem", wordBreak: "break-all" }}>info@phoenixtaxaccountancy.co.uk</div></div>
                </a>
                <div style={{ borderTop: "1px solid rgba(201,168,76,0.2)", paddingTop: "0.75rem" }}>
                  <Link href="/contact" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", backgroundColor: "#d63031", color: "white", fontWeight: "800", fontSize: "0.9rem", padding: "0.875rem", borderRadius: "8px", textDecoration: "none", boxSizing: "border-box" }}>
                    Get a Free Quote →
                  </Link>
                  <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", textAlign: "center", marginTop: "0.625rem", marginBottom: 0 }}>No obligation · Fixed pricing · Romanian spoken</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section-white" style={{ padding: "3.5rem 0" }}>
        <div className="container" style={{ maxWidth: "860px" }}>
          <p style={{ fontSize: "1.05rem", color: "#444", lineHeight: "1.85" }}>{intro}</p>
          {nearbyAreas.length > 0 && (
            <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {[city, ...nearbyAreas].map(a => (
                <span key={a} style={{ backgroundColor: "#f8f9fa", border: "1.5px solid #e9ecef", borderRadius: "20px", padding: "0.35rem 0.875rem", fontSize: "0.8rem", fontWeight: "600", color: "#1a1a2e" }}>📍 {a}</span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-light" style={{ padding: "4rem 0" }}>
        <div className="container">
          <h2 style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: "800", color: "#1a1a2e", fontFamily: "'Playfair Display', serif", marginBottom: "2rem", textAlign: "center" }}>
            Our Services in {city}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem" }}>
            {services.map(s => (
              <div key={s.href} style={{ backgroundColor: "white", borderRadius: "10px", padding: "1.5rem", boxShadow: "0 2px 15px rgba(0,0,0,0.06)", borderTop: "3px solid #d63031", display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: "1.75rem", marginBottom: "0.625rem" }}>{s.icon}</div>
                <h3 style={{ fontSize: "0.95rem", fontWeight: "700", color: "#1a1a2e", marginBottom: "0.5rem" }}>{s.title}</h3>
                <p style={{ fontSize: "0.82rem", color: "#666", lineHeight: "1.6", flex: 1, marginBottom: "1rem" }}>{s.desc}</p>
                <Link href={s.href} style={{ fontSize: "0.82rem", fontWeight: "700", color: "#d63031", textDecoration: "none" }}>Learn More →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#d63031", padding: "3.5rem 0", textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: "800", color: "white", fontFamily: "'Playfair Display', serif", marginBottom: "0.875rem" }}>
            Need an Accountant in {city}?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "1.75rem", fontSize: "0.95rem" }}>
            Free consultation — no obligation. Serving {city}, {region} and surrounding areas.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem", justifyContent: "center" }}>
            <Link href="/contact" className="btn-phoenix-outline" style={{ textDecoration: "none" }}>Get a Free Quote →</Link>
            <a href="tel:+447518075357" className="btn-phoenix-outline" style={{ textDecoration: "none" }}>📞 0751 807 5357</a>
            <a href="https://wa.me/447518075357" target="_blank" rel="noopener noreferrer" className="btn-phoenix-green" style={{ textDecoration: "none" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
