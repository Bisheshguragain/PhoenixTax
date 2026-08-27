import type { Metadata } from "next";
import Layout from "@/components/Layout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read Phoenix Tax Accountancy's privacy policy for website enquiries, personal data, contact information and how we handle client communications.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <Layout>
      <section className="section-light" style={{ padding: "4rem 0" }}>
        <article className="container" style={{ maxWidth: "880px" }}>
          <p style={{ color: "#d63031", fontWeight: 800, letterSpacing: "0.08em", fontSize: "0.78rem", marginBottom: "0.75rem" }}>LEGAL INFORMATION</p>
          <h1 style={{ color: "#1a1a2e", fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "1.5rem" }}>Privacy Policy</h1>
          <div style={{ background: "white", padding: "clamp(1.5rem, 4vw, 3rem)", borderRadius: "12px", lineHeight: 1.8, color: "#444", boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
            <p>Phoenix Tax Accountancy Ltd uses the details you provide through our website solely to respond to your enquiry, discuss our services, and meet our professional or legal obligations. We do not sell your personal data.</p>
            <h2 style={{ color: "#1a1a2e", marginTop: "2rem" }}>Information we collect</h2>
            <p>When you submit an enquiry, we may collect your name, email address, telephone number, selected service and message. This information is sent securely through our enquiry provider and is used only by authorised members of our team.</p>
            <h2 style={{ color: "#1a1a2e", marginTop: "2rem" }}>Your rights</h2>
            <p>You may ask us for access to, correction of, or deletion of your personal information, subject to legal record-keeping requirements. To make a request, email <a href="mailto:info@phoenixtaxaccountancy.co.uk">info@phoenixtaxaccountancy.co.uk</a>.</p>
            <p style={{ marginTop: "2rem", fontSize: "0.9rem" }}>Last updated: 26 August 2026.</p>
          </div>
        </article>
      </section>
    </Layout>
  );
}
