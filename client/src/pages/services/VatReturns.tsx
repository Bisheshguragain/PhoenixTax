import ServicePageTemplate from "@/components/ServicePageTemplate";

const schema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "VAT Returns Service",
  "provider": { "@type": "AccountingService", "name": "Phoenix Tax Accountancy", "telephone": "+447518075357" },
  "areaServed": ["Hounslow","West London","Birmingham","Dudley","Wolverhampton"],
  "description": "MTD-compliant VAT return preparation and filing for businesses in West London, Birmingham and Wolverhampton. VAT registration, deregistration, flat rate scheme and margin scheme advice.",
  "url": "https://www.phoenixtaxaccountancy.co.uk/services/vat-returns"
});

export default function VatReturnsPage() {
  return (
    <ServicePageTemplate
      pageTitle="VAT Returns Service in Hounslow, Birmingham & Wolverhampton | Phoenix Tax"
      metaDescription="MTD-compliant VAT return preparation and filing for businesses in Hounslow, West London, Birmingham, Dudley and Wolverhampton. VAT registration, flat rate scheme, margin scheme. Free consultation."
      keywords="VAT returns Hounslow, VAT returns Birmingham, VAT returns Wolverhampton, MTD VAT, Making Tax Digital, VAT registration UK, flat rate VAT scheme, VAT accountant West London"
      canonicalPath="/services/vat-returns"
      schemaService={schema}
      breadcrumbLabel="VAT Returns"
      badgeText="MTD-Compliant VAT Returns — West London & West Midlands"
      heroTitle="Accurate MTD-Compliant VAT Returns for Businesses in West London & West Midlands"
      heroSubtitle="Phoenix Tax Accountancy prepares and files VAT returns for businesses across Hounslow, Birmingham, Dudley and Wolverhampton. We ensure full Making Tax Digital (MTD) compliance, minimise your VAT liability, and handle HMRC on your behalf."
      heroUrgency="VAT returns are due one month and seven days after the end of your VAT period. Missing the deadline triggers a £200 penalty plus interest. Don't risk it — contact us today."
      intro="Value Added Tax (VAT) is one of the most complex areas of UK taxation, with multiple schemes, rates and rules that change regularly. Phoenix Tax Accountancy takes the stress out of VAT compliance for businesses across West London, Hounslow, Birmingham, Dudley and Wolverhampton. Our VAT specialists ensure your returns are accurate, filed on time, and fully compliant with HMRC's Making Tax Digital (MTD) requirements. We also advise on the most tax-efficient VAT scheme for your business — whether that's the standard rate, flat rate scheme, cash accounting, annual accounting, or margin scheme for second-hand goods dealers."
      benefits={[
        { icon: "📋", title: "VAT Return Preparation & Filing", desc: "Accurate preparation and submission of quarterly or monthly VAT returns via MTD-compliant software." },
        { icon: "📱", title: "Making Tax Digital (MTD) Compliance", desc: "Full MTD setup and compliance — we ensure your business meets HMRC's digital record-keeping requirements." },
        { icon: "🔢", title: "VAT Registration", desc: "VAT registration with HMRC when your turnover exceeds the threshold (£90,000) or voluntarily when beneficial." },
        { icon: "❌", title: "VAT Deregistration", desc: "Handling VAT deregistration when your turnover falls below the threshold or you cease trading." },
        { icon: "💰", title: "Flat Rate Scheme Advice", desc: "Assessment of whether the VAT Flat Rate Scheme would save your business money, and full setup if appropriate." },
        { icon: "🛒", title: "Margin Scheme (Second-Hand Goods)", desc: "Specialist VAT margin scheme accounting for dealers in second-hand goods, art, antiques and collectibles." },
      ]}
      whatWeOffer={[
        "Quarterly and monthly VAT return preparation and filing",
        "Making Tax Digital (MTD) compliance setup",
        "VAT registration with HMRC",
        "VAT deregistration handling",
        "Flat rate scheme assessment and setup",
        "Cash accounting scheme advice",
        "Annual accounting scheme advice",
        "VAT margin scheme for second-hand goods",
        "EC Sales List and Intrastat declarations",
        "VAT health checks and error correction",
        "HMRC VAT enquiry representation",
        "Import and export VAT advice",
      ]}
      whyChooseUs="Our VAT specialists have extensive experience handling VAT for businesses of all sizes — from sole traders in Hounslow to larger companies in Birmingham and Wolverhampton. We stay up to date with all HMRC VAT changes and MTD requirements so you don't have to. We proactively review your VAT position to identify savings and ensure you're on the most tax-efficient scheme. Romanian-speaking advisors are available for our Romanian community clients."
      faqs={[
        { q: "When do I need to register for VAT?", a: "You must register for VAT when your taxable turnover exceeds £90,000 in any 12-month period, or if you expect it to exceed this threshold in the next 30 days. You can also register voluntarily if your turnover is below the threshold — this can be beneficial if your customers are VAT-registered businesses." },
        { q: "What is Making Tax Digital (MTD) for VAT?", a: "MTD for VAT requires all VAT-registered businesses to keep digital records and submit VAT returns using MTD-compatible software. Phoenix Tax Accountancy handles all MTD compliance for you, including software setup and digital record-keeping." },
        { q: "What is the VAT Flat Rate Scheme?", a: "The Flat Rate Scheme allows eligible businesses to pay a fixed percentage of their turnover as VAT, rather than calculating the difference between VAT charged and VAT paid. It can simplify administration and sometimes result in a lower VAT bill. We'll assess whether it's right for your business." },
        { q: "How often do I need to file a VAT return?", a: "Most businesses file VAT returns quarterly. However, you can opt for monthly returns (useful if you regularly receive VAT refunds) or annual accounting. We'll advise on the best frequency for your business." },
        { q: "Can you help if I've made errors on previous VAT returns?", a: "Yes. We can review your previous VAT returns, identify errors, and submit voluntary disclosures to HMRC to correct them. Acting proactively often reduces or eliminates penalties." },
      ]}
    />
  );
}
