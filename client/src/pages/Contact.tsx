"use client";

/**
 * CONTACT PAGE — Phoenix Tax Accountancy
 * EmailJS: service_s79ig28 / template_yxezmhs
 * Fully responsive — mobile-first layout
 */
import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Layout from "@/components/Layout";

const SERVICE_ID = "service_s79ig28";
const TEMPLATE_ID = "template_yxezmhs";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY";
const EMAILJS_CONFIGURED = PUBLIC_KEY !== "YOUR_EMAILJS_PUBLIC_KEY";

const UK_PHONE_REGEX = /^(\+44\s?7\d{3}|\(?07\d{3}\)?)\s?\d{3}\s?\d{3}$|^(\+44\s?\d{2,4}|\(?0\d{2,4}\)?)\s?\d{3,4}\s?\d{3,4}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  from_name?: string;
  phone?: string;
  from_email?: string;
  privacy?: string;
  terms?: string;
}

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "configuration-error">("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [privacyChecked, setPrivacyChecked] = useState(false);
  const [termsChecked, setTermsChecked] = useState(false);

  useEffect(() => {
    document.title = "Contact Phoenix Tax Accountancy | Free Consultation — Hounslow, Birmingham, Wolverhampton";
    const desc = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (desc) desc.content = "Contact Phoenix Tax Accountancy for a free consultation. Accountants serving Hounslow, West London, Birmingham, Dudley and Wolverhampton. Call 0751 807 5357 or WhatsApp us today.";
  }, []);

  const validate = (data: FormData): FormErrors => {
    const errs: FormErrors = {};
    const name = (data.get("from_name") as string || "").trim();
    const phone = (data.get("phone") as string || "").trim();
    const email = (data.get("from_email") as string || "").trim();
    if (!name || name.length < 2) errs.from_name = "Please enter your full name.";
    if (!phone) { errs.phone = "Please enter your phone number."; }
    else if (!UK_PHONE_REGEX.test(phone.replace(/\s/g, ""))) { errs.phone = "Enter a valid UK number (e.g. 07700 900000)."; }
    if (!email) { errs.from_email = "Please enter your email address."; }
    else if (!EMAIL_REGEX.test(email)) { errs.from_email = "Enter a valid email (e.g. john@example.com)."; }
    if (!privacyChecked) errs.privacy = "You must agree to our Privacy Policy.";
    if (!termsChecked) errs.terms = "You must agree to our Terms of Business.";
    return errs;
  };

  const handleBlur = (field: string) => setTouched(prev => ({ ...prev, [field]: true }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    const data = new FormData(formRef.current);
    setTouched({ from_name: true, phone: true, from_email: true, privacy: true, terms: true });
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setStatus("sending");
    try {
      if (EMAILJS_CONFIGURED) {
        await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, { publicKey: PUBLIC_KEY });
        setStatus("success");
        formRef.current.reset();
        setPrivacyChecked(false);
        setTermsChecked(false);
        setTouched({});
        setErrors({});
      } else {
        setStatus("configuration-error");
      }
    } catch { setStatus("error"); }
  };

  const getBorder = (field: keyof FormErrors) => {
    if (touched[field] && errors[field]) return "1.5px solid #ff6b6b";
    if (touched[field] && !errors[field]) return "1.5px solid #25d366";
    return "1.5px solid rgba(255,255,255,0.15)";
  };

  const baseInput: React.CSSProperties = {
    width: "100%", backgroundColor: "rgba(255,255,255,0.07)", borderRadius: "7px",
    padding: "0.7rem 0.875rem", color: "white", fontSize: "0.9rem",
    outline: "none", transition: "border-color 0.2s, background 0.2s",
    boxSizing: "border-box", fontFamily: "inherit",
  };

  return (
    <Layout>
      <style>{`
        .contact-grid { display: grid; grid-template-columns: 1fr 420px; gap: 3rem; align-items: start; }
        .contact-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2rem; }
        .contact-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 0.875rem; }
        .contact-form-sticky { position: sticky; top: 100px; }
        .cfield-error { color: #ff6b6b; font-size: 0.75rem; margin-top: 0.3rem; display: flex; align-items: flex-start; gap: 0.3rem; line-height: 1.4; }
        .cfield-valid { color: #25d366; font-size: 0.75rem; margin-top: 0.3rem; display: flex; align-items: center; gap: 0.3rem; }
        .contact-input::placeholder { color: rgba(255,255,255,0.3); }
        .contact-input:focus { border-color: #c9a84c !important; background: rgba(255,255,255,0.1) !important; outline: none; }
        .contact-select option { background: #1a1a2e; color: white; }
        .contact-checkbox { width: 18px; height: 18px; min-width: 18px; accent-color: #d63031; cursor: pointer; margin-top: 1px; }
        @keyframes cspin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (max-width: 960px) {
          .contact-grid { grid-template-columns: 1fr; }
          .contact-form-sticky { position: static; top: auto; }
        }
        @media (max-width: 560px) {
          .contact-cards { grid-template-columns: 1fr; }
          .contact-form-row { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* Hero */}
      <section style={{ backgroundColor: "#1e3a5f", backgroundImage: "radial-gradient(ellipse at 20% 60%, rgba(214,48,49,0.12) 0%, transparent 55%)", padding: "3.5rem 0 4rem" }}>
        <div className="container">
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "rgba(214,48,49,0.12)", color: "#ff8080", border: "1px solid rgba(214,48,49,0.3)", borderRadius: "20px", padding: "0.3rem 0.875rem", fontSize: "0.78rem", fontWeight: "600", marginBottom: "1.25rem" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#d63031", display: "inline-block" }} />
            Free Consultation — No Obligation
          </div>
          <h1 style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", fontWeight: "800", color: "white", fontFamily: "'Playfair Display', serif", marginBottom: "1rem", lineHeight: "1.2" }}>
            Contact Phoenix Tax Accountancy
          </h1>
          <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.75)", maxWidth: "620px", lineHeight: "1.7" }}>
            Get in touch for a free, no-obligation consultation. Serving Hounslow, West London, Birmingham, Dudley, Wolverhampton and across the UK. Romanian-speaking advisors available.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section style={{ backgroundColor: "#f8f9fa", padding: "4rem 0" }}>
        <div className="container">
          <div className="contact-grid">

            {/* LEFT: Info */}
            <div>
              <h2 style={{ fontSize: "1.5rem", fontWeight: "800", color: "#1a1a2e", fontFamily: "'Playfair Display', serif", marginBottom: "1.75rem" }}>Get In Touch</h2>

              {/* Contact cards */}
              <div className="contact-cards">
                {[
                  { icon: "📞", title: "Phone", content: "0751 807 5357", href: "tel:+447518075357" },
                  { icon: "📧", title: "Email", content: "info@phoenixtaxaccountancy.co.uk", href: "mailto:info@phoenixtaxaccountancy.co.uk" },
                  { icon: "💬", title: "WhatsApp", content: "0751 807 5357", href: "https://wa.me/447518075357" },
                  { icon: "🕐", title: "Office Hours", content: "Mon–Sat: 9am – 6pm", href: null },
                ].map(item => (
                  <div key={item.title} style={{ backgroundColor: "white", borderRadius: "10px", padding: "1.25rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", borderTop: "3px solid #d63031" }}>
                    <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{item.icon}</div>
                    <div style={{ fontSize: "0.75rem", fontWeight: "700", color: "#999", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.25rem" }}>{item.title}</div>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith("https") ? "_blank" : undefined} rel="noopener noreferrer"
                        style={{ fontSize: "0.875rem", fontWeight: "700", color: "#1a1a2e", textDecoration: "none", wordBreak: "break-all" }}>
                        {item.content}
                      </a>
                    ) : (
                      <span style={{ fontSize: "0.875rem", fontWeight: "700", color: "#1a1a2e" }}>{item.content}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Office Address */}
              <div style={{ backgroundColor: "#1a1a2e", borderRadius: "10px", padding: "1.75rem", marginBottom: "1.75rem", border: "1px solid rgba(201,168,76,0.2)" }}>
                <h3 style={{ fontSize: "0.9rem", fontWeight: "700", color: "#c9a84c", marginBottom: "0.875rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>Office Address</h3>
                <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.8)", lineHeight: "1.8", margin: "0 0 1rem" }}>
                  Phoenix Tax Accountancy Ltd<br />
                  Denning House, Suite 204<br />
                  1A George Street<br />
                  Wolverhampton, WV2 4DP
                </p>
                <a href="https://maps.google.com/?q=Denning+House+1A+George+Street+Wolverhampton+WV2+4DP"
                  target="_blank" rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", fontSize: "0.85rem", color: "#c9a84c", textDecoration: "none", fontWeight: "600" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  View on Google Maps →
                </a>
              </div>

              {/* Areas Served */}
              <div style={{ marginBottom: "1.75rem" }}>
                <h3 style={{ fontSize: "0.95rem", fontWeight: "700", color: "#1a1a2e", marginBottom: "0.875rem" }}>Areas We Serve</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {["Hounslow", "West London", "Ealing", "Southall", "Hayes", "Uxbridge", "Slough", "Birmingham", "Dudley", "Wolverhampton", "Walsall", "Sandwell", "Coventry", "Bristol", "Manchester", "All UK (Remote)"].map(area => (
                    <span key={area} style={{ backgroundColor: "white", border: "1.5px solid #e9ecef", borderRadius: "20px", padding: "0.3rem 0.75rem", fontSize: "0.78rem", fontWeight: "600", color: "#1a1a2e" }}>
                      📍 {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Romanian section */}
              <div style={{ backgroundColor: "#fff8e7", border: "1.5px solid #c9a84c", borderRadius: "10px", padding: "1.25rem" }}>
                <h3 style={{ fontSize: "0.95rem", fontWeight: "700", color: "#1a1a2e", marginBottom: "0.5rem" }}>🇷🇴 Servicii în Limba Română</h3>
                <p style={{ fontSize: "0.875rem", color: "#555", lineHeight: "1.65", margin: 0 }}>
                  Phoenix Tax Accountancy oferă servicii complete de contabilitate și fiscalitate în limba română. Suntem specializați în ajutorarea clienților români din Londra, Birmingham, Wolverhampton și toată Anglia. Contactați-ne pentru o consultație gratuită.
                </p>
              </div>
            </div>

            {/* RIGHT: Form */}
            <div className="contact-form-sticky">
              <div style={{ backgroundColor: "#1a1a2e", borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.25)", border: "1px solid rgba(201,168,76,0.2)" }}>

                {/* Form header */}
                <div style={{ backgroundColor: "#d63031", padding: "1.25rem 1.5rem", textAlign: "center" }}>
                  <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.16em", color: "rgba(255,255,255,0.85)", textTransform: "uppercase", margin: "0 0 0.25rem" }}>FREE CONSULTATION</p>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: "800", color: "white", margin: 0, fontFamily: "'Playfair Display', serif" }}>Send Us an Enquiry</h3>
                </div>

                {/* Urgency strip */}
                <div style={{ backgroundColor: "rgba(214,48,49,0.18)", borderBottom: "1px solid rgba(214,48,49,0.3)", padding: "0.6rem 1.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ fontSize: "0.9rem" }}>⚠️</span>
                  <p style={{ fontSize: "0.78rem", color: "#ff8080", fontWeight: "600", margin: 0 }}>HMRC deadlines approaching — don't risk a penalty. Get expert help today.</p>
                </div>

                <div style={{ padding: "1.25rem 1.25rem 1.5rem" }}>
                  {status === "success" ? (
                    <div style={{ textAlign: "center", padding: "2rem 0.5rem" }}>
                      <div style={{ fontSize: "3rem", marginBottom: "0.875rem" }}>✅</div>
                      <h4 style={{ color: "#25d366", fontWeight: "800", marginBottom: "0.5rem" }}>Message Sent!</h4>
                      <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.875rem", lineHeight: "1.65", marginBottom: "1.25rem" }}>
                        We'll be in touch within <strong style={{ color: "#c9a84c" }}>24 hours</strong>. For urgent matters call{" "}
                        <a href="tel:+447518075357" style={{ color: "#c9a84c", fontWeight: "700" }}>0751 807 5357</a>.
                      </p>
                      <button onClick={() => setStatus("idle")} className="btn-phoenix-red" style={{ fontSize: "0.875rem" }}>Send Another</button>
                    </div>
                  ) : (
                    <form ref={formRef} onSubmit={handleSubmit} noValidate data-emailjs-configured={EMAILJS_CONFIGURED ? "true" : "false"}>

                      {/* Name + Phone */}
                      <div className="contact-form-row">
                        <div>
                          <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "700", color: "rgba(255,255,255,0.85)", marginBottom: "0.35rem" }}>
                            Full Name <span style={{ color: "#d63031" }}>*</span>
                          </label>
                          <input type="text" name="from_name" placeholder="John Smith" required
                            className="contact-input"
                            style={{ ...baseInput, border: getBorder("from_name") }}
                            onBlur={() => handleBlur("from_name")}
                            onChange={() => touched.from_name && setErrors(p => ({ ...p, from_name: undefined }))}
                          />
                          {touched.from_name && errors.from_name && <div className="cfield-error">⚠ {errors.from_name}</div>}
                          {touched.from_name && !errors.from_name && <div className="cfield-valid">✓ OK</div>}
                        </div>
                        <div>
                          <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "700", color: "rgba(255,255,255,0.85)", marginBottom: "0.35rem" }}>
                            Mobile Number <span style={{ color: "#d63031" }}>*</span>
                          </label>
                          <input type="tel" name="phone" placeholder="07700 900000" required
                            className="contact-input"
                            style={{ ...baseInput, border: getBorder("phone") }}
                            onBlur={() => handleBlur("phone")}
                            onChange={() => touched.phone && setErrors(p => ({ ...p, phone: undefined }))}
                          />
                          {touched.phone && errors.phone && <div className="cfield-error">⚠ {errors.phone}</div>}
                          {touched.phone && !errors.phone && <div className="cfield-valid">✓ Valid</div>}
                        </div>
                      </div>

                      {/* Email */}
                      <div style={{ marginBottom: "0.875rem" }}>
                        <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "700", color: "rgba(255,255,255,0.85)", marginBottom: "0.35rem" }}>
                          Email Address <span style={{ color: "#d63031" }}>*</span>
                        </label>
                        <input type="email" name="from_email" placeholder="john@example.com" required
                          className="contact-input"
                          style={{ ...baseInput, border: getBorder("from_email") }}
                          onBlur={() => handleBlur("from_email")}
                          onChange={() => touched.from_email && setErrors(p => ({ ...p, from_email: undefined }))}
                        />
                        {touched.from_email && errors.from_email && <div className="cfield-error">⚠ {errors.from_email}</div>}
                        {touched.from_email && !errors.from_email && <div className="cfield-valid">✓ Valid email</div>}
                      </div>

                      {/* Service */}
                      <div style={{ marginBottom: "0.875rem" }}>
                        <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "700", color: "rgba(255,255,255,0.85)", marginBottom: "0.35rem" }}>Service Required</label>
                        <select name="service" className="contact-input contact-select"
                          style={{ ...baseInput, border: "1.5px solid rgba(255,255,255,0.15)", cursor: "pointer" }}>
                          <option value="">— Select a service —</option>
                          <option>Accountancy Services</option>
                          <option>VAT Returns</option>
                          <option>Payroll Services</option>
                          <option>Pension Filing</option>
                          <option>Pension Declaration</option>
                          <option>Self Assessment Tax Return</option>
                          <option>Personal Tax Return</option>
                          <option>HMRC Tax Enquiry Defence</option>
                          <option>General Enquiry</option>
                        </select>
                      </div>

                      {/* Message */}
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "700", color: "rgba(255,255,255,0.85)", marginBottom: "0.35rem" }}>
                          Message <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: "400" }}>(optional)</span>
                        </label>
                        <textarea name="message" placeholder="Tell us about your situation, deadlines, or any questions..." rows={3}
                          className="contact-input"
                          style={{ ...baseInput, border: "1.5px solid rgba(255,255,255,0.15)", resize: "vertical", minHeight: "80px" }}
                        />
                      </div>

                      {/* Hidden fields */}
                      <input type="hidden" name="to_name" value="Phoenix Tax Accountancy" />
                      <input type="hidden" name="reply_to" value="info@phoenixtaxaccountancy.co.uk" />

                      {/* Consent divider */}
                      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1rem", marginBottom: "1rem" }}>
                        <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", marginBottom: "0.75rem", fontStyle: "italic" }}>
                          By submitting this form you agree to the following:
                        </p>

                        {/* Privacy */}
                        <div style={{ marginBottom: "0.75rem" }}>
                          <label style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", cursor: "pointer" }}>
                            <input type="checkbox" className="contact-checkbox"
                              checked={privacyChecked}
                              onChange={e => { setPrivacyChecked(e.target.checked); setErrors(p => ({ ...p, privacy: undefined })); }}
                            />
                            <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.72)", lineHeight: "1.55" }}>
                              I agree to the{" "}
                              <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: "#c9a84c", textDecoration: "underline", fontWeight: "600" }}>Privacy Policy</a>.
                              My data will only be used to respond to this enquiry.{" "}
                              <span style={{ color: "#d63031", fontWeight: "700" }}>*</span>
                            </span>
                          </label>
                          {errors.privacy && <div className="cfield-error" style={{ paddingLeft: "1.625rem" }}>⚠ {errors.privacy}</div>}
                        </div>

                        {/* Terms */}
                        <div>
                          <label style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", cursor: "pointer" }}>
                            <input type="checkbox" className="contact-checkbox"
                              checked={termsChecked}
                              onChange={e => { setTermsChecked(e.target.checked); setErrors(p => ({ ...p, terms: undefined })); }}
                            />
                            <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.72)", lineHeight: "1.55" }}>
                              I agree to the{" "}
                              <a href="/terms" target="_blank" rel="noopener noreferrer" style={{ color: "#c9a84c", textDecoration: "underline", fontWeight: "600" }}>Terms of Business</a>
                              {" "}of Phoenix Tax Accountancy Ltd.{" "}
                              <span style={{ color: "#d63031", fontWeight: "700" }}>*</span>
                            </span>
                          </label>
                          {errors.terms && <div className="cfield-error" style={{ paddingLeft: "1.625rem" }}>⚠ {errors.terms}</div>}
                        </div>
                      </div>

                      {/* Submit */}
                      <button type="submit" disabled={status === "sending"} className="btn-phoenix-red"
                        style={{ width: "100%", justifyContent: "center", padding: "0.95rem", fontSize: "1rem", fontWeight: "800", boxSizing: "border-box", opacity: status === "sending" ? 0.75 : 1 }}>
                        {status === "sending" ? (
                          <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: "cspin 1s linear infinite" }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                            Sending...
                          </span>
                        ) : "Send Enquiry →"}
                      </button>

                      {status === "error" && (
                        <div style={{ backgroundColor: "rgba(214,48,49,0.15)", border: "1px solid rgba(214,48,49,0.4)", borderRadius: "7px", padding: "0.75rem 1rem", marginTop: "0.75rem", textAlign: "center" }}>
                          <p style={{ color: "#ff8080", fontSize: "0.82rem", margin: 0, lineHeight: "1.55" }}>
                            ⚠️ Unable to send. Call{" "}
                            <a href="tel:+447518075357" style={{ color: "#c9a84c", fontWeight: "700" }}>0751 807 5357</a>{" "}
                            or email{" "}
                            <a href="mailto:info@phoenixtaxaccountancy.co.uk" style={{ color: "#c9a84c", fontWeight: "700" }}>info@phoenixtaxaccountancy.co.uk</a>
                          </p>
                        </div>
                      )}

                      {status === "configuration-error" && (
                        <div role="alert" style={{ backgroundColor: "rgba(214,48,49,0.15)", border: "1px solid rgba(214,48,49,0.4)", borderRadius: "7px", padding: "0.75rem 1rem", marginTop: "0.75rem", textAlign: "center" }}>
                          <p style={{ color: "#ffb3b3", fontSize: "0.82rem", margin: 0, lineHeight: "1.55" }}>
                            This online form is temporarily unavailable. Please call{" "}
                            <a href="tel:+447518075357" style={{ color: "#c9a84c", fontWeight: "700" }}>0751 807 5357</a>{" "}
                            or email{" "}
                            <a href="mailto:info@phoenixtaxaccountancy.co.uk" style={{ color: "#c9a84c", fontWeight: "700" }}>info@phoenixtaxaccountancy.co.uk</a>.
                          </p>
                        </div>
                      )}

                      <div style={{ display: "flex", justifyContent: "center", gap: "1.25rem", marginTop: "1rem", flexWrap: "wrap" }}>
                        {["🔒 Secure", "✓ No Obligation", "⚡ 24hr Reply"].map(b => (
                          <span key={b} style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.38)", fontWeight: "500" }}>{b}</span>
                        ))}
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
