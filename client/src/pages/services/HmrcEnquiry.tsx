import ServicePageTemplate from "@/components/ServicePageTemplate";

const schema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "HMRC Tax Enquiry Defence",
  "provider": { "@type": "AccountingService", "name": "Phoenix Tax Accountancy", "telephone": "+447518075357" },
  "areaServed": ["Hounslow","West London","Birmingham","Dudley","Wolverhampton"],
  "description": "Expert representation during HMRC investigations, compliance checks and tax enquiries for individuals and businesses in West London, Birmingham and Wolverhampton.",
  "url": "https://www.phoenixtaxaccountancy.co.uk/services/hmrc-tax-enquiry-defence"
});

export default function HmrcEnquiryPage() {
  return (
    <ServicePageTemplate
      pageTitle="HMRC Tax Enquiry Defence in Hounslow, Birmingham & Wolverhampton | Phoenix Tax"
      metaDescription="Expert HMRC tax enquiry defence and investigation representation for individuals and businesses in Hounslow, West London, Birmingham, Dudley and Wolverhampton. COP9, compliance checks, penalty negotiation. Urgent help available."
      keywords="HMRC tax enquiry defence Hounslow, HMRC investigation Birmingham, HMRC enquiry Wolverhampton, tax investigation defence West London, COP9 investigation, HMRC compliance check, tax enquiry accountant"
      canonicalPath="/services/hmrc-tax-enquiry-defence"
      schemaService={schema}
      breadcrumbLabel="HMRC Tax Enquiry Defence"
      badgeText="Urgent — HMRC Investigation Help Available Now"
      heroTitle="HMRC Tax Enquiry Defence — Expert Representation in West London & West Midlands"
      heroSubtitle="If HMRC has opened an investigation into your tax affairs, you need expert representation immediately. Phoenix Tax Accountancy stands between you and HMRC — handling all correspondence, negotiations and appeals for clients in Hounslow, Birmingham, Dudley and Wolverhampton."
      heroUrgency="HMRC enquiries can result in tax assessments, penalties of up to 100% of unpaid tax, and even criminal prosecution. Do not respond to HMRC without professional advice. Contact us immediately."
      intro="Receiving a letter from HMRC informing you that your tax affairs are under investigation is one of the most stressful experiences a taxpayer or business owner can face. HMRC has extensive powers to investigate tax returns, request information, and impose substantial penalties — and the process can drag on for months or even years without expert representation. Phoenix Tax Accountancy provides specialist HMRC tax enquiry defence for individuals and businesses across Hounslow, West London, Birmingham, Dudley and Wolverhampton. Our experienced team has successfully defended clients against a wide range of HMRC investigations — from routine aspect enquiries to full COP9 fraud investigations — achieving the best possible outcomes and minimising financial exposure."
      benefits={[
        { icon: "🛡️", title: "Full Enquiry Defence", desc: "Complete representation throughout full HMRC enquiries into your self assessment or company tax returns." },
        { icon: "🔍", title: "Aspect Enquiry Handling", desc: "Expert handling of HMRC aspect enquiries targeting specific areas of your tax return — income, expenses, or reliefs." },
        { icon: "⚖️", title: "COP9 Investigation Defence", desc: "Specialist representation in Code of Practice 9 (COP9) investigations — the most serious HMRC fraud investigations." },
        { icon: "📋", title: "Compliance Check Response", desc: "Professional responses to HMRC compliance checks, information requests and Schedule 36 notices." },
        { icon: "💰", title: "Penalty Negotiation", desc: "Expert negotiation to reduce or mitigate HMRC penalties, including unprompted and prompted disclosure strategies." },
        { icon: "⚡", title: "Urgent Same-Day Advice", desc: "Urgent advice available for clients who have received HMRC contact and need immediate professional guidance." },
      ]}
      whatWeOffer={[
        "Full HMRC enquiry representation and defence",
        "Aspect enquiry handling",
        "COP9 Code of Practice 9 investigation defence",
        "HMRC compliance check responses",
        "Schedule 36 information notice responses",
        "HMRC correspondence management",
        "Voluntary disclosure preparation and submission",
        "Penalty mitigation and negotiation",
        "HMRC appeal preparation and representation",
        "Tax Tribunal representation",
        "PAYE compliance check defence",
        "VAT compliance check and enquiry defence",
        "CIS compliance check handling",
        "Employer compliance review representation",
        "HMRC settlement negotiation",
      ]}
      whyChooseUs="HMRC enquiries require specialist knowledge and experience. Our team has successfully defended clients against HMRC investigations across a wide range of sectors and tax types — including construction (CIS), self-employment, property, and company tax. We know how HMRC investigators think, what they're looking for, and how to present your case in the most favourable light. We have helped clients in Hounslow, Birmingham, Wolverhampton and Dudley achieve significantly reduced assessments and penalties. Romanian-speaking advisors available — confidential and discreet service."
      faqs={[
        { q: "I've received a letter from HMRC — what should I do?", a: "Do not respond to HMRC without professional advice. The way you respond to HMRC's initial contact can significantly affect the outcome of the enquiry. Contact Phoenix Tax Accountancy immediately — we offer urgent same-day advice and will take over all communication with HMRC on your behalf." },
        { q: "What is an HMRC full enquiry?", a: "A full enquiry is when HMRC investigates your entire tax return — all income, expenses and reliefs. HMRC can open a full enquiry within 12 months of your return being filed (or longer if they suspect fraud). Full enquiries are serious and require expert representation." },
        { q: "What is a COP9 investigation?", a: "Code of Practice 9 (COP9) is HMRC's most serious investigation procedure, used when they suspect deliberate tax fraud. HMRC offers a Contractual Disclosure Facility (CDF) — you disclose all deliberate wrongdoing in exchange for immunity from criminal prosecution. This requires specialist legal and tax expertise. Contact us immediately if you receive a COP9 letter." },
        { q: "How much will an HMRC enquiry cost me?", a: "The cost of an HMRC enquiry depends on its complexity and duration. Without professional representation, you risk paying far more in tax assessments and penalties than necessary. Our fee for enquiry defence is agreed upfront and is typically far outweighed by the savings we achieve. We also advise on Tax Investigation Insurance." },
        { q: "Can HMRC go back more than 4 years?", a: "HMRC can normally only enquire into returns filed within the last 4 years. However, if HMRC believes there has been careless behaviour, they can go back 6 years. If deliberate fraud is suspected, HMRC can go back 20 years. Early professional advice is critical." },
        { q: "Can you help with undeclared income or offshore assets?", a: "Yes. We handle voluntary disclosures for previously undeclared income, offshore assets and foreign accounts. Acting proactively through HMRC's disclosure facilities typically results in significantly lower penalties than waiting for HMRC to investigate. All advice is strictly confidential." },
      ]}
    />
  );
}
