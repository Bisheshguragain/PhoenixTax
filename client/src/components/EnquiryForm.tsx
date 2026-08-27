"use client";

/**
 * EnquiryForm — Phoenix Tax Accountancy
 * EmailJS: service_s79ig28 / template_yxezmhs
 * Fully responsive — mobile-first layout
 * Features:
 *   - UK mobile number validation (07xxx / +447xxx)
 *   - Email format validation
 *   - Privacy Policy + Terms of Business checkboxes (required)
 *   - Real-time field error messages
 *   - Single column on mobile, two columns on tablet+
 */
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

interface EnquiryFormProps {
  serviceTitle?: string;
  urgencyMessage?: string;
}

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

export default function EnquiryForm({ serviceTitle = "Free Consultation", urgencyMessage }: EnquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "configuration-error">("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [privacyChecked, setPrivacyChecked] = useState(false);
  const [termsChecked, setTermsChecked] = useState(false);

  const validate = (data: FormData): FormErrors => {
    const errs: FormErrors = {};
    const name = (data.get("from_name") as string || "").trim();
    const phone = (data.get("phone") as string || "").trim();
    const email = (data.get("from_email") as string || "").trim();

    if (!name || name.length < 2) errs.from_name = "Please enter your full name.";
    if (!phone) {
      errs.phone = "Please enter your phone number.";
    } else if (!UK_PHONE_REGEX.test(phone.replace(/\s/g, ""))) {
      errs.phone = "Enter a valid UK number (e.g. 07700 900000).";
    }
    if (!email) {
      errs.from_email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(email)) {
      errs.from_email = "Enter a valid email (e.g. john@example.com).";
    }
    if (!privacyChecked) errs.privacy = "You must agree to our Privacy Policy.";
    if (!termsChecked) errs.terms = "You must agree to our Terms of Business.";
    return errs;
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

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
    } catch {
      setStatus("error");
    }
  };

  const getBorderColor = (field: keyof FormErrors) => {
    if (touched[field] && errors[field]) return "#ff6b6b";
    if (touched[field] && !errors[field]) return "#25d366";
    return "rgba(255,255,255,0.15)";
  };

  const baseInputStyle: React.CSSProperties = {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.07)",
    borderRadius: "7px",
    padding: "0.7rem 0.875rem",
    color: "white",
    fontSize: "0.9rem",
    outline: "none",
    transition: "border-color 0.2s, background 0.2s",
    boxSizing: "border-box",
    fontFamily: "inherit",
  };

  return (
    <div style={{ backgroundColor: "#1a1a2e", borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.3)", border: "1px solid rgba(201,168,76,0.2)", width: "100%", maxWidth: "100%", boxSizing: "border-box" }}>

      <style>{`
        .enq-form-input::placeholder { color: rgba(255,255,255,0.3); }
        .enq-form-input:focus { border-color: #c9a84c !important; background: rgba(255,255,255,0.1) !important; outline: none; }
        .enq-form-select option { background: #1a1a2e; color: white; }
        .enq-field-error { color: #ff6b6b; font-size: 0.75rem; margin-top: 0.3rem; display: flex; align-items: flex-start; gap: 0.3rem; line-height: 1.4; }
        .enq-field-valid { color: #25d366; font-size: 0.75rem; margin-top: 0.3rem; display: flex; align-items: center; gap: 0.3rem; }
        .enq-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 0.875rem; }
        .enq-checkbox-label { display: flex; align-items: flex-start; gap: 0.625rem; cursor: pointer; }
        .enq-checkbox { width: 18px; height: 18px; min-width: 18px; accent-color: #d63031; cursor: pointer; margin-top: 1px; }
        .enq-trust-row { display: flex; justify-content: center; gap: 1.25rem; margin-top: 1rem; flex-wrap: wrap; }
        @keyframes enq-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .enq-form-input, .enq-form-select { max-width: 100%; box-sizing: border-box; }
        @media (max-width: 640px) {
          .enq-row { grid-template-columns: 1fr !important; }
          .enq-trust-row { gap: 0.75rem; }
        }
      `}</style>

      {/* Header */}
      <div style={{ backgroundColor: "#d63031", padding: "1.25rem 1.5rem", textAlign: "center" }}>
        <p style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.18em", color: "rgba(255,255,255,0.85)", textTransform: "uppercase", margin: "0 0 0.25rem" }}>
          FREE CONSULTATION
        </p>
        <h3 style={{ fontSize: "1.2rem", fontWeight: "800", color: "white", margin: 0, fontFamily: "'Playfair Display', serif" }}>
          {serviceTitle}
        </h3>
      </div>

      {/* Urgency strip */}
      {urgencyMessage && (
        <div style={{ backgroundColor: "rgba(214,48,49,0.18)", borderBottom: "1px solid rgba(214,48,49,0.3)", padding: "0.6rem 1.25rem", display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
          <span style={{ fontSize: "0.9rem", flexShrink: 0 }}>⚠️</span>
          <p style={{ fontSize: "0.8rem", color: "#ff8080", fontWeight: "600", margin: 0, lineHeight: "1.5" }}>{urgencyMessage}</p>
        </div>
      )}

      {/* Body */}
      <div style={{ padding: "1.25rem 1.25rem 1.5rem" }}>
        {status === "success" ? (
          <div style={{ textAlign: "center", padding: "2rem 0.5rem" }}>
            <div style={{ fontSize: "3rem", marginBottom: "0.875rem" }}>✅</div>
            <h4 style={{ color: "#25d366", fontWeight: "800", marginBottom: "0.5rem", fontSize: "1.05rem" }}>Enquiry Sent!</h4>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.875rem", lineHeight: "1.65", marginBottom: "1.25rem" }}>
              We'll be in touch within <strong style={{ color: "#c9a84c" }}>24 hours</strong>. For urgent matters call{" "}
              <a href="tel:+447518075357" style={{ color: "#c9a84c", fontWeight: "700" }}>0751 807 5357</a>.
            </p>
            <button onClick={() => setStatus("idle")} className="btn-phoenix-red" style={{ fontSize: "0.875rem" }}>
              Send Another Enquiry
            </button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} noValidate data-emailjs-configured={EMAILJS_CONFIGURED ? "true" : "false"}>

            {/* Name + Phone — 2 cols on tablet+, 1 col on mobile */}
            <div className="enq-row">
              <div>
                <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "700", color: "rgba(255,255,255,0.85)", marginBottom: "0.35rem" }}>
                  Full Name <span style={{ color: "#d63031" }}>*</span>
                </label>
                <input
                  type="text"
                  name="from_name"
                  placeholder="John Smith"
                  required
                  className="enq-form-input"
                  style={{ ...baseInputStyle, border: `1.5px solid ${getBorderColor("from_name")}` }}
                  onBlur={() => handleBlur("from_name")}
                  onChange={() => touched.from_name && setErrors(prev => ({ ...prev, from_name: undefined }))}
                />
                {touched.from_name && errors.from_name && <div className="enq-field-error">⚠ {errors.from_name}</div>}
                {touched.from_name && !errors.from_name && <div className="enq-field-valid">✓ Looks good</div>}
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "700", color: "rgba(255,255,255,0.85)", marginBottom: "0.35rem" }}>
                  Mobile Number <span style={{ color: "#d63031" }}>*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="07700 900000"
                  required
                  className="enq-form-input"
                  style={{ ...baseInputStyle, border: `1.5px solid ${getBorderColor("phone")}` }}
                  onBlur={() => handleBlur("phone")}
                  onChange={() => touched.phone && setErrors(prev => ({ ...prev, phone: undefined }))}
                />
                {touched.phone && errors.phone && <div className="enq-field-error">⚠ {errors.phone}</div>}
                {touched.phone && !errors.phone && <div className="enq-field-valid">✓ Valid</div>}
              </div>
            </div>

            {/* Email */}
            <div style={{ marginBottom: "0.875rem" }}>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "700", color: "rgba(255,255,255,0.85)", marginBottom: "0.35rem" }}>
                Email Address <span style={{ color: "#d63031" }}>*</span>
              </label>
              <input
                type="email"
                name="from_email"
                placeholder="john@example.com"
                required
                className="enq-form-input"
                style={{ ...baseInputStyle, border: `1.5px solid ${getBorderColor("from_email")}` }}
                onBlur={() => handleBlur("from_email")}
                onChange={() => touched.from_email && setErrors(prev => ({ ...prev, from_email: undefined }))}
              />
              {touched.from_email && errors.from_email && <div className="enq-field-error">⚠ {errors.from_email}</div>}
              {touched.from_email && !errors.from_email && <div className="enq-field-valid">✓ Valid email</div>}
            </div>

            {/* Service */}
            <div style={{ marginBottom: "0.875rem" }}>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "700", color: "rgba(255,255,255,0.85)", marginBottom: "0.35rem" }}>
                Service Required
              </label>
              <select
                name="service"
                className="enq-form-input enq-form-select"
                style={{ ...baseInputStyle, border: "1.5px solid rgba(255,255,255,0.15)", cursor: "pointer" }}
              >
                <option value="">— Select a service —</option>
                <option value="Accountancy Services">Accountancy Services</option>
                <option value="VAT Returns">VAT Returns</option>
                <option value="Payroll Services">Payroll Services</option>
                <option value="Pension Filing">Pension Filing</option>
                <option value="Pension Declaration">Pension Declaration</option>
                <option value="Self Assessment Tax Return">Self Assessment Tax Return</option>
                <option value="Personal Tax Return">Personal Tax Return</option>
                <option value="HMRC Tax Enquiry Defence">HMRC Tax Enquiry Defence</option>
                <option value="General Enquiry">General Enquiry</option>
              </select>
            </div>

            {/* Message */}
            <div style={{ marginBottom: "1rem" }}>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "700", color: "rgba(255,255,255,0.85)", marginBottom: "0.35rem" }}>
                Your Message <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: "400" }}>(optional)</span>
              </label>
              <textarea
                name="message"
                placeholder="Tell us about your situation, deadlines, or any questions..."
                rows={3}
                className="enq-form-input"
                style={{ ...baseInputStyle, border: "1.5px solid rgba(255,255,255,0.15)", resize: "vertical", minHeight: "80px" }}
              />
            </div>

            {/* Hidden fields */}
            <input type="hidden" name="service_context" value={serviceTitle} />
            <input type="hidden" name="to_name" value="Phoenix Tax Accountancy" />
            <input type="hidden" name="reply_to" value="info@phoenixtaxaccountancy.co.uk" />

            {/* Divider */}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", marginBottom: "1rem", paddingTop: "1rem" }}>
              <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.45)", marginBottom: "0.75rem", fontStyle: "italic" }}>
                By submitting this form you agree to the following:
              </p>

              {/* Privacy Policy */}
              <div style={{ marginBottom: "0.75rem" }}>
                <label className="enq-checkbox-label">
                  <input
                    type="checkbox"
                    className="enq-checkbox"
                    checked={privacyChecked}
                    onChange={e => { setPrivacyChecked(e.target.checked); setErrors(prev => ({ ...prev, privacy: undefined })); }}
                  />
                  <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.75)", lineHeight: "1.55" }}>
                    I have read and agree to the{" "}
                    <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: "#c9a84c", textDecoration: "underline", fontWeight: "600" }}>
                      Privacy Policy
                    </a>
                    . My data will only be used to respond to this enquiry.{" "}
                    <span style={{ color: "#d63031", fontWeight: "700" }}>*</span>
                  </span>
                </label>
                {errors.privacy && <div className="enq-field-error" style={{ paddingLeft: "1.625rem" }}>⚠ {errors.privacy}</div>}
              </div>

              {/* Terms of Business */}
              <div>
                <label className="enq-checkbox-label">
                  <input
                    type="checkbox"
                    className="enq-checkbox"
                    checked={termsChecked}
                    onChange={e => { setTermsChecked(e.target.checked); setErrors(prev => ({ ...prev, terms: undefined })); }}
                  />
                  <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.75)", lineHeight: "1.55" }}>
                    I agree to the{" "}
                    <a href="/terms" target="_blank" rel="noopener noreferrer" style={{ color: "#c9a84c", textDecoration: "underline", fontWeight: "600" }}>
                      Terms of Business
                    </a>
                    {" "}of Phoenix Tax Accountancy Ltd.{" "}
                    <span style={{ color: "#d63031", fontWeight: "700" }}>*</span>
                  </span>
                </label>
                {errors.terms && <div className="enq-field-error" style={{ paddingLeft: "1.625rem" }}>⚠ {errors.terms}</div>}
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-phoenix-red"
              style={{
                width: "100%",
                justifyContent: "center",
                padding: "0.95rem 1rem",
                fontSize: "1rem",
                fontWeight: "800",
                letterSpacing: "0.02em",
                opacity: status === "sending" ? 0.75 : 1,
                boxSizing: "border-box",
              }}
            >
              {status === "sending" ? (
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: "enq-spin 1s linear infinite" }}>
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                  Sending Enquiry...
                </span>
              ) : (
                "Get My Free Consultation →"
              )}
            </button>

            {/* Error state */}
            {status === "error" && (
              <div style={{ backgroundColor: "rgba(214,48,49,0.15)", border: "1px solid rgba(214,48,49,0.4)", borderRadius: "7px", padding: "0.75rem 1rem", marginTop: "0.75rem", textAlign: "center" }}>
                <p style={{ color: "#ff8080", fontSize: "0.82rem", margin: 0, lineHeight: "1.55" }}>
                  ⚠️ Unable to send. Please call{" "}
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

            {/* Trust badges */}
            <div className="enq-trust-row">
              {["🔒 Secure & Confidential", "✓ No Obligation", "⚡ Reply in 24hrs"].map(b => (
                <span key={b} style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.38)", fontWeight: "500" }}>{b}</span>
              ))}
            </div>

          </form>
        )}
      </div>
    </div>
  );
}
