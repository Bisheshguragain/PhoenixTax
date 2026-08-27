import Link from "next/link";
import Image from "next/image";

/**
 * Navigation is deliberately native-first on mobile. The <details>/<summary>
 * pattern keeps opening, closing and links working even before Next.js hydrates
 * or when the site is served purely from its exported static files.
 */
const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/106322544/eLqpbjXgNmpJfFuyCS5D6E/phoenix_logo_official_745130d9.png";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "SERVICES", href: "/services" },
  { label: "KNOWLEDGE", href: "/knowledge" },
  { label: "MTD ITSA", href: "/mtd-itsa" },
  { label: "HMRC ENQUIRY", href: "/services/hmrc-tax-enquiry-defence" },
  { label: "CONTACT", href: "/contact" },
];

const WA_ICON = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

function NavLinks({ mobile = false }: { mobile?: boolean }) {
  return <>{navLinks.map((link) => <Link key={link.href} href={link.href} className={mobile ? "native-mobile-link" : "nav-link"}>{link.label}</Link>)}</>;
}

export default function Navbar() {
  return (
    <>
      <style>{`
        .nav-link { color: rgba(255,255,255,0.85); text-decoration: none; font-size: 0.78rem; font-weight: 600; letter-spacing: 0.06em; transition: color 0.2s; font-family: 'Inter', sans-serif; padding: 0.25rem 0; }
        .nav-link:hover { color: #c9a84c; }
        .nav-logo { height: 108px; width: auto; object-fit: contain; max-width: 280px; }
        .nav-accepting { display: inline-flex; align-items: center; gap: 0.35rem; background: rgba(37,211,102,0.12); color: #25d366; border: 1px solid rgba(37,211,102,0.35); border-radius: 20px; padding: 0.25rem 0.75rem; font-size: 0.75rem; font-weight: 700; white-space: nowrap; }
        .native-mobile-details, .native-mobile-menu { display: none; }
        @media (max-width: 1023px) {
          .nav-logo { height: 72px; max-width: 220px; }
          .nav-desktop-links, .nav-desktop-ctas { display: none !important; }
          .native-mobile-details { display: block; }
          .native-mobile-summary { display: flex; flex-direction: column; justify-content: center; gap: 5px; width: 52px; height: 52px; padding: 12px; box-sizing: border-box; background: transparent; border: 0; cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent; list-style: none; position: relative; z-index: 1301; }
          .native-mobile-summary::-webkit-details-marker { display: none; }
          .native-mobile-summary span { display: block; width: 27px; height: 2px; background: #fff; border-radius: 2px; transition: transform 0.2s ease, opacity 0.2s ease; }
          .native-mobile-details[open] .native-mobile-summary { position: fixed; top: 0.75rem; right: 0.75rem; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.25); border-radius: 8px; }
          .native-mobile-details[open] .native-mobile-summary span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
          .native-mobile-details[open] .native-mobile-summary span:nth-child(2) { opacity: 0; }
          .native-mobile-details[open] .native-mobile-summary span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }
          .native-mobile-details[open] .native-mobile-menu { display: block; position: fixed; inset: 0; z-index: 1300; overflow-y: auto; background: #000; overscroll-behavior: contain; }
          .native-mobile-content { padding: 1.5rem 1.5rem 2.25rem; }
          .native-mobile-top { padding-right: 4.25rem; margin-bottom: 1.5rem; }
          .native-mobile-link { display: block; padding: 1rem 0; color: rgba(255,255,255,0.92); text-decoration: none; font-size: 1.1rem; font-weight: 700; letter-spacing: 0.06em; border-bottom: 1px solid rgba(255,255,255,0.09); touch-action: manipulation; }
          .native-mobile-link:active { color: #c9a84c; }
        }
        @media (max-width: 480px) {
          .nav-logo { height: 91px; max-width: 240px; }
          .nav-accepting { font-size: 0.75rem; padding: 0.2rem 0.55rem; }
        }
      `}</style>

      <nav style={{ backgroundColor: "#000", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 20px rgba(0,0,0,0.4)" }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "0.5rem", paddingBottom: "0.5rem", gap: "1rem" }}>
            <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
              <Image src={LOGO_URL} alt="Phoenix Tax Accountancy" width={270} height={108} sizes="(max-width: 480px) 228px, (max-width: 1023px) 220px, 280px" className="nav-logo" priority />
            </Link>
            <div className="nav-desktop-links" style={{ display: "flex", alignItems: "center", gap: "1.15rem" }}>
              <span className="nav-accepting"><span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#25d366", display: "inline-block" }} />Accepting New Clients</span>
              <NavLinks />
            </div>
            <div className="nav-desktop-ctas" style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
              <Link href="/contact" className="btn-phoenix-red" style={{ textDecoration: "none", fontSize: "0.82rem", padding: "0.6rem 1.25rem" }}>Free Quote →</Link>
              <a href="https://wa.me/447518075357?text=Hello%2C%20I%20would%20like%20a%20free%20consultation%20from%20Phoenix%20Tax%20Accountancy" target="_blank" rel="noopener noreferrer" className="btn-phoenix-green" style={{ textDecoration: "none", fontSize: "0.82rem", padding: "0.6rem 1.25rem" }}>{WA_ICON} WhatsApp Us</a>
            </div>
            <details className="native-mobile-details">
              <summary className="native-mobile-summary" aria-label="Open or close menu"><span /><span /><span /></summary>
              <div className="native-mobile-menu">
                <div className="native-mobile-content">
                  <div className="native-mobile-top">
                    <Image src={LOGO_URL} alt="Phoenix Tax Accountancy" width={150} height={60} sizes="150px" style={{ width: "150px", height: "60px", objectFit: "contain" }} />
                    <div style={{ marginTop: "1rem" }}><span className="nav-accepting"><span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#25d366", display: "inline-block" }} />Accepting New Clients</span></div>
                  </div>
                  <nav aria-label="Mobile navigation" style={{ display: "flex", flexDirection: "column", marginBottom: "2rem" }}><NavLinks mobile /></nav>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                    <Link href="/contact" className="btn-phoenix-red" style={{ textDecoration: "none", justifyContent: "center", padding: "1rem", fontSize: "1rem", fontWeight: 800 }}>Get a Free Quote →</Link>
                    <a href="https://wa.me/447518075357?text=Hello%2C%20I%20would%20like%20a%20free%20consultation%20from%20Phoenix%20Tax%20Accountancy" target="_blank" rel="noopener noreferrer" className="btn-phoenix-green" style={{ textDecoration: "none", justifyContent: "center", padding: "1rem", fontSize: "1rem", fontWeight: 800 }}>{WA_ICON} WhatsApp Us Now</a>
                    <a href="tel:+447518075357" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", color: "#c9a84c", fontWeight: 700, fontSize: "1rem", textDecoration: "none", padding: "0.75rem" }}>📞 0751 807 5357</a>
                  </div>
                  <div style={{ marginTop: "2rem", padding: "1rem", backgroundColor: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "8px" }}><p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.82rem", margin: 0, lineHeight: 1.6 }}>🇷🇴 <strong style={{ color: "#c9a84c" }}>Vorbim română</strong> — Romanian-speaking advisors available for all services.</p></div>
                </div>
              </div>
            </details>
          </div>
        </div>
      </nav>
    </>
  );
}
