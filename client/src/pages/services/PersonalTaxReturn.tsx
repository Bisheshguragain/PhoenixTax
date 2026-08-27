import ServicePageTemplate from "@/components/ServicePageTemplate";

const schema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Personal Tax Return",
  "provider": { "@type": "AccountingService", "name": "Phoenix Tax Accountancy", "telephone": "+447518075357" },
  "areaServed": ["Hounslow","West London","Birmingham","Dudley","Wolverhampton"],
  "description": "Personal income tax returns for employees, directors, investors and individuals with multiple income sources in West London, Birmingham and Wolverhampton.",
  "url": "https://www.phoenixtaxaccountancy.co.uk/services/personal-tax-return"
});

export default function PersonalTaxReturnPage() {
  return (
    <ServicePageTemplate
      pageTitle="Personal Tax Return Service in Hounslow, Birmingham & Wolverhampton | Phoenix Tax"
      metaDescription="Personal income tax returns for employees, directors, investors and individuals with multiple income sources in Hounslow, West London, Birmingham, Dudley and Wolverhampton. Free consultation."
      keywords="personal tax return Hounslow, personal tax return Birmingham, personal tax return Wolverhampton, income tax return West London, director tax return, higher earner tax return, tax return accountant"
      canonicalPath="/services/personal-tax-return"
      schemaService={schema}
      breadcrumbLabel="Personal Tax Return"
      badgeText="Personal Tax Returns — West London & West Midlands"
      heroTitle="Personal Tax Return Service — Hounslow, Birmingham & Wolverhampton"
      heroSubtitle="Phoenix Tax Accountancy prepares personal income tax returns for employees, company directors, investors, higher earners and individuals with multiple income sources across West London, Birmingham, Dudley and Wolverhampton."
      heroUrgency="HMRC is increasingly using data from employers, banks and third parties to identify individuals who should be filing a tax return but aren't. If you receive a notice to file, you must respond. Contact us today."
      intro="Many people assume that if they are employed and pay tax through PAYE, they don't need to file a personal tax return. However, there are many circumstances where HMRC requires you to file — and failing to do so can result in significant penalties and interest. Phoenix Tax Accountancy provides a comprehensive personal tax return service for individuals across Hounslow, West London, Birmingham, Dudley and Wolverhampton. Whether you're a company director with dividend income, a higher earner subject to the High Income Child Benefit Charge, an investor with capital gains, or someone with foreign income — we ensure your personal tax affairs are fully compliant and optimised."
      benefits={[
        { icon: "👤", title: "Employee Tax Returns", desc: "Personal tax returns for employees with multiple employments, benefits in kind, or income above £100,000." },
        { icon: "🏢", title: "Director Tax Returns", desc: "Tax returns for company directors receiving salary and dividends, with full tax planning advice." },
        { icon: "📈", title: "Investment Income", desc: "Returns covering dividends, interest, unit trusts and other investment income, with full use of allowances." },
        { icon: "💹", title: "Capital Gains Tax", desc: "Capital gains tax calculations and reporting for property sales, share disposals and other asset sales." },
        { icon: "🌍", title: "Foreign Income", desc: "Returns for individuals with overseas income, foreign pensions, or non-domicile status." },
        { icon: "👶", title: "Child Benefit Tax Charge", desc: "High Income Child Benefit Charge calculations and returns for earners over £60,000." },
      ]}
      whatWeOffer={[
        "Personal income tax return preparation and filing",
        "Multiple employment income returns",
        "Company director salary and dividend returns",
        "Investment income — dividends, interest and unit trusts",
        "Capital gains tax — property, shares and assets",
        "Rental income and property investment returns",
        "Foreign income and overseas pension returns",
        "High Income Child Benefit Charge returns",
        "Non-domicile and overseas aspects",
        "Gift Aid and charitable donation relief",
        "Pension contribution relief claims",
        "Marriage allowance transfers",
        "HMRC payment on account management",
        "Tax underpayment and overpayment resolution",
      ]}
      whyChooseUs="Personal tax is an area where getting things wrong — or not filing at all — can be very costly. HMRC's Connect system cross-references data from employers, banks, Land Registry and HMRC's own records to identify discrepancies. Our personal tax specialists ensure your return is complete, accurate and takes full advantage of every relief and allowance available. We serve clients across Hounslow, West London, Birmingham, Dudley and Wolverhampton, with Romanian-language support available."
      faqs={[
        { q: "Do I need to file a personal tax return if I'm employed?", a: "You may need to file even if you're employed and pay tax through PAYE. You must file if you earn over £100,000, have untaxed income (rental, investments, foreign income), are a company director, have capital gains, or are subject to the High Income Child Benefit Charge. Contact us for a free assessment." },
        { q: "What is the High Income Child Benefit Charge?", a: "If you or your partner earn over £60,000 and receive Child Benefit, you must pay back some or all of it through a tax charge. This must be reported via self assessment. Many people are unaware of this charge and face unexpected tax bills and penalties." },
        { q: "I received a P800 from HMRC — what should I do?", a: "A P800 is HMRC's calculation of your tax position for the year. If it shows you owe tax, you must pay it — or dispute it if you believe it's wrong. We can review your P800, check HMRC's calculation, and handle any dispute on your behalf." },
        { q: "Can you help with undeclared income from previous years?", a: "Yes. We can help you make a voluntary disclosure to HMRC for previously undeclared income. Acting proactively typically results in significantly reduced penalties compared to waiting for HMRC to investigate. Contact us for confidential advice." },
      ]}
    />
  );
}
