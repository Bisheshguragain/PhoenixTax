"use client";

/**
 * ServicePageTemplate — fully responsive service page layout
 * - Mobile-first design, stacks cleanly on all screen sizes
 * - Rich content: hero, benefits grid, process steps, offer list, why choose us, testimonial, FAQ, CTA
 * - Free Consultation sidebar panel (desktop) / inline panel (mobile)
 * - Dynamic location SEO via useGeoLocation
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import Layout from "./Layout";
import { useGeoLocation } from "@/hooks/useGeoLocation";

interface FAQ { q: string; a: string; }
interface Benefit { icon: string; title: string; desc: string; }
interface ProcessStep { step: string; title: string; desc: string; }

interface ServicePageProps {
  pageTitle: string;
  metaDescription: string;
  keywords: string;
  canonicalPath: string;
  schemaService: string;
  heroTitle: string;
  heroSubtitle: string;
  heroUrgency: string;
  badgeText: string;
  intro: string;
  benefits: Benefit[];
  processSteps?: ProcessStep[];
  whatWeOffer: string[];
  whyChooseUs: string;
  faqs: FAQ[];
  breadcrumbLabel: string;
  serviceTestimonial?: { name: string; role: string; text: string; initials: string; };
  relatedCampaign?: { href: string; label: string; title: string; description: string; };
}

function FAQItem({ q, a }: FAQ) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: "1px solid #e9ecef", borderRadius: "8px", marginBottom: "0.75rem", overflow: "hidden" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ width: "100%", textAlign: "left", padding: "1rem 1.25rem", background: "white", border: "none", fontWeight: "600", fontSize: "0.95rem", color: "#1a1a2e", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", transition: "background 0.2s" }}
        onMouseEnter={e => (e.currentTarget.style.background = "#f8f9fa")}
        onMouseLeave={e => (e.currentTarget.style.background = "white")}
      >
        <span style={{ flex: 1 }}>{q}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div style={{ padding: "0 1.25rem 1rem", fontSize: "0.9rem", color: "#555", lineHeight: "1.75", background: "white" }}>
          {a}
        </div>
      )}
    </div>
  );
}

function ConsultationPanel({ compact = false }: { compact?: boolean }) {
  return (
    <div style={{ backgroundColor: "#1a1a2e", borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.25)", border: "1px solid rgba(201,168,76,0.2)" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #d63031 0%, #b52728 100%)", padding: compact ? "1.25rem 1.5rem" : "1.5rem 1.75rem", textAlign: "center" }}>
        <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.16em", color: "rgba(255,255,255,0.8)", textTransform: "uppercase", margin: "0 0 0.35rem" }}>FREE CONSULTATION</p>
        <h3 style={{ fontSize: compact ? "1.1rem" : "1.3rem", fontWeight: "800", color: "white", margin: 0, fontFamily: "'Playfair Display', serif" }}>Get Help Today</h3>
        <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.75)", margin: "0.4rem 0 0", lineHeight: "1.5" }}>Speak to a qualified UK accountant — no obligation. Romanian-speaking advisors available.</p>
      </div>

      {/* Contact options */}
      <div style={{ padding: "1.25rem 1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {/* WhatsApp */}
        <a href="https://wa.me/447518075357?text=Hello%2C%20I%20would%20like%20a%20free%20consultation%20from%20Phoenix%20Tax%20Accountancy"
          target="_blank" rel="noopener noreferrer"
          style={{ display: "flex", alignItems: "center", gap: "0.875rem", backgroundColor: "#25d366", borderRadius: "8px", padding: "0.875rem 1.125rem", textDecoration: "none", transition: "filter 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.filter = "brightness(1.1)")}
          onMouseLeave={e => (e.currentTarget.style.filter = "none")}
        >
          <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          </div>
          <div>
            <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.85)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.08em" }}>WhatsApp Us</div>
            <div style={{ color: "white", fontWeight: "800", fontSize: "1rem" }}>0751 807 5357</div>
          </div>
        </a>

        {/* Call */}
        <a href="tel:+447518075357"
          style={{ display: "flex", alignItems: "center", gap: "0.875rem", backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "8px", padding: "0.875rem 1.125rem", textDecoration: "none", transition: "background 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.12)")}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.07)")}
        >
          <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.45 2 2 0 0 1 3.59 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.37a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z"/></svg>
          </div>
          <div>
            <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.6)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.08em" }}>Call Us</div>
            <div style={{ color: "white", fontWeight: "800", fontSize: "1rem" }}>0751 807 5357</div>
          </div>
        </a>

        {/* Email */}
        <a href="mailto:info@phoenixtaxaccountancy.co.uk"
          style={{ display: "flex", alignItems: "center", gap: "0.875rem", backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "8px", padding: "0.875rem 1.125rem", textDecoration: "none", transition: "background 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.12)")}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.07)")}
        >
          <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </div>
          <div>
            <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.6)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.08em" }}>Email Us</div>
            <div style={{ color: "white", fontWeight: "700", fontSize: "0.82rem", wordBreak: "break-all" }}>info@phoenixtaxaccountancy.co.uk</div>
          </div>
        </a>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(201,168,76,0.2)", paddingTop: "0.875rem" }}>
          <Link href="/contact"
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", width: "100%", backgroundColor: "#d63031", color: "white", fontWeight: "800", fontSize: "0.95rem", padding: "0.95rem 1.5rem", borderRadius: "8px", textDecoration: "none", transition: "background 0.2s, transform 0.15s", boxSizing: "border-box" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = "#b52728"; (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = "#d63031"; (e.currentTarget as HTMLElement).style.transform = "none"; }}
          >
            Get a Free Quote →
          </Link>
          <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", textAlign: "center", marginTop: "0.625rem", marginBottom: 0 }}>
            No obligation · Fixed pricing · Romanian spoken
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ServicePageTemplate({
  pageTitle, metaDescription, keywords, canonicalPath, schemaService,
  heroTitle, heroSubtitle, heroUrgency, badgeText, intro,
  benefits, processSteps, whatWeOffer, whyChooseUs, faqs,
  breadcrumbLabel, serviceTestimonial, relatedCampaign,
}: ServicePageProps) {

  const geo = useGeoLocation();

  useEffect(() => {
    if (geo.loading) return;
    const loc = geo.displayLocation;
    const dynamicTitle = `${pageTitle} in ${loc} | Phoenix Tax Accountancy`;
    const dynamicDesc = `${metaDescription} Serving ${loc}${geo.region && geo.region !== loc ? `, ${geo.region}` : ""} and surrounding areas. Free consultation — call 0751 807 5357.`;
    const dynamicKeywords = `${keywords}, ${loc}, accountant ${loc}, tax return ${loc}`;

    document.title = dynamicTitle;
    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) { el = document.createElement("meta"); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };
    setMeta("description", dynamicDesc);
    setMeta("keywords", dynamicKeywords);
    setMeta("og:title", dynamicTitle, true);
    setMeta("og:description", dynamicDesc, true);
    setMeta("og:url", `https://www.phoenixtaxaccountancy.co.uk${canonicalPath}`, true);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement("link"); canonical.setAttribute("rel", "canonical"); document.head.appendChild(canonical); }
    canonical.setAttribute("href", `https://www.phoenixtaxaccountancy.co.uk${canonicalPath}`);

    let schemaEl = document.getElementById("service-schema");
    if (!schemaEl) { schemaEl = document.createElement("script"); schemaEl.id = "service-schema"; schemaEl.setAttribute("type", "application/ld+json"); document.head.appendChild(schemaEl); }
    schemaEl.textContent = schemaService;

    return () => { document.title = "Phoenix Tax Accountancy | Accountants in Hounslow, Birmingham & Wolverhampton"; };
  }, [geo, pageTitle, metaDescription, keywords, canonicalPath, schemaService]);

  return (
    <Layout>
      <style>{`
        .svc-hero-grid { display: grid; grid-template-columns: 1fr 360px; gap: 2.5rem; align-items: start; }
        .svc-benefits-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .svc-offer-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0; }
        .svc-process-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
        .svc-cta-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
        .mobile-panel { display: none; }
        @media (max-width: 900px) {
          .svc-hero-grid { grid-template-columns: 1fr; }
          .desktop-panel { display: none; }
          .mobile-panel { display: block; margin-top: 2rem; }
          .svc-benefits-grid { grid-template-columns: repeat(2, 1fr); }
          .svc-process-grid { grid-template-columns: repeat(2, 1fr); }
          .svc-offer-grid { grid-template-columns: 1fr; }
          .svc-cta-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 540px) {
          .svc-benefits-grid { grid-template-columns: 1fr; }
          .svc-process-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* ── HERO ── */}
      <section style={{ backgroundColor: "#1e3a5f", backgroundImage: "radial-gradient(ellipse at 15% 60%, rgba(214,48,49,0.12) 0%, transparent 55%), radial-gradient(ellipse at 85% 20%, rgba(201,168,76,0.08) 0%, transparent 50%)", padding: "3rem 0 3.5rem" }}>
        <div className="container">
          {/* Breadcrumb */}
          <nav style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.82rem", color: "rgba(255,255,255,0.6)", marginBottom: "1.5rem", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>Home</Link>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
            <Link href="/services" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>Services</Link>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
            <span style={{ color: "#c9a84c" }}>{breadcrumbLabel}</span>
          </nav>

          <div className="svc-hero-grid">
            {/* Left */}
            <div>
              {/* Badges row */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.625rem", marginBottom: "1.25rem", alignItems: "center" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "rgba(214,48,49,0.12)", color: "#ff8080", border: "1px solid rgba(214,48,49,0.3)", borderRadius: "20px", padding: "0.3rem 0.875rem", fontSize: "0.78rem", fontWeight: "600" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#d63031", display: "inline-block", flexShrink: 0 }} />
                  {badgeText}
                </div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "rgba(37,211,102,0.12)", color: "#25d366", border: "1px solid rgba(37,211,102,0.35)", borderRadius: "20px", padding: "0.3rem 0.875rem", fontSize: "0.78rem", fontWeight: "700" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#25d366", display: "inline-block", animation: "blink-dot 1.2s ease-in-out infinite" }} />
                  Accepting New Clients
                </div>
              </div>
              <style>{`@keyframes blink-dot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.2; transform: scale(0.7); } }`}</style>

              <h1 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)", fontWeight: "800", color: "white", lineHeight: "1.2", marginBottom: "1rem", fontFamily: "'Playfair Display', serif" }}>
                {heroTitle}
              </h1>

              <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.78)", lineHeight: "1.75", marginBottom: "1.5rem" }}>
                {heroSubtitle}
              </p>

              {relatedCampaign && (
                <aside style={{ margin: "0 0 1.5rem", padding: "1rem 1.1rem", borderLeft: "3px solid #c9a84c", background: "rgba(255,255,255,0.07)", borderRadius: "0 8px 8px 0" }}>
                  <p style={{ color: "#c9a84c", fontWeight: 800, fontSize: "0.72rem", letterSpacing: "0.1em", margin: "0 0 0.3rem" }}>DIGITAL TAX REPORTING</p>
                  <h2 style={{ color: "white", fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", margin: "0 0 0.35rem" }}>{relatedCampaign.title}</h2>
                  <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.86rem", lineHeight: 1.6, margin: "0 0 0.7rem" }}>{relatedCampaign.description}</p>
                  <Link href={relatedCampaign.href} style={{ color: "#c9a84c", fontWeight: 800, fontSize: "0.85rem", textDecoration: "none" }}>{relatedCampaign.label} →</Link>
                </aside>
              )}

              {heroUrgency && (
                <div style={{ backgroundColor: "rgba(214,48,49,0.15)", border: "1px solid rgba(214,48,49,0.35)", borderRadius: "8px", padding: "0.875rem 1.25rem", marginBottom: "1.75rem", display: "flex", alignItems: "flex-start", gap: "0.625rem" }}>
                  <span style={{ fontSize: "1rem", flexShrink: 0 }}>⚠️</span>
                  <p style={{ fontSize: "0.875rem", color: "#ff8080", fontWeight: "600", margin: 0, lineHeight: "1.55" }}>{heroUrgency}</p>
                </div>
              )}

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem", marginBottom: "1.5rem" }}>
                <Link href="/contact" className="btn-phoenix-red" style={{ textDecoration: "none", padding: "0.875rem 2rem" }}>
                  Get Free Quote →
                </Link>
                <a href="https://wa.me/447518075357?text=Hello%2C%20I%20would%20like%20a%20free%20consultation%20from%20Phoenix%20Tax%20Accountancy" target="_blank" rel="noopener noreferrer" className="btn-phoenix-green" style={{ textDecoration: "none", padding: "0.875rem 1.5rem" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp Us
                </a>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem" }}>
                {["HMRC Compliant", "Fixed Pricing", "Romanian Spoken", "Free Consultation"].map(b => (
                  <div key={b} style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.78rem", color: "rgba(255,255,255,0.5)" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    {b}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Consultation Panel (desktop only) */}
            <div className="desktop-panel" style={{ position: "sticky", top: "90px" }}>
              <ConsultationPanel />
            </div>
          </div>

          {/* Mobile consultation panel */}
          <div className="mobile-panel">
            <ConsultationPanel compact />
          </div>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section style={{ backgroundColor: "white", padding: "3.5rem 0" }}>
        <div className="container">
          <div style={{ maxWidth: "820px", margin: "0 auto" }}>
            <p style={{ fontSize: "1.05rem", color: "#444", lineHeight: "1.85", marginBottom: "1.5rem" }}>{intro}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.625rem" }}>
              {["Hounslow", "West London", "Birmingham", "Dudley", "Wolverhampton", "Walsall", "Coventry"].map(a => (
                <span key={a} style={{ backgroundColor: "#f8f9fa", border: "1.5px solid #e9ecef", borderRadius: "20px", padding: "0.3rem 0.875rem", fontSize: "0.78rem", fontWeight: "600", color: "#1a1a2e" }}>📍 {a}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section style={{ backgroundColor: "#f8f9fa", padding: "4rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.12em", color: "#d63031", textTransform: "uppercase", marginBottom: "0.5rem" }}>WHAT'S INCLUDED</p>
            <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: "800", color: "#1a1a2e", fontFamily: "'Playfair Display', serif" }}>Key Benefits of Our Service</h2>
          </div>
          <div className="svc-benefits-grid">
            {benefits.map(b => (
              <div key={b.title} style={{ backgroundColor: "white", borderRadius: "10px", padding: "1.75rem 1.5rem", boxShadow: "0 2px 15px rgba(0,0,0,0.06)", borderTop: "3px solid #d63031", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <div style={{ fontSize: "2rem" }}>{b.icon}</div>
                <h3 style={{ fontSize: "0.95rem", fontWeight: "700", color: "#1a1a2e", margin: 0 }}>{b.title}</h3>
                <p style={{ fontSize: "0.85rem", color: "#666", lineHeight: "1.65", margin: 0 }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS STEPS (if provided) ── */}
      {processSteps && processSteps.length > 0 && (
        <section style={{ backgroundColor: "#1a1a2e", padding: "4rem 0" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
              <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.12em", color: "#c9a84c", textTransform: "uppercase", marginBottom: "0.5rem" }}>HOW IT WORKS</p>
              <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: "800", color: "white", fontFamily: "'Playfair Display', serif" }}>Our Simple Process</h2>
            </div>
            <div className="svc-process-grid">
              {processSteps.map((ps, i) => (
                <div key={ps.step} style={{ textAlign: "center", padding: "1.5rem 1rem", position: "relative" }}>
                  <div style={{ width: "52px", height: "52px", borderRadius: "50%", backgroundColor: "#d63031", color: "white", fontWeight: "800", fontSize: "1.1rem", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem", fontFamily: "'Playfair Display', serif" }}>{i + 1}</div>
                  <h3 style={{ fontSize: "0.95rem", fontWeight: "700", color: "white", marginBottom: "0.5rem" }}>{ps.title}</h3>
                  <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.65)", lineHeight: "1.6", margin: 0 }}>{ps.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── WHAT WE OFFER ── */}
      <section style={{ backgroundColor: "white", padding: "4rem 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }} className="svc-offer-wrapper">
            <div>
              <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.12em", color: "#d63031", textTransform: "uppercase", marginBottom: "0.5rem" }}>FULL SCOPE</p>
              <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: "800", color: "#1a1a2e", fontFamily: "'Playfair Display', serif", marginBottom: "1.5rem" }}>What We Offer</h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                {whatWeOffer.map(item => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", fontSize: "0.9rem", color: "#444", lineHeight: "1.6" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d63031" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: "2px" }}><polyline points="20 6 9 17 4 12"/></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ backgroundColor: "#f8f9fa", borderRadius: "12px", padding: "2rem", border: "1px solid #e9ecef" }}>
              <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.12em", color: "#d63031", textTransform: "uppercase", marginBottom: "0.5rem" }}>WHY CHOOSE US</p>
              <h3 style={{ fontSize: "1.15rem", fontWeight: "800", color: "#1a1a2e", fontFamily: "'Playfair Display', serif", marginBottom: "1rem" }}>Phoenix Tax Accountancy</h3>
              <p style={{ fontSize: "0.9rem", color: "#555", lineHeight: "1.75", marginBottom: "1.5rem" }}>{whyChooseUs}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                {["Qualified UK accountants", "Romanian-speaking advisors", "Fixed transparent pricing", "Free initial consultation", "HMRC compliant filing", "Fast turnaround guaranteed"].map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "#333" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#25d366" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    {f}
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "1.5rem" }}>
                <Link href="/contact" className="btn-phoenix-red" style={{ textDecoration: "none", width: "100%", justifyContent: "center", display: "flex" }}>
                  Get a Free Quote →
                </Link>
              </div>
            </div>
          </div>
          <style>{`.svc-offer-wrapper { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; } @media (max-width: 768px) { .svc-offer-wrapper { grid-template-columns: 1fr; gap: 2rem; } }`}</style>
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      {serviceTestimonial && (
        <section style={{ backgroundColor: "#d63031", padding: "3.5rem 0" }}>
          <div className="container">
            <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", gap: "0.25rem", marginBottom: "1.25rem" }}>
                {[1,2,3,4,5].map(s => <span key={s} style={{ color: "#fff", fontSize: "1.25rem" }}>★</span>)}
              </div>
              <blockquote style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "white", fontStyle: "italic", lineHeight: "1.75", marginBottom: "1.5rem", fontFamily: "'Playfair Display', serif" }}>
                "{serviceTestimonial.text}"
              </blockquote>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.875rem" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.2)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", fontSize: "0.9rem" }}>{serviceTestimonial.initials}</div>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontWeight: "700", color: "white", fontSize: "0.9rem" }}>{serviceTestimonial.name}</div>
                  <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.75)" }}>{serviceTestimonial.role}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ── */}
      <section style={{ backgroundColor: "#f8f9fa", padding: "4rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.12em", color: "#d63031", textTransform: "uppercase", marginBottom: "0.5rem" }}>COMMON QUESTIONS</p>
            <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: "800", color: "#1a1a2e", fontFamily: "'Playfair Display', serif" }}>Frequently Asked Questions</h2>
          </div>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            {faqs.map(faq => <FAQItem key={faq.q} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section style={{ backgroundColor: "#1a1a2e", padding: "4rem 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "2rem", alignItems: "center" }} className="svc-cta-bottom">
          <style>{`.svc-cta-bottom { display: grid; grid-template-columns: 1fr auto; gap: 2rem; align-items: center; } @media (max-width: 768px) { .svc-cta-bottom { grid-template-columns: 1fr; text-align: center; } .svc-cta-bottom-btns { justify-content: center !important; } }`}</style>
            <div>
              <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: "800", color: "white", fontFamily: "'Playfair Display', serif", marginBottom: "0.75rem" }}>
                Ready to Get Started?
              </h2>
              <p style={{ fontSize: "0.95rem", color: "rgba(255,255,255,0.75)", lineHeight: "1.7", margin: 0 }}>
                Free consultation — no obligation. Serving Hounslow, Birmingham, Wolverhampton and across the UK. Romanian-speaking advisors available.
              </p>
            </div>
            <div className="svc-cta-bottom-btns" style={{ display: "flex", flexDirection: "column", gap: "0.75rem", minWidth: "200px" }}>
              <Link href="/contact" className="btn-phoenix-red" style={{ textDecoration: "none", justifyContent: "center", padding: "0.875rem 1.75rem" }}>
                Get a Free Quote →
              </Link>
              <a href="tel:+447518075357" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", color: "#c9a84c", fontWeight: "700", fontSize: "0.875rem", textDecoration: "none" }}>
                📞 0751 807 5357
              </a>
              <a href="mailto:info@phoenixtaxaccountancy.co.uk" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", color: "rgba(255,255,255,0.6)", fontWeight: "600", fontSize: "0.8rem", textDecoration: "none" }}>
                info@phoenixtaxaccountancy.co.uk
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
