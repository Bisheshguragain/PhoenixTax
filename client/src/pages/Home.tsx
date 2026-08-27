"use client";

/**
 * HOME PAGE — Phoenix Tax Accountancy
 * Design: matches phoenixtax.manus.space exactly
 * SEO: full metadata, schema, keyword-rich content
 * Targets: Hounslow, West London, Birmingham, Dudley, Wolverhampton, Romanian clients
 */
import { useState } from "react";
import Link from "next/link";
import Layout from "@/components/Layout";
import EnquiryForm from "@/components/EnquiryForm";
import { useDynamicSEO } from "@/hooks/useDynamicSEO";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/106322544/eLqpbjXgNmpJfFuyCS5D6E/phoenix_logo_official_745130d9.png";

const services = [
  { icon: "📊", title: "Accountancy Services", desc: "Annual accounts, bookkeeping, cloud accounting and management reports for sole traders, partnerships and limited companies.", href: "/services/accountancy", badge: "Most Popular" },
  { icon: "🧾", title: "VAT Returns", desc: "Accurate MTD-compliant VAT return filing, VAT registration, deregistration, flat rate and margin scheme advice.", href: "/services/vat-returns", badge: "" },
  { icon: "💼", title: "Payroll Services", desc: "Reliable PAYE payroll processing, RTI submissions, CIS payroll and pension auto-enrolment for your team.", href: "/services/payroll", badge: "" },
  { icon: "🏦", title: "Pension Filing", desc: "Workplace pension setup, auto-enrolment compliance and ongoing pension filing for small businesses.", href: "/services/pension-filing", badge: "" },
  { icon: "📋", title: "Pension Declaration", desc: "Statutory re-enrolment and re-declaration of compliance with The Pensions Regulator — handled for you.", href: "/services/pension-declaration", badge: "" },
  { icon: "📝", title: "Self Assessment Tax Return", desc: "Stress-free self assessment filing for the self-employed, landlords, sole traders and higher earners.", href: "/services/self-assessment", badge: "Deadline Alert" },
  { icon: "👤", title: "Personal Tax Return", desc: "Personal income tax returns for employees, directors, investors and individuals with multiple income sources.", href: "/services/personal-tax-return", badge: "" },
  { icon: "🛡️", title: "HMRC Tax Enquiry Defence", desc: "Expert representation during HMRC investigations, compliance checks and tax enquiries. We stand between you and HMRC.", href: "/services/hmrc-tax-enquiry-defence", badge: "Urgent Help" },
];

const testimonials = [
  { name: "Adrian M.", role: "CIS Contractor, Construction", text: "Thank you very much for assisting in my tax enquiry. You saved me a lot — in fact, more than I expected. Highly recommend Phoenix Tax!", initials: "AM" },
  { name: "Oana P.", role: "Self-Employed, West London", text: "I'm so happy with the service in preparing my tax return and helping me file it to HMRC. Really appreciate your help. Mulțumesc frumos!", initials: "OP" },
  { name: "Lucian D.", role: "CIS Sub-Contractor, Birmingham", text: "Thank you for assisting in preparing my tax return and resolving my problem in no time! Your efficient services and customer care are second to none!", initials: "LD" },
  { name: "Maria C.", role: "Sole Trader, Hounslow", text: "Best accountants I've used. They explained everything clearly in Romanian too, which made it so much easier. Very professional team.", initials: "MC" },
];

const faqs = [
  { q: "Who needs to file a Self Assessment tax return in the UK?", a: "You must file a Self Assessment if you are self-employed, a sole trader, a company director, a landlord, or if you earn over £100,000. If you have untaxed income from savings, investments, or foreign income, you may also need to file. Phoenix Tax Accountancy can assess your situation for free." },
  { q: "How much does it cost to file a Self Assessment tax return?", a: "Our self assessment tax return service starts from £150 for straightforward returns. Fees depend on complexity, turnover and the number of income sources. We offer fixed, transparent pricing with no hidden charges. Contact us for a free quote." },
  { q: "Do you offer services in Romanian? / Oferiți servicii în limba română?", a: "Da! Phoenix Tax Accountancy oferă servicii complete de contabilitate în limba română. Suntem specializați în ajutorarea clienților români din Londra, Birmingham, Wolverhampton și întreaga Anglie. Contactați-ne astăzi pentru o consultație gratuită." },
  { q: "What areas do you cover?", a: "We serve clients across West London (Hounslow, Ealing, Southall, Hayes, Uxbridge), Birmingham, Dudley, Wolverhampton, Walsall and the wider West Midlands. We also work with clients remotely across the UK." },
  { q: "What is HMRC Tax Enquiry Defence?", a: "If HMRC opens an investigation into your tax affairs, our experts will represent you throughout the process. We handle full enquiries, aspect enquiries, compliance checks, COP9 investigations and penalty negotiations — protecting your interests at every stage." },
  { q: "What is the Self Assessment deadline?", a: "The online Self Assessment deadline is 31 January each year for the previous tax year. Paper returns must be filed by 31 October. Missing the deadline results in an automatic £100 penalty, with further charges for continued delays. Contact us now to avoid penalties." },
  { q: "Can you help with late or unfiled tax returns?", a: "Yes. We specialise in catching up on multiple years of missed tax returns. We will calculate what you owe, minimise penalties where possible, and bring your tax affairs fully up to date with HMRC." },
  { q: "How do I get started with Phoenix Tax Accountancy?", a: "Simply fill in the enquiry form on this page, call us on 0751 807 5357, or WhatsApp us. We offer a free initial consultation with no obligation. We'll review your situation and provide clear, honest advice." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button className="faq-question" onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && <div className="faq-answer">{a}</div>}
    </div>
  );
}

export default function Home() {
  const geo = useDynamicSEO({
    baseTitle: "Expert Tax & Accountancy Services",
    baseDescription: "Phoenix Tax Accountancy — qualified accountants providing self assessment, VAT returns, payroll, pension filing and HMRC enquiry defence.",
    serviceKeyword: "accountant",
  });

  const locationLabel = geo.loading ? "West London" : geo.displayLocation;

  return (
    <Layout>
      {/* ── HERO SECTION ── */}
      <section
        style={{
          backgroundColor: "#1e3a5f",
          backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(214,48,49,0.10) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.08) 0%, transparent 50%)",
          paddingTop: "4rem",
          paddingBottom: "4rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div className="container">
          <style>{`
            .home-hero-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
            @media (max-width: 900px) { .home-hero-grid { grid-template-columns: 1fr; gap: 2rem; } }
            @keyframes blink-dot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.2; transform: scale(0.7); } }
            .home-hero-form-wrap { width: 100%; min-width: 0; overflow: hidden; }
          `}</style>
          <div className="home-hero-grid">
            {/* Left: Hero copy */}
            <div>
              {/* Badges row */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.625rem", marginBottom: "1.5rem", alignItems: "center" }}>
                <div className="urgency-badge">
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#d63031", display: "inline-block" }} />
                  Accountants in {locationLabel} &amp; Surrounding Areas
                </div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "rgba(37,211,102,0.12)", color: "#25d366", border: "1px solid rgba(37,211,102,0.35)", borderRadius: "20px", padding: "0.3rem 0.875rem", fontSize: "0.78rem", fontWeight: "700" }}>
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#25d366", display: "inline-block", animation: "blink-dot 1.2s ease-in-out infinite" }} />
                  Accepting New Clients
                </div>
              </div>
              <style>{`@keyframes blink-dot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.2; transform: scale(0.7); } }`}</style>

              <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: "800", color: "white", lineHeight: "1.15", marginBottom: "1.25rem", fontFamily: "'Playfair Display', serif" }}>
                Expert Tax &amp; Accountancy Services —{" "}
                <span style={{ color: "#d63031" }}>Without the Stress</span>
              </h1>

              <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.78)", lineHeight: "1.7", marginBottom: "1.75rem" }}>
                Phoenix Tax Accountancy Ltd — qualified accountants serving {locationLabel}, West London, Birmingham, Dudley and Wolverhampton. Self assessment, VAT, payroll, pension filing and HMRC enquiry defence. <strong style={{ color: "#c9a84c" }}>Romanian-speaking advisors available.</strong>
              </p>

              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {[
                  "Avoid HMRC penalties with accurate, on-time filing",
                  "Fixed transparent pricing — no hidden fees",
                  "Romanian-speaking advisors (Vorbim română)",
                  "Serving Hounslow, Birmingham, Wolverhampton & beyond",
                  "Free initial consultation — no obligation",
                ].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", fontSize: "0.9rem", color: "rgba(255,255,255,0.82)" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#25d366" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: "2px" }}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem", alignItems: "center" }}>
                <Link href="/contact" className="btn-phoenix-red" style={{ textDecoration: "none", padding: "0.875rem 2rem", fontSize: "0.95rem" }}>
                  Get My Free Quote →
                </Link>
                <a
                  href="https://wa.me/447518075357?text=Hello%2C%20I%20would%20like%20a%20free%20consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-phoenix-green"
                  style={{ textDecoration: "none", padding: "0.875rem 1.5rem", fontSize: "0.95rem" }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp Us
                </a>
              </div>

              <div style={{ display: "flex", gap: "1.5rem", marginTop: "1.75rem", flexWrap: "wrap" }}>
                {["HMRC Compliant", "Secure & Confidential", "UK-Based Accountants"].map((badge) => (
                  <div key={badge} style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.78rem", color: "rgba(255,255,255,0.55)" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2.5">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    {badge}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Enquiry Form */}
            <div className="home-hero-form-wrap">
              <EnquiryForm
                serviceTitle="Get Started Today"
                urgencyMessage="HMRC deadlines approaching — don't risk a penalty. Get expert help today."
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SPECIALISMS STRIP ── */}
      <section style={{ backgroundColor: "#d63031", padding: "1rem 0" }}>
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem 1.5rem", justifyContent: "center" }}>
            <span style={{ fontSize: "0.8rem", fontWeight: "700", color: "rgba(255,255,255,0.9)", letterSpacing: "0.06em" }}>WE SPECIALISE IN:</span>
            {["🏗️ Construction / CIS", "🏠 Landlords", "💼 Limited Companies", "🛒 Sole Traders", "👤 Self-Employed", "🌍 Romanian Clients", "🏢 Small Businesses", "📊 Startups"].map((item) => (
              <span key={item} style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.9)", fontWeight: "500" }}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="section-light" style={{ padding: "5rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.15em", color: "#d63031", textTransform: "uppercase", marginBottom: "0.75rem" }}>OUR SERVICES</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: "800", color: "#1a1a2e", fontFamily: "'Playfair Display', serif", marginBottom: "1rem" }}>
              Complete Accountancy &amp; Tax Services
            </h2>
            <p style={{ fontSize: "1rem", color: "#555", maxWidth: "600px", margin: "0 auto", lineHeight: "1.7" }}>
              From self assessment and VAT returns to payroll, pension filing and HMRC enquiry defence — we handle everything so you can focus on what matters.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {services.map((svc) => (
              <div key={svc.href} className="service-card" style={{ position: "relative" }}>
                {svc.badge && (
                  <span style={{ position: "absolute", top: "1rem", right: "1rem", backgroundColor: svc.badge === "Urgent Help" ? "#d63031" : svc.badge === "Deadline Alert" ? "#e67e22" : "#1a1a2e", color: "white", fontSize: "0.75rem", fontWeight: "700", padding: "0.2rem 0.6rem", borderRadius: "20px", letterSpacing: "0.06em" }}>
                    {svc.badge}
                  </span>
                )}
                <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{svc.icon}</div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#1a1a2e", marginBottom: "0.75rem" }}>{svc.title}</h3>
                <p style={{ fontSize: "0.875rem", color: "#555", lineHeight: "1.65", marginBottom: "1.25rem" }}>{svc.desc}</p>
                <Link
                  href={svc.href}
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", fontSize: "0.85rem", fontWeight: "700", color: "#d63031", textDecoration: "none" }}
                  onMouseEnter={(e) => (e.currentTarget.style.gap = "0.625rem")}
                  onMouseLeave={(e) => (e.currentTarget.style.gap = "0.375rem")}
                >
                  Learn More
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section style={{ backgroundColor: "#1a1a2e", padding: "5rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.15em", color: "#c9a84c", textTransform: "uppercase", marginBottom: "0.75rem" }}>WHY CHOOSE US</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: "800", color: "white", fontFamily: "'Playfair Display', serif" }}>
              Why Phoenix Tax Accountancy?
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2rem" }}>
            {[
              { icon: "🏆", title: "UK-Based Qualified Accountants", desc: "Fully qualified team with deep knowledge of HMRC requirements and UK tax law." },
              { icon: "🌍", title: "Romanian-Speaking Advisors", desc: "Vorbim română — we serve the Romanian community across the UK with full accountancy support." },
              { icon: "⚡", title: "Fast Turnaround", desc: "We work efficiently to meet your deadlines, even for last-minute submissions and catch-up returns." },
              { icon: "🔒", title: "Secure & Confidential", desc: "Your data is handled securely with strict adherence to GDPR and data protection regulations." },
              { icon: "💰", title: "Fixed Transparent Pricing", desc: "No hidden fees. We agree a fixed price upfront so you always know exactly what you'll pay." },

            ].map((item) => (
              <div key={item.title} style={{ textAlign: "center", padding: "1.5rem 1rem" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{item.icon}</div>
                <h3 style={{ fontSize: "1rem", fontWeight: "700", color: "white", marginBottom: "0.625rem" }}>{item.title}</h3>
                <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.65)", lineHeight: "1.6" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section style={{ backgroundColor: "#d63031", padding: "2.5rem 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "1.5rem", textAlign: "center" }}>
            {[
              { number: "500+", label: "Clients Served" },
              { number: "10+", label: "Years Experience" },
              { number: "100%", label: "HMRC Compliant" },
              { number: "£0", label: "Hidden Fees" },
            ].map((stat) => (
              <div key={stat.label}>
                <div style={{ fontSize: "2.25rem", fontWeight: "800", color: "white", fontFamily: "'Playfair Display', serif" }}>{stat.number}</div>
                <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.8)", fontWeight: "600", marginTop: "0.25rem" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section-light" style={{ padding: "5rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.15em", color: "#d63031", textTransform: "uppercase", marginBottom: "0.75rem" }}>CLIENT REVIEWS</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: "800", color: "#1a1a2e", fontFamily: "'Playfair Display', serif" }}>
              What Our Clients Say
            </h2>
            <p style={{ color: "#777", fontSize: "0.9rem", marginTop: "0.5rem" }}>Trusted by clients across West London, Birmingham and Wolverhampton</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {testimonials.map((t) => (
              <div key={t.name} style={{ backgroundColor: "white", borderRadius: "10px", padding: "1.75rem", boxShadow: "0 2px 20px rgba(0,0,0,0.07)", borderLeft: "4px solid #d63031" }}>
                <div style={{ display: "flex", gap: "0.25rem", marginBottom: "1rem" }}>
                  {[1,2,3,4,5].map((s) => <span key={s} style={{ color: "#c9a84c", fontSize: "1rem" }}>★</span>)}
                </div>
                <p style={{ fontSize: "0.9rem", color: "#444", lineHeight: "1.7", marginBottom: "1.25rem", fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{ width: "38px", height: "38px", borderRadius: "50%", backgroundColor: "#1a1a2e", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: "700", flexShrink: 0 }}>
                    {t.initials}
                  </div>
                  <div>
                    <div style={{ fontWeight: "700", fontSize: "0.875rem", color: "#1a1a2e" }}>{t.name}</div>
                    <div style={{ fontSize: "0.78rem", color: "#888" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AREAS SERVED ── */}
      <section className="section-white" style={{ padding: "4rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.15em", color: "#d63031", textTransform: "uppercase", marginBottom: "0.75rem" }}>AREAS WE SERVE</p>
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: "800", color: "#1a1a2e", fontFamily: "'Playfair Display', serif" }}>
              Local Accountants Near You
            </h2>
            <p style={{ color: "#666", fontSize: "0.9rem", maxWidth: "550px", margin: "0.75rem auto 0", lineHeight: "1.7" }}>
              We serve clients across West London and the West Midlands — in person and remotely throughout the UK.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
            {["Hounslow", "West London", "Ealing", "Southall", "Hayes", "Uxbridge", "Slough", "Birmingham", "Dudley", "Wolverhampton", "Walsall", "West Midlands", "Coventry", "Sandwell"].map((area) => (
              <span key={area} style={{ backgroundColor: "#f8f9fa", border: "1.5px solid #e9ecef", borderRadius: "20px", padding: "0.4rem 1rem", fontSize: "0.85rem", fontWeight: "600", color: "#1a1a2e" }}>
                📍 {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section-light" style={{ padding: "5rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.15em", color: "#d63031", textTransform: "uppercase", marginBottom: "0.75rem" }}>COMMON QUESTIONS</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: "800", color: "#1a1a2e", fontFamily: "'Playfair Display', serif" }}>
              Frequently Asked Questions
            </h2>
          </div>
          <div style={{ maxWidth: "780px", margin: "0 auto" }}>
            {faqs.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section style={{ backgroundColor: "#d63031", padding: "4rem 0", textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: "800", color: "white", fontFamily: "'Playfair Display', serif", marginBottom: "1rem" }}>
            Ready to Sort Your Tax Affairs?
          </h2>
          <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.88)", marginBottom: "2rem", maxWidth: "560px", margin: "0 auto 2rem", lineHeight: "1.7" }}>
            Get started with a free consultation from our qualified UK accountants. No obligation, no pressure. Romanian-speaking advisors available.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
            <Link href="/contact" className="btn-phoenix-outline" style={{ textDecoration: "none", padding: "0.875rem 2rem", fontSize: "0.95rem" }}>
              Fill Out Form →
            </Link>
            <a href="tel:+447518075357" className="btn-phoenix-outline" style={{ textDecoration: "none", padding: "0.875rem 2rem", fontSize: "0.95rem" }}>
              📞 Call: 0751 807 5357
            </a>
            <a href="https://wa.me/447518075357" target="_blank" rel="noopener noreferrer" className="btn-phoenix-green" style={{ textDecoration: "none", padding: "0.875rem 2rem", fontSize: "0.95rem" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp Us
            </a>
          </div>
          <p style={{ marginTop: "1.25rem", fontSize: "0.85rem", color: "rgba(255,255,255,0.7)" }}>
            Or email us at <a href="mailto:info@phoenixtaxaccountancy.co.uk" style={{ color: "white", fontWeight: "600" }}>info@phoenixtaxaccountancy.co.uk</a>
          </p>
        </div>
      </section>
    </Layout>
  );
}
