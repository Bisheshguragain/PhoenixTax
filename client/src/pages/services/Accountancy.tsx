import ServicePageTemplate from "@/components/ServicePageTemplate";

const schema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Accountancy Services",
  "provider": { "@type": "AccountingService", "name": "Phoenix Tax Accountancy", "telephone": "+447518075357" },
  "areaServed": ["Hounslow","West London","Birmingham","Dudley","Wolverhampton"],
  "description": "Professional accountancy services including annual accounts, bookkeeping, management accounts and cloud accounting for sole traders, partnerships and limited companies in West London and West Midlands.",
  "url": "https://www.phoenixtaxaccountancy.co.uk/services/accountancy"
});

export default function AccountancyPage() {
  return (
    <ServicePageTemplate
      pageTitle="Accountancy Services in Hounslow, Birmingham & Wolverhampton | Phoenix Tax"
      metaDescription="Expert accountancy services for sole traders, limited companies and partnerships in Hounslow, West London, Birmingham, Dudley and Wolverhampton. Annual accounts, bookkeeping, management reports. Free consultation."
      keywords="accountant Hounslow, accountant Birmingham, accountant Wolverhampton, small business accountant West London, annual accounts, bookkeeping services, cloud accounting, limited company accountant"
      canonicalPath="/services/accountancy"
      schemaService={schema}
      breadcrumbLabel="Accountancy Services"
      badgeText="Accountants in Hounslow, Birmingham & Wolverhampton"
      heroTitle="Professional Accountancy Services for Businesses Across West London & West Midlands"
      heroSubtitle="Phoenix Tax Accountancy provides comprehensive accountancy services for sole traders, limited companies, partnerships and startups in Hounslow, Birmingham, Dudley and Wolverhampton. From annual accounts to cloud bookkeeping — we keep your finances in perfect order."
      heroUrgency="Year-end accounts deadlines are approaching. Late filing with Companies House results in automatic penalties starting at £150. Contact us today to avoid fines."
      intro="Running a business is demanding enough without the burden of complex accounting. Phoenix Tax Accountancy offers a complete range of accountancy services designed to keep your business compliant, your finances clear, and your tax bill minimised. Whether you are a sole trader in Hounslow, a limited company in Birmingham, or a growing business in Wolverhampton, our qualified accountants provide the expertise you need at a price you can afford. We use cloud accounting software including Xero, QuickBooks and FreeAgent to give you real-time visibility of your finances, while ensuring your statutory obligations are met accurately and on time."
      benefits={[
        { icon: "📊", title: "Annual Accounts Preparation", desc: "Professionally prepared statutory accounts for sole traders, partnerships and limited companies, filed accurately with HMRC and Companies House." },
        { icon: "📚", title: "Bookkeeping Services", desc: "Regular bookkeeping to keep your records up to date, whether weekly, monthly or quarterly — using cloud software or traditional methods." },
        { icon: "☁️", title: "Cloud Accounting Setup", desc: "Xero, QuickBooks and FreeAgent setup and training so you can manage your finances in real time from anywhere." },
        { icon: "📈", title: "Management Accounts", desc: "Monthly or quarterly management reports giving you the financial insight to make confident business decisions." },
        { icon: "🏢", title: "Limited Company Accounts", desc: "Full statutory accounts and Corporation Tax returns (CT600) for limited companies, filed with Companies House and HMRC." },
        { icon: "💡", title: "Tax Planning & Advice", desc: "Proactive tax planning to minimise your liability and maximise your take-home pay within HMRC rules." },
      ]}
      whatWeOffer={[
        "Annual statutory accounts preparation and filing",
        "Weekly, monthly and quarterly bookkeeping",
        "Cloud accounting software setup (Xero, QuickBooks, FreeAgent)",
        "Management accounts and financial reporting",
        "Corporation Tax return (CT600) preparation and filing",
        "Confirmation statement filing with Companies House",
        "Director's salary and dividend planning",
        "CIS (Construction Industry Scheme) accounting",
        "Sole trader accounts and self assessment",
        "Partnership accounts preparation",
        "Cash flow forecasting and budgeting",
        "Business startup accounting advice",
      ]}
      whyChooseUs="Phoenix Tax Accountancy combines deep UK tax knowledge with a personal, approachable service. Our team serves clients across Hounslow, West London, Birmingham, Dudley and Wolverhampton — and we offer Romanian-language support for our Romanian community clients. We provide fixed, transparent pricing with no hidden fees, and we work proactively to minimise your tax liability. Whether you need a one-off set of accounts or ongoing monthly support, we tailor our service to your exact needs."
      faqs={[
        { q: "How much does it cost to prepare annual accounts?", a: "Our annual accounts service starts from £250 for sole traders and from £450 for limited companies. Fees depend on the complexity and volume of transactions. We always agree a fixed price upfront with no hidden charges. Contact us for a free quote." },
        { q: "Do I need an accountant if I use cloud accounting software?", a: "Cloud software like Xero or QuickBooks is a great tool, but it doesn't replace a qualified accountant. We review your records, identify errors, ensure compliance, and prepare your statutory accounts and tax returns correctly — saving you time and reducing your tax bill." },
        { q: "Can you take over from my existing accountant?", a: "Yes. We handle the professional handover process smoothly and efficiently. We'll contact your previous accountant for all necessary information and ensure a seamless transition with no disruption to your business." },
        { q: "Do you offer accountancy services in Romanian? / Oferiți servicii de contabilitate în română?", a: "Da! Phoenix Tax Accountancy oferă servicii complete de contabilitate în limba română. Suntem specializați în ajutorarea clienților români din Londra, Birmingham, Wolverhampton și întreaga Anglie." },
        { q: "What is the deadline for filing limited company accounts?", a: "Limited company accounts must be filed with Companies House within 9 months of your company's financial year end. Corporation Tax returns must be filed with HMRC within 12 months. Late filing incurs automatic penalties — contact us well in advance of your deadline." },
      ]}
    />
  );
}
