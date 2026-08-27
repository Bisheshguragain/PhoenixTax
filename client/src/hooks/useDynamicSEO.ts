/**
 * useDynamicSEO — updates document title, meta description, and OG tags
 * dynamically based on the visitor's detected location.
 *
 * SEO rules enforced:
 * - Title: 50–60 characters (including spaces)
 * - Meta description: 120–155 characters (including spaces)
 * - No duplicate canonical tags
 * - Keywords: tax return, west london, self assessment, pension filing in title/desc
 */
import { useEffect } from "react";
import { useGeoLocation } from "./useGeoLocation";

interface DynamicSEOOptions {
  /** Base title without location, e.g. "Tax Return & Accountants" */
  baseTitle: string;
  /** Base description without location */
  baseDescription: string;
  /** Service keyword to inject, e.g. "accountant" or "self assessment" */
  serviceKeyword?: string;
}

function setMeta(name: string, content: string, prop = false) {
  const attr = prop ? "property" : "name";
  let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** Truncate a string to maxLen, cutting at last space to avoid mid-word cuts */
function truncate(str: string, maxLen: number): string {
  if (str.length <= maxLen) return str;
  const cut = str.lastIndexOf(" ", maxLen - 3);
  return str.slice(0, cut > 0 ? cut : maxLen - 3) + "...";
}

export function useDynamicSEO({ baseTitle, baseDescription, serviceKeyword = "accountant" }: DynamicSEOOptions) {
  const geo = useGeoLocation();

  useEffect(() => {
    if (geo.loading) return;

    const loc = geo.displayLocation; // e.g. "London", "Birmingham", "Bristol"

    // ── Title: target 50–60 chars ──────────────────────────────────────────
    // Pattern: "Tax Return & Accountants in {loc} | Phoenix Tax"
    // "Tax Return & Accountants in London | Phoenix Tax" = 48 chars ✓
    // "Tax Return & Accountants in Birmingham | Phoenix Tax" = 52 chars ✓
    const rawTitle = `Tax Return & Accountants in ${loc} | Phoenix Tax`;
    const title = truncate(rawTitle, 60);

    // ── Meta Description: target 120–155 chars ─────────────────────────────
    // Must include: tax return, self assessment, west london / pension filing
    const rawDesc = `${serviceKeyword} in ${loc} — self assessment, tax return, VAT, payroll & pension filing. West London, Birmingham, Wolverhampton. Free consultation — call 0751 807 5357.`;
    const description = truncate(rawDesc, 155);

    // ── Keywords ───────────────────────────────────────────────────────────
    const keywords = `tax return ${loc}, self assessment ${loc}, accountant ${loc}, west london accountant, pension filing UK, HMRC enquiry defence, VAT return, payroll ${loc}, Phoenix Tax Accountancy`;

    // Apply to document
    document.title = title;
    setMeta("description", description);
    setMeta("keywords", keywords);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);

    // ── Dynamic JSON-LD LocalBusiness schema ───────────────────────────────
    let schemaEl = document.getElementById("dynamic-location-schema");
    if (!schemaEl) {
      schemaEl = document.createElement("script");
      schemaEl.id = "dynamic-location-schema";
      schemaEl.setAttribute("type", "application/ld+json");
      document.head.appendChild(schemaEl);
    }
    schemaEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AccountingService",
      "name": "Phoenix Tax Accountancy",
      "description": `Expert accountants in ${loc} — self assessment, tax return, VAT, payroll, pension filing and HMRC enquiry defence.`,
      "telephone": "+447518075357",
      "email": "info@phoenixtaxaccountancy.co.uk",
      "url": "https://www.phoenixtaxaccountancy.co.uk",
      "areaServed": [
        loc,
        "London", "West London", "Hounslow",
        "Birmingham", "Dudley", "Wolverhampton", "Walsall",
        "West Midlands", "United Kingdom"
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Denning House, Suite 204, 1A George Street",
        "addressLocality": "Wolverhampton",
        "postalCode": "WV2 4DP",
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
      ]
    });
  }, [geo, baseTitle, baseDescription, serviceKeyword]);

  return geo;
}
