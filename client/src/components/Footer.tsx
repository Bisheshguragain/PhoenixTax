"use client";

/**
 * Footer — matches phoenixtax.manus.space exactly
 * - Dark navy #1a1a2e background
 * - Logo + tagline | Services links | Contact info
 * - Gold divider, copyright bar
 */
import Link from "next/link";
import Image from "next/image";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/106322544/eLqpbjXgNmpJfFuyCS5D6E/phoenix_logo_official_745130d9.png";
const FOOTER_LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/106322544/DDpMaLkhXkxiLohu.png";

const serviceLinks = [
  { label: "Accountancy Services", href: "/services/accountancy" },
  { label: "VAT Returns", href: "/services/vat-returns" },
  { label: "Payroll Services", href: "/services/payroll" },
  { label: "Pension Filing", href: "/services/pension-filing" },
  { label: "Pension Declaration", href: "/services/pension-declaration" },
  { label: "Self Assessment Tax Return", href: "/services/self-assessment" },
  { label: "Personal Tax Return", href: "/services/personal-tax-return" },
  { label: "HMRC Tax Enquiry Defence", href: "/services/hmrc-tax-enquiry-defence" },
  { label: "MTD ITSA Support", href: "/mtd-itsa" },
];

const knowledgeLinks = [
  { label: "Knowledge Hub", href: "/knowledge" },
  { label: "Companies House FAQs", href: "/knowledge/companies-house" },
  { label: "HMRC FAQs", href: "/knowledge/hmrc" },
  { label: "PAYE & Payroll FAQs", href: "/knowledge/hmrc/paye" },
  { label: "CIS Tax FAQs", href: "/knowledge/hmrc/cis" },
  { label: "Corporation Tax FAQs", href: "/knowledge/hmrc/corporation-tax" },
  { label: "Pension FAQs", href: "/knowledge/hmrc/pensions" },
  { label: "VAT FAQs", href: "/knowledge/vat" },
  { label: "Self Assessment FAQs", href: "/knowledge/self-assessment" },
  { label: "MTD ITSA Campaign", href: "/mtd-itsa" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#1a1a2e", color: "white" }}>
      {/* Main footer content */}
      <div className="container" style={{ paddingTop: "3rem", paddingBottom: "2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2.5rem" }}>
          
          {/* Column 1: Logo + About */}
          <div style={{ isolation: "isolate" }}>
            <Link href="/" style={{ textDecoration: "none" }}>
              <Image
                src={FOOTER_LOGO_URL}
                alt="Phoenix Tax Accountancy"
                width={300}
                height={120}
                sizes="(max-width: 640px) 240px, 300px"
                style={{ height: "120px", width: "300px", objectFit: "cover", objectPosition: "top", marginBottom: "1rem", maxWidth: "100%" }}
              />
            </Link>
            <p style={{ fontSize: "0.875rem", lineHeight: "1.7", color: "rgba(255,255,255,0.75)", marginBottom: "1.25rem" }}>
              Phoenix Tax Accountancy Ltd — expert tax specialists and accountants serving West London, Hounslow, Birmingham, Dudley and Wolverhampton. Romanian-speaking advisors available.
            </p>
            <a
              href="https://www.phoenixtaxaccountancy.co.uk"
              style={{ fontSize: "0.8rem", color: "#c9a84c", textDecoration: "none" }}
            >
              www.phoenixtaxaccountancy.co.uk
            </a>

            {/* Social Icons */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginTop: "1.25rem" }}>
              <p style={{ fontSize: "0.75rem", fontWeight: "700", color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em", textTransform: "uppercase", margin: 0, marginRight: "0.25rem" }}>Follow Us</p>

              {/* Facebook */}
              <a href="https://www.facebook.com/p/Viorica-Gabriela-Sferlea-100090446348957/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "38px", height: "38px", borderRadius: "9px", transition: "transform 0.18s ease", flexShrink: 0 }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px) scale(1.08)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}>
                <svg width="38" height="38" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="16" cy="16" r="16" fill="#1877F2"/>
                  <path d="M21.5 16H18v12h-4V16h-2.5v-4H14v-2.5C14 7.36 15.36 6 17.5 6H22v4h-3c-.55 0-1 .45-1 1V12h4l-.5 4z" fill="white"/>
                </svg>
              </a>

              {/* Instagram */}
              <a href="https://www.instagram.com/gabrielasferlea?igsh=MXdnNWdlNGMzeW81bA==" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "38px", height: "38px", borderRadius: "9px", transition: "transform 0.18s ease", flexShrink: 0 }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px) scale(1.08)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}>
                <svg width="38" height="38" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <radialGradient id="ig-footer" cx="30%" cy="107%" r="150%">
                      <stop offset="0%" stopColor="#fdf497"/>
                      <stop offset="5%" stopColor="#fdf497"/>
                      <stop offset="45%" stopColor="#fd5949"/>
                      <stop offset="60%" stopColor="#d6249f"/>
                      <stop offset="90%" stopColor="#285AEB"/>
                    </radialGradient>
                  </defs>
                  <rect width="32" height="32" rx="8" fill="url(#ig-footer)"/>
                  <rect x="6" y="6" width="20" height="20" rx="5" fill="none" stroke="white" strokeWidth="2"/>
                  <circle cx="16" cy="16" r="5" fill="none" stroke="white" strokeWidth="2"/>
                  <circle cx="22" cy="10" r="1.5" fill="white"/>
                </svg>
              </a>

              {/* TikTok */}
              <a href="https://www.tiktok.com/@gabriela.sferlea?_r=1&_t=ZN-94sHOlQrST9" target="_blank" rel="noopener noreferrer" aria-label="TikTok"
                style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "38px", height: "38px", borderRadius: "9px", transition: "transform 0.18s ease", flexShrink: 0 }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px) scale(1.08)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}>
                <svg width="38" height="38" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                  <rect width="32" height="32" rx="8" fill="#010101"/>
                  <path d="M21.5 7h-2.8a5.2 5.2 0 0 1-1 2.8 5.2 5.2 0 0 1-2.8 1.4v2.8c.9-.1 1.8-.4 2.6-.9v6.4a4.5 4.5 0 1 1-3.2-4.3V12a7.3 7.3 0 1 0 5.2 7v-8.7A8.5 8.5 0 0 0 24 11.5V8.8A5.5 5.5 0 0 1 21.5 7z" fill="#EE1D52"/>
                  <path d="M20.5 6h-2.8a5.2 5.2 0 0 1-1 2.8 5.2 5.2 0 0 1-2.8 1.4v2.8c.9-.1 1.8-.4 2.6-.9v6.4a4.5 4.5 0 1 1-3.2-4.3V11a7.3 7.3 0 1 0 5.2 7V9.3A8.5 8.5 0 0 0 23 10.5V7.8A5.5 5.5 0 0 1 20.5 6z" fill="white"/>
                  <path d="M19.5 6h-2.8a5.2 5.2 0 0 1-1 2.8 5.2 5.2 0 0 1-2.8 1.4v2.8c.9-.1 1.8-.4 2.6-.9v6.4a4.5 4.5 0 1 1-3.2-4.3V10a7.3 7.3 0 1 0 5.2 7V8.3A8.5 8.5 0 0 0 22 9.5V6.8A5.5 5.5 0 0 1 19.5 6z" fill="#69C9D0"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.12em", color: "#c9a84c", textTransform: "uppercase", marginBottom: "1.25rem" }}>
              SERVICES
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {serviceLinks.map((link) => (
                <li key={link.href} style={{ marginBottom: "0.6rem" }}>
                  <Link
                    href={link.href}
                    style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.75)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.75)")}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.12em", color: "#c9a84c", textTransform: "uppercase", marginBottom: "1.25rem" }}>
              KNOWLEDGE
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {knowledgeLinks.map((link) => (
                <li key={link.href} style={{ marginBottom: "0.6rem" }}>
                  <Link href={link.href} style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.75)", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")} onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.75)")}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.12em", color: "#c9a84c", textTransform: "uppercase", marginBottom: "1.25rem" }}>
              CONTACT US
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a href="mailto:info@phoenixtaxaccountancy.co.uk" style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "rgba(255,255,255,0.75)", textDecoration: "none" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                info@phoenixtaxaccountancy.co.uk
              </a>
              <a href="tel:+447518075357" style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "rgba(255,255,255,0.75)", textDecoration: "none" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.45 2 2 0 0 1 3.59 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.37a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z"/>
                </svg>
                0751 807 5357
              </a>
              <a
                href="https://wa.me/447518075357"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "rgba(255,255,255,0.75)", textDecoration: "none" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ color: "#25d366" }}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp: 0751 807 5357
              </a>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "0.875rem", color: "rgba(255,255,255,0.75)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: "2px", flexShrink: 0 }}>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Denning House, Suite 204<br />1A George Street<br />Wolverhampton, WV2 4DP</span>
              </div>
            </div>

            {/* Areas Served */}
            <div style={{ marginTop: "1.5rem" }}>
              <p style={{ fontSize: "0.75rem", fontWeight: "600", color: "#c9a84c", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>Areas Served</p>
              <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.6)", lineHeight: "1.6" }}>
                Hounslow · West London · Ealing · Southall · Hayes · Birmingham · Dudley · Wolverhampton · Walsall · West Midlands
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Gold divider */}
      <div style={{ borderTop: "1px solid rgba(201,168,76,0.25)" }} />

      {/* Bottom bar */}
      <div className="container" style={{ paddingTop: "1rem", paddingBottom: "1rem" }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)", margin: 0 }}>
            © {new Date().getFullYear()} Phoenix Tax Accountancy Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
            >
              Privacy Policy
            </Link>
            <span style={{ color: "rgba(255,255,255,0.2)" }}>|</span>
            <Link href="/terms" style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
            >
              Terms of Business
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
