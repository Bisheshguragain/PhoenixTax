import type { Metadata } from "next";
import Layout from "@/components/Layout";

export const metadata: Metadata = {
  title: "Terms of Business",
  description: "Read Phoenix Tax Accountancy's terms of business for website enquiries, professional accountancy services, engagement scope, fees and client responsibilities.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <Layout>
      <section className="section-light" style={{ padding: "4rem 0" }}>
        <article className="container" style={{ maxWidth: "880px" }}>
          <p style={{ color: "#d63031", fontWeight: 800, letterSpacing: "0.08em", fontSize: "0.78rem", marginBottom: "0.75rem" }}>LEGAL INFORMATION</p>
          <h1 style={{ color: "#1a1a2e", fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "1.5rem" }}>Terms of Business</h1>
          <div style={{ background: "white", padding: "clamp(1.5rem, 4vw, 3rem)", borderRadius: "12px", lineHeight: 1.8, color: "#444", boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
            <p>Website enquiries do not create an accountant-client relationship. Our services begin only after we have agreed the scope of work, fees and engagement terms with you in writing.</p>
            <h2 style={{ color: "#1a1a2e", marginTop: "2rem" }}>Quotes and fees</h2>
            <p>Any estimate given through the website is indicative until we review your circumstances. A fixed fee or billing basis will be confirmed in the engagement terms before work begins.</p>
            <h2 style={{ color: "#1a1a2e", marginTop: "2rem" }}>Your responsibilities</h2>
            <p>You are responsible for ensuring that the information and documents you provide are complete and accurate, and for meeting your own filing and payment deadlines unless we expressly agree otherwise in writing.</p>
            <h2 style={{ color: "#1a1a2e", marginTop: "2rem" }}>Contact</h2>
            <p>For questions about these terms, contact <a href="mailto:info@phoenixtaxaccountancy.co.uk">info@phoenixtaxaccountancy.co.uk</a> or call <a href="tel:+447518075357">0751 807 5357</a>.</p>
            <p style={{ marginTop: "2rem", fontSize: "0.9rem" }}>Last updated: 26 August 2026.</p>
          </div>
        </article>
      </section>
    </Layout>
  );
}
