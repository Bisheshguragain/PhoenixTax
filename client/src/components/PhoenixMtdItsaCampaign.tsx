"use client";

"use client";

/**
 * Phoenix MTD ITSA campaign — authoritative navy/oxblood/gold campaign page.
 * Uses the shared Layout and production-tested EnquiryForm to preserve the
 * established header, footer, WhatsApp contact method and EmailJS safeguards.
 */
import { useState } from "react";
import Layout from "./Layout";
import EnquiryForm from "./EnquiryForm";

// ============================================================
// PHOENIX TAX ACCOUNTANCY – Campaign Landing Page
// Theme: White/Light (matching phoenixtaxaccountancy.co.uk)
// Palette: White #fff, Light Grey #f8f9fa, Red #d63031, Gold #c9a84c, Dark #1a1a2e
// Font: Playfair Display (headings) + Inter (body)
// Layout: Mobile-first, fully centred, clean & professional
// EmailJS: Single smart form — easy free-tier lead capture
// ============================================================

const HERO_BG  = "https://d2xsxph8kpxj0f.cloudfront.net/106322544/krEra5dE8y6cf6vpWbsaoc/hero-bg-fuHTKBVGPbaHv2XDi5gW2M.webp";
const INDUSTRY_BG = "https://d2xsxph8kpxj0f.cloudfront.net/106322544/krEra5dE8y6cf6vpWbsaoc/industry-bg-2TzWE8Cwagcpo3iwbxmhjC.webp";

const PHONE         = "07518075357";
const PHONE_DISPLAY = "0751 807 5357";
const EMAIL         = "info@phoenixtaxaccountancy.co.uk";
const WHATSAPP_URL  = `https://wa.me/44${PHONE.replace(/^0/, "")}`;

type CampaignMarkKind = "driver" | "trade" | "delivery" | "digital" | "property" | "adviser" | "deadline" | "secure" | "records";

const CampaignMark = ({ kind, compact = false }: { kind: CampaignMarkKind; compact?: boolean }) => {
  const marks: Record<CampaignMarkKind, React.ReactNode> = {
    driver: <><path d="M5 15h14l-1.5-6h-11L5 15Z"/><path d="M7.5 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm9 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM8 9l1-3h6l1 3"/></>,
    trade: <><path d="m14 6 4 4M4 20l9-9M5 5l4 4M3 7l4-4 3 3-4 4-3-3Z"/><path d="m14 10 3-3 4 4-3 3"/></>,
    delivery: <><rect x="5" y="7" width="14" height="12" rx="1"/><path d="m5 10 7 4 7-4M12 14v5"/></>,
    digital: <><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></>,
    property: <><path d="m4 11 8-7 8 7v9H4v-9Z"/><path d="M9 20v-5h6v5M9 11h1M14 11h1"/></>,
    adviser: <><circle cx="12" cy="8" r="3"/><path d="M5 20c.5-4 3-6 7-6s6.5 2 7 6M4 4h16v16H4z"/></>,
    deadline: <><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2M8 3v2M16 3v2"/></>,
    secure: <><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2"/></>,
    records: <><path d="M6 4h9l3 3v13H6V4Z"/><path d="M15 4v4h4M9 12h6M9 16h6"/></>,
  };
  return <span className={`campaign-mark ${compact ? "campaign-mark-compact" : ""}`} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{marks[kind]}</svg></span>;
};

// ── WhatsApp SVG ─────────────────────────────────────────────
const WaSvg = ({ cls = "w-5 h-5" }: { cls?: string }) => (
  <svg className={cls} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

// ── Phone SVG ─────────────────────────────────────────────────
const PhoneSvg = ({ cls = "w-4 h-4" }: { cls?: string }) => (
  <svg className={cls} fill="currentColor" viewBox="0 0 20 20">
    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
  </svg>
);

// ── Email SVG ─────────────────────────────────────────────────
const MailSvg = ({ cls = "w-4 h-4" }: { cls?: string }) => (
  <svg className={cls} fill="currentColor" viewBox="0 0 20 20">
    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
  </svg>
);

// ── Check SVG ─────────────────────────────────────────────────
const CheckSvg = ({ color = "#d63031" }: { color?: string }) => (
  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" style={{ color }}>
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

// ── Industries ────────────────────────────────────────────────
const INDUSTRIES = [
  { kind: "driver" as const, label: "Uber / Taxi Drivers" },
  { kind: "trade" as const, label: "Construction / CIS" },
  { kind: "delivery" as const, label: "Transport & Couriers" },
  { kind: "digital" as const, label: "Online Sellers" },
  { kind: "trade" as const, label: "Plumbers" },
  { kind: "trade" as const, label: "Electricians" },
  { kind: "digital" as const, label: "Freelancers" },
  { kind: "property" as const, label: "Landlords" },
  { kind: "adviser" as const, label: "Side Hustlers" },
  { kind: "delivery" as const, label: "Food Delivery" },
];

// ── Who We Help ───────────────────────────────────────────────
const WHO_WE_HELP = [
  { kind: "driver" as const, title: "Uber & Taxi Drivers", highlight: "Mileage & vehicle claims", desc: "We claim every allowable expense — mileage logs, vehicle running costs, insurance, platform fees, and phone bills — to reduce your tax bill significantly." },
  { kind: "trade" as const, title: "Construction Workers (CIS)", highlight: "CIS refunds available", desc: "CIS sub-contractors often overpay tax at 20–30%. We reconcile your deductions, claim tools, materials, PPE, travel and subsistence to maximise your refund." },
  { kind: "delivery" as const, title: "Transport & Couriers", highlight: "Multi-platform income", desc: "HGV drivers, van couriers, Deliveroo and Amazon Flex riders — we handle mileage claims, vehicle expenses, and multiple platform income reconciliation." },
  { kind: "digital" as const, title: "Online Sellers", highlight: "Platform fee deductions", desc: "eBay, Amazon, Etsy, Vinted — we reconcile platform fees, cost of goods, postage, packaging, and home office expenses across all your selling channels." },
  { kind: "trade" as const, title: "Plumbers & Electricians", highlight: "Trade expense experts", desc: "Tools, van, materials, PPE, training, and call-out costs — every trade expense properly claimed and your CIS position optimised." },
  { kind: "adviser" as const, title: "Freelancers & Side Hustlers", highlight: "Multiple income streams", desc: "Multiple income streams, home office, equipment, software subscriptions — we untangle complex income sources and file accurately on your behalf." },
];

// ── Pricing ───────────────────────────────────────────────────
const PRICING = [
  {
    name: "Standard Self Assessment",
    price: "£150",
    note: "starting from",
    desc: "Single income source, straightforward return",
    features: ["Single self-employment income", "Basic expense claims", "HMRC submission included", "Personal support throughout", "Free initial review"],
    featured: false,
  },
  {
    name: "Trades & Drivers",
    price: "£250",
    note: "starting from",
    desc: "Uber, CIS workers, couriers & tradespeople",
    features: ["CIS deduction reconciliation", "Mileage & vehicle expense claims", "Tools, materials & PPE deductions", "Multiple income sources", "Priority support & review"],
    featured: true,
  },
  {
    name: "Complex Returns",
    price: "£400",
    note: "starting from",
    desc: "Landlords, online sellers & multiple incomes",
    features: ["Rental income & property expenses", "Capital gains calculations", "Online selling reconciliation", "Foreign income declarations", "MTD ITSA setup & quarterly filing (optional add-on)"],
    featured: false,
  },
];

// ── FAQ ───────────────────────────────────────────────────────
const FAQS = [
  { q: "What is Making Tax Digital for Income Tax Self Assessment (MTD ITSA)?", a: "Making Tax Digital for Income Tax Self Assessment (MTD ITSA) is HMRC's mandatory programme requiring eligible self-employed individuals and landlords to maintain digital records and submit quarterly income and expense updates through HMRC-approved software — replacing the traditional once-a-year Self Assessment tax return. From 6 April 2026, it is mandatory for those with self-employed or rental income over £50,000. The threshold drops to £30,000 from April 2027 and £20,000 from April 2028. Phoenix Tax Accountancy can set you up with MTD-compatible software and manage all quarterly submissions on your behalf." },
  { q: "Who needs to file a Self Assessment tax return in the UK?", a: "You must register for Self Assessment and file an annual tax return if you are self-employed as a sole trader, a CIS sub-contractor in the construction industry, earn rental income as a landlord, have income over £100,000, receive untaxed income from savings or investments, or work in the gig economy (Uber, Deliveroo, Amazon Flex etc.). Uber and taxi drivers, construction workers, couriers, plumbers, electricians, online sellers on eBay or Amazon, and freelancers all typically need to file a Self Assessment tax return each year." },
  { q: "How much does it cost to file a Self Assessment tax return?", a: "Phoenix Tax Accountancy's Self Assessment fees start from £150 for a straightforward single-income return, £250 for trades and drivers (CIS workers, Uber drivers, couriers, plumbers, electricians), and £400+ for complex returns involving rental income, capital gains, or multiple income sources. We always provide a fixed-price quote upfront — no hidden charges, no surprises. Our fees are fully tax-deductible as a business expense." },
  { q: "What is the Construction Industry Scheme (CIS) and can I claim a CIS tax refund?", a: "The Construction Industry Scheme (CIS) requires contractors to deduct tax at source — 20% for registered sub-contractors and 30% for unregistered workers — before paying sub-contractors. Because these deductions are often higher than the actual tax owed, many CIS workers are entitled to a CIS tax refund. Phoenix Tax Accountancy specialises in CIS tax refund claims for bricklayers, plasterers, roofers, scaffolders, groundworkers, electricians, and all construction trades. We can recover overpaid CIS tax going back up to 4 years and ensure your tools, materials, PPE, travel, and subsistence are fully claimed." },
  { q: "What expenses can Uber and taxi drivers claim on their tax return?", a: "Uber drivers, private hire taxi drivers, and PCO licence holders can claim a wide range of allowable business expenses: mileage or actual vehicle running costs (fuel, insurance, servicing, MOT, tyres), vehicle lease payments, Uber platform commission fees, phone bills and data costs, car cleaning and valeting, parking fees, congestion charges, and professional subscriptions. Phoenix Tax Accountancy ensures every legitimate deduction is claimed to minimise your tax bill. We handle Uber driver tax returns from £250." },
  { q: "What tax expenses can construction workers and CIS sub-contractors claim?", a: "CIS sub-contractors and self-employed construction workers can claim: tools and equipment purchases and repairs, work clothing, PPE and safety equipment, materials used on jobs, van or vehicle costs and mileage, travel and subsistence away from home, phone and broadband, training and qualifications, accountancy fees, and public liability insurance. Groundworkers, bricklayers, plasterers, roofers, scaffolders, joiners, and all construction trades are eligible. We specialise in maximising CIS refunds and construction worker tax returns." },
  { q: "Do couriers and delivery drivers need to file a Self Assessment tax return?", a: "Yes. Self-employed couriers working for Hermes (Evri), DPD, Amazon Flex, Deliveroo, Uber Eats, Just Eat, and other platforms are classed as self-employed and must file a Self Assessment tax return. You can claim mileage (45p per mile for the first 10,000 miles), vehicle running costs, phone bills, insulated bags and equipment, and work clothing. If you also have PAYE employment income, we reconcile both income sources accurately. Phoenix Tax Accountancy handles courier and delivery driver tax returns from £250." },
  { q: "What can online sellers on eBay, Amazon, Etsy or Vinted claim on their taxes?", a: "Self-employed online sellers must declare profits from selling on eBay, Amazon, Etsy, Vinted, Depop, and other platforms once turnover exceeds £1,000 (the trading allowance). Allowable expenses include: cost of goods sold (stock purchases), platform selling fees and commissions, postage and packaging materials, home office costs, photography equipment, and advertising costs. Phoenix Tax Accountancy helps online sellers reconcile multi-platform income, claim all legitimate expenses, and file accurately with HMRC." },
  { q: "What is the Self Assessment tax return deadline?", a: "The paper Self Assessment deadline is 31 October following the end of the tax year (5 April). The online Self Assessment filing deadline is 31 January — for example, the 2023/24 tax return (6 April 2023 to 5 April 2024) must be filed online by 31 January 2025. Payment of any tax owed is also due by 31 January. A second payment on account may be due by 31 July. HMRC charges an automatic £100 penalty for missing the deadline, with further daily penalties after 3 months. We recommend filing early to avoid penalties and manage your tax bill." },
  { q: "What happens if I have not filed my Self Assessment for several years?", a: "If you have missed Self Assessment filing for one or more years, you will have accumulated late filing penalties and potentially interest on unpaid tax. HMRC can charge up to £1,600 per year in penalties alone. Phoenix Tax Accountancy specialises in catch-up tax returns — we can file multiple years of outstanding Self Assessment returns, negotiate with HMRC on your behalf, and in many cases reduce or appeal penalties. Do not ignore the problem; contact us today for a free consultation." },
  { q: "Can plumbers and electricians claim tools and van costs on their tax return?", a: "Yes. Self-employed plumbers, electricians, gas engineers, heating engineers, and other tradespeople can claim: tools and equipment (including replacement and repairs), work van purchase or lease costs, van running costs (fuel, insurance, MOT, servicing), mileage, materials used on jobs, PPE and work clothing, phone and broadband, professional memberships (Gas Safe, NICEIC, NAPIT etc.), training and certification costs, and public liability insurance. Phoenix Tax Accountancy ensures all trade-specific expenses are correctly claimed to reduce your tax liability." },
  { q: "Do I need to register for Self Assessment as a side hustler or freelancer?", a: "Yes. If your self-employed income (from freelancing, tutoring, content creation, photography, dog walking, cleaning, or any other side hustle) exceeds £1,000 in a tax year, you must register for Self Assessment with HMRC. You can offset business expenses against your income to reduce your tax bill. Phoenix Tax Accountancy helps freelancers, gig workers, and side hustlers with multiple income streams file accurately and claim every allowable deduction, including home office costs, equipment, software subscriptions, and professional development." },
  { q: "What is the difference between CIS 20% and CIS 30% tax deduction?", a: "Under the Construction Industry Scheme, contractors deduct tax from sub-contractor payments at different rates depending on registration status. Registered CIS sub-contractors are deducted at 20%. Unregistered sub-contractors are deducted at 30% — a significantly higher rate. Gross payment status (0% deduction) is available to sub-contractors who meet HMRC's compliance criteria. Phoenix Tax Accountancy can help you register for CIS, apply for gross payment status, and claim back any overpaid CIS tax through your Self Assessment return." },
  { q: "How do I prepare for MTD ITSA as a self-employed tradesperson or landlord?", a: "To prepare for Making Tax Digital for Income Tax Self Assessment (MTD ITSA), you need to: (1) Register with HMRC for MTD ITSA before your start date; (2) Start keeping digital records using MTD-compatible accounting software such as QuickBooks, Xero, or FreeAgent; (3) Submit four quarterly updates to HMRC each year summarising your income and expenses; (4) Submit a final declaration (replacing the annual Self Assessment return) by 31 January each year. Phoenix Tax Accountancy can handle all of this for you — software setup, quarterly submissions, and the final declaration." },
  { q: "Can HGV drivers and van couriers claim overnight allowances and subsistence?", a: "Yes. HGV drivers and van couriers who stay away from home overnight can claim HMRC's approved subsistence rates: up to £26 per night in the UK (or higher for overseas travel). You can also claim meal allowances when working away from your normal base. Vehicle running costs, fuel, tolls, and ferry costs are also allowable. Phoenix Tax Accountancy has extensive experience with transport sector tax returns and ensures HGV drivers, van couriers, and logistics workers claim every allowable expense." },
  { q: "What is the trading allowance and does it affect online sellers?", a: "The trading allowance is a £1,000 tax-free allowance for self-employed income and casual trading. If your gross trading income is below £1,000, you do not need to declare it or pay tax on it. If your income exceeds £1,000, you must register for Self Assessment. You can choose to deduct the £1,000 trading allowance instead of your actual expenses — but this is only beneficial if your actual expenses are less than £1,000. Phoenix Tax Accountancy advises online sellers on the most tax-efficient approach for their specific circumstances." },
  { q: "How far back can I claim a tax refund from HMRC?", a: "You can claim a tax refund from HMRC going back up to 4 tax years. For example, in the 2025/26 tax year, you can still claim refunds for 2021/22, 2022/23, 2023/24, and 2024/25. CIS sub-contractors who have overpaid tax, self-employed workers who have not claimed all their expenses, and employees who have overpaid PAYE tax may all be entitled to refunds. Phoenix Tax Accountancy can review your previous tax years and submit amended returns or repayment claims on your behalf." },
  { q: "Is Phoenix Tax Accountancy regulated and qualified?", a: "Phoenix Tax Accountancy is a UK-based accountancy practice with qualified accountants experienced in Self Assessment, CIS, MTD ITSA, and industry-specific tax for tradespeople, drivers, couriers, and online sellers. We handle all client data in accordance with GDPR and UK data protection regulations. All work is carried out by qualified professionals — not automated software — ensuring accuracy and maximising your tax position. Contact us at info@phoenixtaxaccountancy.co.uk or visit www.phoenixtaxaccountancy.co.uk for more information." },
  { q: "How do I get started with Phoenix Tax Accountancy?", a: "Getting started is simple. Fill in the free consultation form on this page, call us on 0751 807 5357, email info@phoenixtaxaccountancy.co.uk, or message us directly on WhatsApp. We'll arrange a free initial consultation, gather your documents and information, and provide a fixed-price quote before we begin any work. Most returns are completed within 5–10 working days of receiving all required information." },
];

// ── Main Component ────────────────────────────────────────────
export default function PhoenixMtdItsaCampaign() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const scrollToForm = () => document.getElementById("mtd-itsa-enquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <Layout>
      <div className="mtd-itsa-page" style={{ fontFamily: "'Inter', sans-serif", color: "#1a1a2e", background: "#fff" }}>

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: "#1a1a2e", minHeight: "88vh" }}>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${HERO_BG})`, opacity: 0.25 }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(26,26,46,0.92) 0%, rgba(26,26,46,0.75) 100%)" }} />

        <div className="relative z-10 py-16 lg:py-24" style={{ maxWidth: "1400px", margin: "0 auto", paddingLeft: "1.5rem", paddingRight: "1.5rem" }}>
          <div className="flex flex-col lg:grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">

            {/* Left copy */}
            <div className="text-center animate-fade-up lg:col-span-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-5"
                style={{ background: "rgba(214,48,49,0.2)", border: "1px solid rgba(214,48,49,0.5)", color: "#ff6b6b" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                MTD ITSA & Self Assessment Specialists
              </div>

              <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(1.9rem,4.5vw,3rem)", lineHeight: 1.2, color: "#fff" }}>
                Get Your UK Tax Return Filed{" "}
                <span style={{ color: "#d63031" }}>Accurately</span>
                {" "}— Without HMRC Stress
              </h1>

              <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.78)" }}>
                Phoenix Tax Accountancy Ltd — UK-based accountants specialising in Self Assessment and MTD ITSA for tradespeople, drivers, couriers, online sellers and sole traders.
              </p>

              <ul className="mt-6 space-y-2.5 text-left max-w-md mx-auto">
                {[
                  "Avoid HMRC penalties with accurate, on-time filing",
                  "CIS refunds, mileage claims & trade expense specialists",
                  "Fixed pricing from £150 — no hidden fees",
                  "MTD ITSA ready — quarterly digital filing support",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckSvg color="#d63031" />
                    <span style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.9rem" }}>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3 justify-center">
                <button onClick={scrollToForm} className="btn-red px-6 py-3 rounded-md text-sm font-bold">
                  Get My Tax Return Filed →
                </button>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                  className="btn-whatsapp px-6 py-3 rounded-md text-sm font-bold">
                  <WaSvg />
                  WhatsApp Us
                </a>
              </div>

              {/* Trust badges */}
              <div className="mt-7 flex flex-wrap gap-4 justify-center">
                {["HMRC Compliant", "Secure & Confidential", "UK-Based Accountants"].map(b => (
                  <div key={b} className="flex items-center gap-1.5 text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>
                    <svg className="w-4 h-4" style={{ color: "#c9a84c" }} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {b}
                  </div>
                ))}
              </div>
            </div>

            <aside id="mtd-itsa-enquiry" className="w-full lg:col-span-3" aria-label="MTD ITSA free consultation form">
              <EnquiryForm
                serviceTitle="Get MTD ITSA Support"
                urgencyMessage="Need help with quarterly digital records or a Self Assessment deadline? Ask for a no-obligation MTD ITSA consultation."
              />
            </aside>

          </div>
        </div>
      </section>

      {/* ── INDUSTRY STRIP ────────────────────────────────── */}
      <section style={{ background: "#d63031" }}>
        <div className="container py-4">
          <div className="flex flex-wrap items-center justify-center gap-2 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-white opacity-80 mr-1">We Specialise In:</span>
            {INDUSTRIES.map(ind => (
              <span key={ind.label} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
                style={{ background: "rgba(255,255,255,0.2)", color: "#fff" }}>
                <CampaignMark kind={ind.kind} compact /> {ind.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO WE HELP ───────────────────────────────────── */}
      <section className="py-20 section-light">
        <div className="container">
          <div className="text-center mb-12">
            <span className="section-label">Targeted Expertise</span>
            <h2 className="text-3xl lg:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a2e" }}>
              Who We Help
            </h2>
            <div className="red-divider" />
            <p className="mt-4 text-base max-w-2xl mx-auto" style={{ color: "#6c757d" }}>
              We understand the unique tax challenges faced by each industry. Our specialists know exactly what you can claim.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHO_WE_HELP.map(item => (
              <div key={item.title} className="card-white p-6 text-center">
                <div className="mb-3"><CampaignMark kind={item.kind} /></div>
                <span className="inline-block px-2 py-0.5 rounded text-sm font-semibold mb-2"
                  style={{ background: "rgba(214,48,49,0.08)", color: "#d63031" }}>
                  {item.highlight}
                </span>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Inter', sans-serif", color: "#1a1a2e" }}>{item.title}</h3>
                <p className="text-base leading-relaxed" style={{ color: "#6c757d" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MTD ITSA FULL DETAIL SECTION ─────────────────── */}
      <section className="relative py-20 overflow-hidden" style={{ background: "#1a1a2e" }}>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${INDUSTRY_BG})`, opacity: 0.15 }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(26,26,46,0.96),rgba(26,26,46,0.88))" }} />
        <div className="container relative z-10">

          {/* Heading */}
          <div className="text-center mb-8">
            <span className="section-label-gold">Making Tax Digital</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              MTD ITSA — Are You Ready?
            </h2>
            <div className="red-divider" />
          </div>

          {/* What is MTD ITSA intro */}
          <div className="max-w-4xl mx-auto mb-8 rounded-xl p-6" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.25)" }}>
            <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>What Is MTD ITSA?</h3>
            <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.82)" }}>
              Making Tax Digital for Income Tax Self Assessment (MTD ITSA) is HMRC&apos;s mandatory programme requiring eligible
              taxpayers to maintain <strong style={{ color: "#fff" }}>digital records</strong> and submit{" "}
              <strong style={{ color: "#fff" }}>quarterly income &amp; expense updates</strong> through HMRC-approved
              software — replacing the traditional once-a-year Self Assessment tax return.
            </p>
          </div>

          {/* Rollout Table */}
          <div className="mtd-itsa-rollout max-w-4xl mx-auto mb-8 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(201,168,76,0.3)" }}>
            <div className="grid grid-cols-3 text-sm font-bold" style={{ background: "rgba(26,26,46,0.95)", borderBottom: "1px solid rgba(201,168,76,0.3)" }}>
              <div className="px-4 py-3" style={{ color: "#c9a84c" }}>Who</div>
              <div className="px-4 py-3 text-center" style={{ color: "#c9a84c" }}>Date</div>
              <div className="px-4 py-3 text-center" style={{ color: "#c9a84c" }}>Status</div>
            </div>
            {[
              { who: "Self-employed / landlord income > £50,000", date: "6 April 2026", status: "MANDATORY NOW", statusColor: "#d63031", bg: "rgba(214,48,49,0.08)" },
              { who: "Self-employed / landlord income > £30,000", date: "6 April 2027", status: "Upcoming", statusColor: "#c9a84c", bg: "rgba(201,168,76,0.05)" },
              { who: "Self-employed / landlord income > £20,000", date: "6 April 2028", status: "Planned", statusColor: "rgba(255,255,255,0.65)", bg: "transparent" },
              { who: "Partnerships (general)", date: "TBC by HMRC", status: "Future", statusColor: "rgba(255,255,255,0.4)", bg: "transparent" },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-3 text-sm" style={{ background: row.bg, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="px-4 py-3.5" style={{ color: "rgba(255,255,255,0.85)" }}>{row.who}</div>
                <div className="px-4 py-3.5 text-center" style={{ color: "rgba(255,255,255,0.7)" }}>{row.date}</div>
                <div className="px-4 py-3.5 text-center font-bold" style={{ color: row.statusColor }}>{row.status}</div>
              </div>
            ))}
          </div>

          <p className="max-w-4xl mx-auto mb-8 text-center text-sm" style={{ color: "rgba(255,255,255,0.68)" }}>
            Eligibility depends on your qualifying income and circumstances. Check the current{" "}
            <a href="https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax" target="_blank" rel="noopener noreferrer" style={{ color: "#c9a84c", fontWeight: 700, textDecoration: "underline" }}>
              HMRC MTD for Income Tax guidance
            </a>{" "}
            before acting.
          </p>

          {/* 4-Step Process */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { num: "1", title: "Register", desc: "Sign up via HMRC online account before your start date" },
                { num: "2", title: "Digital Records", desc: "Keep records using MTD-compatible accounting software" },
                { num: "3", title: "Quarterly Updates", desc: "Submit 4 quarterly summaries of income & expenses" },
                { num: "4", title: "Final Declaration", desc: "Replace annual return — submit by 31 Jan each year" },
              ].map(step => (
                <div key={step.num} className="rounded-xl p-5 text-center" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <div className="text-4xl font-bold mb-2" style={{ color: "#c9a84c", fontFamily: "'Playfair Display', serif" }}>{step.num}</div>
                  <div className="text-base font-bold text-white mb-2">{step.title}</div>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quarterly Deadlines Table */}
          <div className="mtd-itsa-deadlines max-w-4xl mx-auto mb-10 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(201,168,76,0.3)" }}>
            <div className="px-5 py-3 text-center font-bold text-sm tracking-widest uppercase" style={{ background: "rgba(201,168,76,0.18)", color: "#c9a84c", borderBottom: "1px solid rgba(201,168,76,0.3)" }}>
              Quarterly Submission Deadlines
            </div>
            <div className="grid grid-cols-5 mtd-itsa-deadline-grid">
              {["Q1", "Q2", "Q3", "Q4", "Final Decl."].map(h => (
                <div key={h} className="px-2 py-3 text-center text-xs font-bold text-white" style={{ background: "rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.1)", borderRight: "1px solid rgba(255,255,255,0.07)" }}>{h}</div>
              ))}
              {["6 Apr – 5 Jul", "6 Jul – 5 Oct", "6 Oct – 5 Jan", "6 Jan – 5 Apr", "Full tax year"].map(d => (
                <div key={d} className="px-2 py-2.5 text-center text-xs" style={{ color: "rgba(255,255,255,0.65)", borderBottom: "1px solid rgba(255,255,255,0.07)", borderRight: "1px solid rgba(255,255,255,0.07)" }}>{d}</div>
              ))}
              {["Due: 5 Aug", "Due: 5 Nov", "Due: 5 Feb", "Due: 5 May", "Due: 31 Jan next year"].map(d => (
                <div key={d} className="px-1 py-3 text-center text-xs font-bold" style={{ color: "#d63031", borderRight: "1px solid rgba(255,255,255,0.07)" }}>{d}</div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <p className="text-base max-w-2xl mx-auto mb-6" style={{ color: "rgba(255,255,255,0.75)" }}>
              Phoenix Tax Accountancy will set you up with the right MTD-compatible software, manage all your quarterly submissions, and ensure full HMRC compliance — so you never miss a deadline or face a penalty.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button onClick={scrollToForm} className="btn-red px-6 py-3 rounded-md font-bold text-sm">
                Get Free MTD Consultation →
              </button>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                className="btn-whatsapp px-6 py-3 rounded-md font-bold text-sm">
                <WaSvg /> WhatsApp for MTD Info
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────── */}
      <section className="py-20 section-white">
        <div className="container">
          <div className="text-center mb-12">
            <span className="section-label">Simple Process</span>
            <h2 className="text-3xl lg:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a2e" }}>
              Our Simple 3-Step Process
            </h2>
            <div className="red-divider" />
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            {[
              { num: "1", title: "Submit Your Details", desc: "Fill out our form or give us a call. We gather the information needed to get started — no jargon, no confusion." },
              { num: "2", title: "We Prepare Your Return", desc: "Our qualified accountants review your information, claim every allowable expense, and prepare your tax return accurately." },
              { num: "3", title: "We File with HMRC", desc: "We submit your return to HMRC and send you confirmation. You'll know exactly what tax you owe and when to pay." },
            ].map(step => (
              <div key={step.num} className="relative">
                <div className="step-number">{step.num}</div>
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto -mt-4 mb-4"
                  style={{ background: "#d63031" }}>
                  {step.num}
                </div>
                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a2e" }}>{step.title}</h3>
                <p className="text-base leading-relaxed" style={{ color: "#6c757d" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ───────────────────────────────────────── */}
      <section className="py-20 section-light">
        <div className="container">
          <div className="text-center mb-12">
            <span className="section-label">Transparent Pricing</span>
            <h2 className="text-3xl lg:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a2e" }}>
              Fixed Fees. No Surprises.
            </h2>
            <div className="red-divider" />
              <p className="mt-4 text-base" style={{ color: "#6c757d" }}>
              Self Assessment pricing starts from £150 — exact fee depends on your turnover and complexity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PRICING.map(plan => (
              <div key={plan.name} className={`pricing-card p-6 flex flex-col text-center ${plan.featured ? "featured" : ""}`}>
                {plan.featured && (
                  <div className="mb-3">
                    <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white"
                      style={{ background: "#d63031" }}>Most Popular</span>
                  </div>
                )}
                <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a2e" }}>{plan.name}</h3>
                <p className="text-sm mb-4" style={{ color: "#6c757d" }}>{plan.desc}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#d63031" }}>{plan.price}</span>
                  <span className="text-sm ml-1" style={{ color: "#999" }}>{plan.note}</span>
                </div>
                <ul className="space-y-2 mb-8 flex-1 text-left">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-base" style={{ color: "#444" }}>
                      <svg className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#d63031" }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <button onClick={scrollToForm} className={`w-full py-3 rounded-md font-bold text-sm ${plan.featured ? "btn-red" : "btn-outline-red"}`}>
                  Review My Filing Position →
                </button>
              </div>
            ))}
          </div>
          <p className="text-center text-xs mt-5" style={{ color: "#999" }}>
            *Prices exclude VAT. Additional charges may apply for complex cases. Contact us for a personalised quote.
          </p>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────── */}
      <section className="py-20 section-light">
        <div className="container">
          <div className="text-center mb-12">
            <span className="section-label">Our Promise</span>
            <h2 className="text-3xl lg:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a2e" }}>
              Why Choose Phoenix Tax Accountancy
            </h2>
            <div className="red-divider" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {[
              { kind: "adviser" as const, title: "UK-Based Qualified Accountants", desc: "Fully qualified team based in the UK, with deep knowledge of HMRC requirements and industry-specific tax rules." },
              { kind: "deadline" as const, title: "Deadline-Aware Support", desc: "We work to prepare returns and digital records in time for the relevant filing deadline." },
              { kind: "secure" as const, title: "Secure & Confidential", desc: "Your data is handled securely with strict adherence to GDPR and data protection regulations." },
              { kind: "records" as const, title: "Accurate Expense Records", desc: "We review the information available so legitimate business expenses and deductions are recorded correctly." },
            ].map(item => (
              <div key={item.title} className="card-white p-6 text-center">
                <div className="mb-3"><CampaignMark kind={item.kind} /></div>
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "'Inter', sans-serif", color: "#1a1a2e" }}>{item.title}</h3>
                <p className="text-base leading-relaxed" style={{ color: "#6c757d" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MTD ───────────────────────────────────────────── */}
      <section className="py-20 section-white">
        <div className="container max-w-3xl">
          <div className="text-center mb-12">
            <span className="section-label">Common Questions</span>
            <h2 className="text-3xl lg:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a2e" }}>
              Frequently Asked Questions
            </h2>
            <div className="red-divider" />
          </div>
          <div className="space-y-2">
            {FAQS.map((faq, i) => (
              <div key={i} className="faq-item rounded-lg overflow-hidden" style={{ background: "#fff", border: "1px solid #eee" }}>
                <button className="w-full text-left px-5 py-4 flex items-start justify-between gap-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span className="text-base font-semibold leading-relaxed" style={{ color: "#1a1a2e" }}>{faq.q}</span>
                  <svg className={`w-5 h-5 flex-shrink-0 mt-0.5 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                    style={{ color: "#d63031" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4">
                    <p className="text-base leading-relaxed" style={{ color: "#555" }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────── */}
      <section className="py-20 mtd-final-action" style={{ background: "linear-gradient(105deg, #7a1f2c, #bd2d30 58%, #d63031)" }}>
        <div className="container text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Need to file, catch up or prepare for MTD ITSA?
          </h2>
          <p className="text-base text-white mb-8 max-w-xl mx-auto" style={{ opacity: 0.88 }}>
            Discuss your records, deadlines and filing position with a qualified UK accountant before your next HMRC action.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={scrollToForm}
              className="px-7 py-3.5 rounded-md text-sm font-bold text-red-600 bg-white hover:bg-gray-50 transition-colors shadow-lg">
              Fill Out Form Above →
            </button>
            <a href={`tel:${PHONE}`}
              className="flex items-center gap-2 px-7 py-3.5 rounded-md text-sm font-bold text-white transition-all hover:opacity-90"
              style={{ background: "rgba(255,255,255,0.2)", border: "2px solid rgba(255,255,255,0.5)" }}>
              <PhoneSvg /> Call: {PHONE_DISPLAY}
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
              className="btn-whatsapp px-7 py-3.5 rounded-md text-sm font-bold">
              <WaSvg /> WhatsApp Us
            </a>
          </div>
          <p className="mt-5 text-sm text-white" style={{ opacity: 0.7 }}>
            Or email us at{" "}
            <a href={`mailto:${EMAIL}`} className="underline hover:opacity-90">{EMAIL}</a>
          </p>
        </div>
      </section>

      </div>
    </Layout>
  );
}
