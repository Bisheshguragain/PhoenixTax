"use client";

/**
 * SERVICES LISTING PAGE
 * SEO-optimised overview of all services
 */
import { useEffect } from "react";
import Link from "next/link";
import Layout from "@/components/Layout";

const services = [
  {
    icon: "📊", title: "Accountancy Services", href: "/services/accountancy",
    desc: "Annual accounts, bookkeeping, cloud accounting and management reports for sole traders, partnerships and limited companies in West London and West Midlands.",
    keywords: ["accountant Hounslow", "accountant Birmingham", "small business accountant"],
    badge: "Most Popular",
  },
  {
    icon: "🧾", title: "VAT Returns", href: "/services/vat-returns",
    desc: "MTD-compliant VAT return filing, VAT registration, deregistration, flat rate and margin scheme advice for businesses across the UK.",
    keywords: ["VAT returns Hounslow", "MTD VAT", "VAT accountant Birmingham"],
    badge: "",
  },
  {
    icon: "💼", title: "Payroll Services", href: "/services/payroll",
    desc: "Reliable PAYE payroll processing, RTI submissions, CIS payroll and pension auto-enrolment for businesses of all sizes.",
    keywords: ["payroll services Birmingham", "CIS payroll Wolverhampton", "PAYE payroll"],
    badge: "",
  },
  {
    icon: "🏦", title: "Pension Filing", href: "/services/pension-filing",
    desc: "Workplace pension setup, auto-enrolment compliance and ongoing pension filing to keep you compliant with The Pensions Regulator.",
    keywords: ["pension auto-enrolment", "workplace pension Birmingham", "NEST pension setup"],
    badge: "",
  },
  {
    icon: "📋", title: "Pension Declaration", href: "/services/pension-declaration",
    desc: "Statutory triennial re-enrolment and re-declaration of compliance with The Pensions Regulator — handled completely for you.",
    keywords: ["pension re-declaration", "re-enrolment compliance", "TPR declaration"],
    badge: "",
  },
  {
    icon: "📝", title: "Self Assessment Tax Return", href: "/services/self-assessment",
    desc: "Stress-free self assessment filing for sole traders, self-employed, landlords, CIS contractors and higher earners. Maximise your refund.",
    keywords: ["self assessment Hounslow", "self assessment Birmingham", "sole trader tax return"],
    badge: "31 Jan Deadline",
  },
  {
    icon: "👤", title: "Personal Tax Return", href: "/services/personal-tax-return",
    desc: "Personal income tax returns for employees, company directors, investors and individuals with multiple income sources.",
    keywords: ["personal tax return Birmingham", "director tax return", "higher earner tax return"],
    badge: "",
  },
  {
    icon: "🛡️", title: "HMRC Tax Enquiry Defence", href: "/services/hmrc-tax-enquiry-defence",
    desc: "Expert representation during HMRC investigations, compliance checks, COP9 enquiries and penalty negotiations. Urgent help available.",
    keywords: ["HMRC enquiry defence", "tax investigation Birmingham", "COP9 investigation"],
    badge: "Urgent Help",
  },
];

export default function ServicesPage() {
  useEffect(() => {
    document.title = "All Accountancy & Tax Services | Phoenix Tax Accountancy — Hounslow, Birmingham, Wolverhampton";
    const desc = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (desc) desc.content = "Complete range of accountancy and tax services from Phoenix Tax Accountancy — self assessment, VAT, payroll, pension filing, HMRC enquiry defence and more. Serving Hounslow, West London, Birmingham, Dudley and Wolverhampton.";
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section style={{ backgroundColor: "#1a1a2e", padding: "3.5rem 0" }}>
        <div className="container">
          <nav className="breadcrumb" style={{ marginBottom: "1.25rem" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>Home</Link>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
            <span style={{ color: "#c9a84c" }}>Services</span>
          </nav>
          <h1 style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", fontWeight: "800", color: "white", fontFamily: "'Playfair Display', serif", marginBottom: "1rem" }}>
            Our Accountancy &amp; Tax Services
          </h1>
          <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.75)", maxWidth: "650px", lineHeight: "1.7" }}>
            Phoenix Tax Accountancy provides a complete range of accountancy, tax and payroll services for individuals and businesses across Hounslow, West London, Birmingham, Dudley and Wolverhampton. Romanian-speaking advisors available.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-light" style={{ padding: "5rem 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.75rem" }}>
            {services.map((svc) => (
              <div key={svc.href} className="service-card" style={{ position: "relative", display: "flex", flexDirection: "column" }}>
                {svc.badge && (
                  <span style={{ position: "absolute", top: "1rem", right: "1rem", backgroundColor: svc.badge === "Urgent Help" ? "#d63031" : svc.badge === "31 Jan Deadline" ? "#e67e22" : "#1a1a2e", color: "white", fontSize: "0.75rem", fontWeight: "700", padding: "0.2rem 0.6rem", borderRadius: "20px", letterSpacing: "0.06em" }}>
                    {svc.badge}
                  </span>
                )}
                <div style={{ fontSize: "2.25rem", marginBottom: "1rem" }}>{svc.icon}</div>
                <h2 style={{ fontSize: "1.15rem", fontWeight: "700", color: "#1a1a2e", marginBottom: "0.75rem" }}>{svc.title}</h2>
                <p style={{ fontSize: "0.875rem", color: "#555", lineHeight: "1.65", marginBottom: "1rem", flex: 1 }}>{svc.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem", marginBottom: "1.25rem" }}>
                  {svc.keywords.map((kw) => (
                    <span key={kw} style={{ fontSize: "0.7rem", backgroundColor: "#f0f0f0", color: "#666", padding: "0.2rem 0.5rem", borderRadius: "4px" }}>{kw}</span>
                  ))}
                </div>
                <Link
                  href={svc.href}
                  className="btn-phoenix-red"
                  style={{ textDecoration: "none", alignSelf: "flex-start" }}
                >
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#d63031", padding: "3.5rem 0", textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: "800", color: "white", fontFamily: "'Playfair Display', serif", marginBottom: "0.875rem" }}>
            Not Sure Which Service You Need?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "1.75rem", fontSize: "0.95rem" }}>
            Call us or WhatsApp us for a free consultation. We'll assess your situation and recommend the right service.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem", justifyContent: "center" }}>
            <Link href="/contact" className="btn-phoenix-outline" style={{ textDecoration: "none" }}>Get Free Quote →</Link>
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
