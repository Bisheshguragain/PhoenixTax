"use client";

/**
 * ContabilPage — Romanian-language city landing page
 * Design: matches phoenixtax.manus.space dark navy + red/gold palette
 * SEO: unique title (≤60 chars), description (120–155 chars), schema, canonical per city
 * Target: Romanian-speaking clients searching "contabil in [oras]"
 */
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Layout from "../components/Layout";

export interface ContabilCityData {
  city: string;           // e.g. "Hounslow"
  cityRo: string;         // Romanian name if different, e.g. "Hounslow"
  slug: string;           // URL slug e.g. "hounslow"
  region: string;         // e.g. "West London"
  regionRo: string;       // e.g. "Londra de Vest"
  postcode: string;       // e.g. "TW3"
  nearbyAreas: string[];  // e.g. ["Feltham", "Isleworth", "Brentford"]
  nearbyAreasRo: string[];
  uniqueIntro: string;    // City-specific Romanian intro paragraph
  urgencyNote: string;    // City-specific urgency line in Romanian
}

interface ContabilPageProps {
  data: ContabilCityData;
}

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/106322544/eLqpbjXgNmpJfFuyCS5D6E/phoenix_logo_official_745130d9.png";

const SERVICES_RO = [
  { icon: "📊", title: "Declarație de Autoevaluare", desc: "Completăm declarația ta fiscală anuală (Self Assessment) corect și la timp, evitând penalitățile HMRC." },
  { icon: "🧾", title: "Retururi TVA", desc: "Înregistrare TVA, depunere trimestrială și consiliere pentru scheme speciale TVA adaptate afacerii tale." },
  { icon: "💼", title: "Servicii de Salarizare (Payroll)", desc: "Gestionăm salariile angajaților tăi, inclusiv PAYE, NI și raportarea RTI către HMRC." },
  { icon: "🏦", title: "Pensie și Declarație de Pensie", desc: "Înregistrare la schema de pensie automată, depunere declarații și conformitate cu The Pensions Regulator." },
  { icon: "📋", title: "Contabilitate Completă", desc: "Conturi anuale, bilanț contabil, profit și pierderi — totul pregătit profesional pentru Companies House." },
  { icon: "⚖️", title: "Apărare Investigație HMRC", desc: "Te reprezentăm în fața HMRC în cazul unui control fiscal, protejând afacerea și finanțele tale." },
  { icon: "📝", title: "Declarație Fiscală Personală", desc: "Impozit pe venit, câștiguri de capital, venituri din chirii — gestionăm toate aspectele fiscale personale." },
  { icon: "🏢", title: "Înregistrare Companie", desc: "Înregistrare Ltd la Companies House, deschidere cont bancar de afaceri și configurare completă." },
];

const TESTIMONIALS_RO = [
  { name: "Andrei M.", city: "Londra", text: "Phoenix Tax m-a ajutat să depun declarația fiscală la timp. Serviciu excelent, vorbesc română și înțeleg situația noastră ca români în UK." },
  { name: "Maria C.", city: "Birmingham", text: "Am apelat la ei pentru TVA și payroll. Profesioniști adevărați, prețuri corecte și mereu disponibili să răspundă la întrebări." },
  { name: "Ionuț P.", city: "Wolverhampton", text: "Recomand cu toată încrederea! M-au ajutat cu investigația HMRC și totul s-a rezolvat fără probleme. Mulțumesc echipei Phoenix!" },
];

const FAQ_RO = [
  {
    q: "Vorbiți română?",
    a: "Da! Echipa noastră vorbește fluent română și înțelege perfect situația fiscală a românilor care trăiesc și lucrează în Marea Britanie."
  },
  {
    q: "Cât costă o declarație de autoevaluare?",
    a: "Prețurile noastre sunt transparente și competitive. Contactați-ne pentru o ofertă gratuită adaptată situației dumneavoastră specifice."
  },
  {
    q: "Pot lucra cu voi dacă locuiesc în altă zonă?",
    a: "Absolut! Lucrăm cu clienți din toată Marea Britanie. Consultațiile se pot face online, prin telefon sau WhatsApp."
  },
  {
    q: "Ce documente am nevoie pentru declarația fiscală?",
    a: "P60, P45, dovezi de venituri suplimentare (chirii, freelance), extrase bancare relevante. Vă ghidăm pas cu pas prin tot procesul."
  },
  {
    q: "Cât de repede puteți depune declarația?",
    a: "De obicei în 3–5 zile lucrătoare de la primirea documentelor. În cazuri urgente, putem accelera procesul."
  },
];

export default function ContabilPage({ data }: ContabilPageProps) {
  const { city, cityRo, slug, region, regionRo, postcode, nearbyAreas, nearbyAreasRo, uniqueIntro, urgencyNote } = data;

  // ── SEO metadata injection ──────────────────────────────────────────────
  useEffect(() => {
    // Title: "Contabil in {City} | Phoenix Tax Accountancy" — target ≤60 chars
    const title = `Contabil in ${city} | Phoenix Tax Accountancy`;
    document.title = title;

    // Description: 120–155 chars, Romanian keywords
    const desc = `Contabil român în ${city}, ${region}. Declarație fiscală, TVA, payroll, pensie și apărare HMRC. Consultație gratuită — sună 0751 807 5357.`;

    // Update/create meta tags
    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) { el = document.createElement("meta"); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };

    setMeta("description", desc);
    setMeta("keywords", `contabil ${city}, contabil roman ${city}, contabil roman ${region}, declaratie fiscala ${city}, self assessment ${city}, TVA ${city}, payroll ${city}, contabil roman UK, contabil Londra, Phoenix Tax Accountancy`);
    setMeta("og:title", title, true);
    setMeta("og:description", desc, true);
    setMeta("og:url", `https://www.phoenixtaxaccountancy.co.uk/contabil-in-${slug}`, true);
    setMeta("og:locale", "ro_RO", true);
    setMeta("og:locale:alternate", "en_GB", true);

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = `https://www.phoenixtaxaccountancy.co.uk/contabil-in-${slug}`;

    // hreflang
    let hreflang = document.querySelector('link[hreflang="ro"]') as HTMLLinkElement | null;
    if (!hreflang) { hreflang = document.createElement("link"); hreflang.setAttribute("hreflang", "ro"); hreflang.rel = "alternate"; document.head.appendChild(hreflang); }
    hreflang.href = `https://www.phoenixtaxaccountancy.co.uk/contabil-in-${slug}`;

    // JSON-LD Schema
    let schemaEl = document.getElementById("contabil-page-schema");
    if (!schemaEl) { schemaEl = document.createElement("script"); schemaEl.id = "contabil-page-schema"; schemaEl.setAttribute("type", "application/ld+json"); document.head.appendChild(schemaEl); }
    schemaEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AccountingService",
      "name": `Phoenix Tax Accountancy — Contabil în ${city}`,
      "description": desc,
      "url": `https://www.phoenixtaxaccountancy.co.uk/contabil-in-${slug}`,
      "telephone": "+447518075357",
      "email": "info@phoenixtaxaccountancy.co.uk",
      "inLanguage": ["ro", "en"],
      "areaServed": [
        { "@type": "City", "name": city },
        { "@type": "AdministrativeArea", "name": region },
        ...nearbyAreas.map(a => ({ "@type": "City", "name": a }))
      ],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": city,
        "postalCode": postcode,
        "addressCountry": "GB"
      },
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "09:00", "closes": "18:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday"], "opens": "09:00", "closes": "14:00" }
      ],
      "sameAs": [
        "https://www.facebook.com/p/Viorica-Gabriela-Sferlea-100090446348957/",
        "https://www.instagram.com/gabrielasferlea",
        "https://www.tiktok.com/@gabriela.sferlea"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Servicii Contabile",
        "itemListElement": SERVICES_RO.map(s => ({
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": s.title, "description": s.desc }
        }))
      }
    });

    return () => {
      // Restore default canonical on unmount
      if (canonical) canonical.href = "https://www.phoenixtaxaccountancy.co.uk/";
    };
  }, [city, region, slug, postcode, nearbyAreas]);

  return (
    <Layout>
      <style>{`
        .contabil-hero { background: linear-gradient(135deg, #162d4a 0%, #1e3a5f 50%, #1a3355 100%); position: relative; overflow: hidden; }
        .contabil-hero::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 70% 50%, rgba(201,168,76,0.08) 0%, transparent 60%); pointer-events: none; }
        .contabil-hero::after { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, #c9a84c, #e63946, #c9a84c); }
        .contabil-badge { display: inline-flex; align-items: center; gap: 0.4rem; background: rgba(230,57,70,0.15); color: #e63946; border: 1px solid rgba(230,57,70,0.4); border-radius: 20px; padding: 0.3rem 0.85rem; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.05em; }
        .contabil-badge-ro { display: inline-flex; align-items: center; gap: 0.4rem; background: rgba(201,168,76,0.12); color: #c9a84c; border: 1px solid rgba(201,168,76,0.35); border-radius: 20px; padding: 0.3rem 0.85rem; font-size: 0.75rem; font-weight: 700; }
        .contabil-cta-primary { display: inline-flex; align-items: center; gap: 0.5rem; background: #e63946; color: white; padding: 0.85rem 1.75rem; border-radius: 4px; font-weight: 700; font-size: 0.95rem; text-decoration: none; transition: all 0.2s; border: none; cursor: pointer; }
        .contabil-cta-primary:hover { background: #c9303d; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(230,57,70,0.4); }
        .contabil-cta-wa { display: inline-flex; align-items: center; gap: 0.5rem; background: #25d366; color: white; padding: 0.85rem 1.75rem; border-radius: 4px; font-weight: 700; font-size: 0.95rem; text-decoration: none; transition: all 0.2s; }
        .contabil-cta-wa:hover { background: #1da851; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(37,211,102,0.4); }
        .service-card-ro { background: rgba(255,255,255,0.04); border: 1px solid rgba(201,168,76,0.15); border-radius: 8px; padding: 1.5rem; transition: all 0.25s; }
        .service-card-ro:hover { background: rgba(201,168,76,0.08); border-color: rgba(201,168,76,0.4); transform: translateY(-3px); }
        .urgency-banner { background: linear-gradient(90deg, #e63946, #c9303d); color: white; padding: 0.85rem 1.5rem; border-radius: 6px; display: flex; align-items: flex-start; gap: 0.75rem; }
        .consult-panel { background: linear-gradient(135deg, #1a1a2e, #0d0d20); border: 1px solid rgba(201,168,76,0.25); border-radius: 10px; padding: 2rem; position: sticky; top: 100px; }
        .consult-contact-item { display: flex; align-items: center; gap: 0.85rem; padding: 1rem; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; text-decoration: none; transition: all 0.2s; }
        .consult-contact-item:hover { background: rgba(201,168,76,0.1); border-color: rgba(201,168,76,0.3); }
        .faq-item { border-bottom: 1px solid rgba(255,255,255,0.08); padding: 1.25rem 0; }
        .testimonial-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(201,168,76,0.15); border-radius: 8px; padding: 1.5rem; }
        .areas-chip { display: inline-block; background: rgba(201,168,76,0.1); color: #c9a84c; border: 1px solid rgba(201,168,76,0.25); border-radius: 20px; padding: 0.3rem 0.85rem; font-size: 0.8rem; font-weight: 600; margin: 0.25rem; }
        @media (max-width: 768px) {
          .contabil-grid { grid-template-columns: 1fr !important; }
          .services-grid-ro { grid-template-columns: 1fr !important; }
          .consult-panel { position: static !important; margin-top: 2rem; }
        }
      `}</style>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="contabil-hero" style={{ padding: "4rem 0 3rem" }}>
        <div className="container">
          <div className="contabil-grid" style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "3rem", alignItems: "start" }}>

            {/* Left: Hero content */}
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginBottom: "1.25rem" }}>
                <span className="contabil-badge">🇷🇴 Servicii în Română</span>
                <span className="contabil-badge-ro">📍 {city}, {region}</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", background: "rgba(37,211,102,0.12)", color: "#25d366", border: "1px solid rgba(37,211,102,0.35)", borderRadius: "20px", padding: "0.3rem 0.85rem", fontSize: "0.75rem", fontWeight: 700 }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#25d366", animation: "blink-dot 1.4s ease-in-out infinite", display: "inline-block" }}></span>
                  Acceptăm Clienți Noi
                </span>
              </div>

              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, color: "white", lineHeight: 1.15, marginBottom: "0.5rem" }}>
                Contabil Român în{" "}
                <span style={{ color: "#c9a84c" }}>{city}</span>
              </h1>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)", fontWeight: 400, color: "rgba(255,255,255,0.7)", marginBottom: "1.5rem" }}>
                Servicii Contabile în Română — {regionRo} & Împrejurimi
              </h2>

              <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1rem", lineHeight: 1.75, marginBottom: "1.5rem", maxWidth: 560 }}>
                {uniqueIntro}
              </p>

              {/* Urgency banner */}
              <div className="urgency-banner" style={{ marginBottom: "1.75rem" }}>
                <span style={{ fontSize: "1.25rem", flexShrink: 0 }}>⚠️</span>
                <div>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: "0.9rem" }}>Atenție — Termen Limită HMRC!</p>
                  <p style={{ margin: 0, fontSize: "0.85rem", opacity: 0.9, marginTop: "0.2rem" }}>{urgencyNote}</p>
                </div>
              </div>

              {/* CTAs */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", marginBottom: "2rem" }}>
                <a href="tel:+447518075357" className="contabil-cta-primary">
                  📞 Sună Acum — 0751 807 5357
                </a>
                <a href={`https://wa.me/447518075357?text=Buna ziua! Sunt interesat de serviciile de contabilitate in ${city}. Puteti sa ma contactati?`} target="_blank" rel="noopener noreferrer" className="contabil-cta-wa">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp în Română
                </a>
              </div>

              {/* Trust badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem" }}>
                {[["500+", "Clienți Mulțumiți"], ["10+", "Ani Experiență"], ["100%", "Vorbim Română"], ["£0", "Taxe Ascunse"]].map(([num, label]) => (
                  <div key={label} style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700, color: "#c9a84c" }}>{num}</div>
                    <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.55)", fontWeight: 600 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Consultation panel */}
            <div className="consult-panel">
              <div style={{ background: "linear-gradient(135deg, #e63946, #c9303d)", borderRadius: "6px 6px 0 0", padding: "1.25rem", margin: "-2rem -2rem 1.5rem", textAlign: "center" }}>
                <p style={{ margin: 0, fontSize: "0.7rem", fontWeight: 700, color: "rgba(255,255,255,0.8)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Consultație Gratuită</p>
                <h3 style={{ margin: "0.25rem 0 0", fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", color: "white", fontWeight: 700 }}>Contactați-ne Astăzi</h3>
              </div>

              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.88rem", marginBottom: "1.25rem", textAlign: "center" }}>
                Echipa noastră vorbitoare de română este gata să vă ajute în {city} și împrejurimi.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.25rem" }}>
                <a href={`https://wa.me/447518075357?text=Buna ziua! Sunt interesat de serviciile de contabilitate in ${city}.`} target="_blank" rel="noopener noreferrer" className="consult-contact-item">
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#25d366", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  </div>
                  <div>
                    <div style={{ color: "white", fontWeight: 700, fontSize: "0.9rem" }}>WhatsApp în Română</div>
                    <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.78rem" }}>Răspuns rapid</div>
                  </div>
                </a>

                <a href="tel:+447518075357" className="consult-contact-item">
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#e63946", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.45 2 2 0 0 1 3.59 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.37a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z"/></svg>
                  </div>
                  <div>
                    <div style={{ color: "white", fontWeight: 700, fontSize: "0.9rem" }}>0751 807 5357</div>
                    <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.78rem" }}>Lun–Vin 9:00–18:00</div>
                  </div>
                </a>

                <a href="mailto:info@phoenixtaxaccountancy.co.uk" className="consult-contact-item">
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#c9a84c", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  </div>
                  <div>
                    <div style={{ color: "white", fontWeight: 700, fontSize: "0.85rem" }}>info@phoenixtaxaccountancy.co.uk</div>
                    <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.78rem" }}>Răspundem în 24h</div>
                  </div>
                </a>
              </div>

              <Link href="/contact" style={{ display: "block", textAlign: "center", background: "linear-gradient(135deg, #c9a84c, #a8872a)", color: "white", padding: "0.9rem", borderRadius: "4px", fontWeight: 700, fontSize: "0.95rem", textDecoration: "none", transition: "opacity 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.opacity = "0.9")}
                onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
                Solicită Ofertă Gratuită →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ────────────────────────────────────────────────── */}
      <section style={{ background: "#0a0a1a", padding: "4rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p style={{ color: "#c9a84c", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Serviciile Noastre în {city}</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: "white", fontWeight: 700, marginBottom: "0.75rem" }}>
              Ce Putem Face Pentru Tine
            </h2>
            <p style={{ color: "rgba(255,255,255,0.6)", maxWidth: 560, margin: "0 auto", fontSize: "0.95rem" }}>
              Oferim o gamă completă de servicii contabile și fiscale pentru români din {city} și {regionRo}.
            </p>
          </div>
          <div className="services-grid-ro" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {SERVICES_RO.map(s => (
              <div key={s.title} className="service-card-ro">
                <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{s.icon}</div>
                <h3 style={{ color: "white", fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>{s.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.88rem", lineHeight: 1.65, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ────────────────────────────────────────────────── */}
      <section style={{ background: "#0d0d20", padding: "4rem 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem", alignItems: "center" }}>
            <div>
              <p style={{ color: "#c9a84c", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.5rem" }}>De Ce Noi?</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: "white", fontWeight: 700, marginBottom: "1rem" }}>
                Contabilul Tău Român de Încredere în {city}
              </h2>
              <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.75, marginBottom: "1.5rem" }}>
                Înțelegem provocările cu care se confruntă românii în Marea Britanie — de la sistemul fiscal britanic complex până la barierele lingvistice. Echipa noastră bilingvă oferă servicii profesionale în română, adaptate nevoilor tale specifice în {city} și {regionRo}.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[
                  "Vorbim fluent română — fără bariere lingvistice",
                  `Cunoaștem comunitatea românească din ${city}`,
                  "Prețuri transparente — fără taxe ascunse",
                  "Consultație inițială gratuită",
                  "Disponibili online, telefonic și WhatsApp",
                  "Conformitate 100% cu reglementările HMRC",
                ].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem" }}>
                    <span style={{ color: "#c9a84c", fontWeight: 700, flexShrink: 0, marginTop: "0.1rem" }}>✓</span>
                    <span style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.9rem" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "10px", padding: "2rem" }}>
              <Image src={LOGO_URL} alt="Phoenix Tax Accountancy — Contabil Român" width={280} height={112} sizes="(max-width: 480px) 75vw, 280px" style={{ width: "100%", height: "auto", maxWidth: 280, margin: "0 auto 1.5rem", display: "block", objectFit: "contain" }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                {[["500+", "Clienți Mulțumiți"], ["10+", "Ani Experiență"], ["8", "Servicii Fiscale"], ["100%", "Vorbim Română"]].map(([num, label]) => (
                  <div key={label} style={{ textAlign: "center", padding: "1rem", background: "rgba(255,255,255,0.04)", borderRadius: "6px" }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", fontWeight: 700, color: "#c9a84c" }}>{num}</div>
                    <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.55)", fontWeight: 600, marginTop: "0.2rem" }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section style={{ background: "#0a0a1a", padding: "4rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p style={{ color: "#c9a84c", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Recenzii Clienți</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: "white", fontWeight: 700 }}>Ce Spun Clienții Noștri Români</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {TESTIMONIALS_RO.map(t => (
              <div key={t.name} className="testimonial-card">
                <div style={{ color: "#c9a84c", fontSize: "1.25rem", marginBottom: "0.75rem" }}>★★★★★</div>
                <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.9rem", lineHeight: 1.7, fontStyle: "italic", marginBottom: "1rem" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #c9a84c, #e63946)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "0.9rem" }}>{t.name[0]}</div>
                  <div>
                    <div style={{ color: "white", fontWeight: 700, fontSize: "0.88rem" }}>{t.name}</div>
                    <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem" }}>{t.city}, UK</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AREAS SERVED ─────────────────────────────────────────────────── */}
      <section style={{ background: "#0d0d20", padding: "3rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)", color: "white", fontWeight: 700, marginBottom: "0.5rem" }}>
              Zone Deservite din {city}
            </h2>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem" }}>
              Servim clienți din {city} și toate zonele înconjurătoare din {regionRo}.
            </p>
          </div>
          <div style={{ textAlign: "center" }}>
            {[city, region, ...nearbyAreasRo].map(area => (
              <span key={area} className="areas-chip">{area}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section style={{ background: "#0a0a1a", padding: "4rem 0" }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p style={{ color: "#c9a84c", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Întrebări Frecvente</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: "white", fontWeight: 700 }}>Răspunsuri la Întrebările Tale</h2>
          </div>
          <div>
            {FAQ_RO.map(faq => (
              <div key={faq.q} className="faq-item">
                <h3 style={{ color: "#c9a84c", fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>❓ {faq.q}</h3>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", lineHeight: 1.7, margin: 0 }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section style={{ background: "linear-gradient(135deg, #1a1a2e, #0d0d20)", borderTop: "1px solid rgba(201,168,76,0.2)", padding: "4rem 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <p style={{ color: "#c9a84c", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Nu Amâna — Acționează Acum</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", color: "white", fontWeight: 700, marginBottom: "1rem" }}>
            Contactează-ne Astăzi pentru o Consultație Gratuită în {city}
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", maxWidth: 560, margin: "0 auto 2rem", fontSize: "0.95rem" }}>
            Penalitățile HMRC cresc zilnic. Nu risca amenzi evitabile — echipa noastră vorbitoare de română din {city} este gata să te ajute chiar acum.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem" }}>
            <a href="tel:+447518075357" className="contabil-cta-primary" style={{ fontSize: "1rem", padding: "1rem 2rem" }}>
              📞 Sună 0751 807 5357
            </a>
            <a href={`https://wa.me/447518075357?text=Buna ziua! Sunt interesat de serviciile de contabilitate in ${city}.`} target="_blank" rel="noopener noreferrer" className="contabil-cta-wa" style={{ fontSize: "1rem", padding: "1rem 2rem" }}>
              WhatsApp în Română
            </a>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "transparent", color: "#c9a84c", border: "2px solid #c9a84c", padding: "1rem 2rem", borderRadius: "4px", fontWeight: 700, fontSize: "1rem", textDecoration: "none", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#c9a84c"; e.currentTarget.style.color = "#000"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#c9a84c"; }}>
              Solicită Ofertă →
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
