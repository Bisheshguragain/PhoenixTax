import ServicePageTemplate from "@/components/ServicePageTemplate";

const schema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Pension Filing Service",
  "provider": { "@type": "AccountingService", "name": "Phoenix Tax Accountancy", "telephone": "+447518075357" },
  "areaServed": ["Hounslow","West London","Birmingham","Dudley","Wolverhampton"],
  "description": "Workplace pension setup, auto-enrolment compliance and pension filing for small businesses in West London, Birmingham and Wolverhampton.",
  "url": "https://www.phoenixtaxaccountancy.co.uk/services/pension-filing"
});

export default function PensionFilingPage() {
  return (
    <ServicePageTemplate
      pageTitle="Pension Filing & Auto-Enrolment in Hounslow, Birmingham & Wolverhampton | Phoenix Tax"
      metaDescription="Workplace pension setup, auto-enrolment compliance and pension filing for businesses in Hounslow, West London, Birmingham, Dudley and Wolverhampton. Avoid Pensions Regulator fines. Free consultation."
      keywords="pension filing Hounslow, auto-enrolment Birmingham, workplace pension Wolverhampton, pension auto-enrolment small business, The Pensions Regulator compliance, NEST pension setup West London"
      canonicalPath="/services/pension-filing"
      schemaService={schema}
      breadcrumbLabel="Pension Filing"
      badgeText="Auto-Enrolment Compliance — West London & West Midlands"
      heroTitle="Workplace Pension Filing & Auto-Enrolment Compliance for West London & West Midlands Businesses"
      heroSubtitle="Phoenix Tax Accountancy handles workplace pension setup, auto-enrolment, contribution processing and The Pensions Regulator compliance for businesses in Hounslow, Birmingham, Dudley and Wolverhampton."
      heroUrgency="The Pensions Regulator issues fixed penalty notices of £400 for non-compliance, escalating to £10,000 per day for continued breaches. Don't risk it — get compliant today."
      intro="Workplace pension auto-enrolment is a legal requirement for all UK employers, and The Pensions Regulator (TPR) takes non-compliance very seriously. Penalties for missing your staging date, failing to enrol eligible workers, or not making the correct contributions can be severe — starting at £400 fixed penalty notices and escalating to daily fines of up to £10,000. Phoenix Tax Accountancy provides a complete pension filing and auto-enrolment compliance service for businesses across Hounslow, West London, Birmingham, Dudley and Wolverhampton, ensuring you meet all your obligations with The Pensions Regulator and your chosen pension provider."
      benefits={[
        { icon: "🏦", title: "Pension Scheme Setup", desc: "Selection and setup of a suitable workplace pension scheme (NEST, The People's Pension, Aviva, etc.) tailored to your business." },
        { icon: "👥", title: "Auto-Enrolment Processing", desc: "Assessment of eligible workers, auto-enrolment processing, and opt-out management in line with TPR requirements." },
        { icon: "💰", title: "Contribution Calculations", desc: "Accurate calculation of employer and employee pension contributions based on qualifying earnings." },
        { icon: "📋", title: "Declaration of Compliance", desc: "Completion and submission of your Declaration of Compliance to The Pensions Regulator within the required deadline." },
        { icon: "🔄", title: "Re-enrolment Management", desc: "Triennial re-enrolment of previously opted-out workers and re-declaration of compliance to TPR." },
        { icon: "📊", title: "Pension Reporting", desc: "Regular pension contribution reports and employee communications as required by legislation." },
      ]}
      whatWeOffer={[
        "Workplace pension scheme selection and setup",
        "Auto-enrolment eligibility assessment",
        "Worker categorisation (eligible, non-eligible, entitled)",
        "Auto-enrolment letters and communications to employees",
        "Opt-out and opt-in processing",
        "Monthly pension contribution submissions",
        "Declaration of Compliance to The Pensions Regulator",
        "Triennial re-enrolment management",
        "Re-declaration of compliance",
        "NEST, The People's Pension and Aviva pension management",
        "Pension contribution reconciliation",
        "TPR compliance audit support",
      ]}
      whyChooseUs="Pension auto-enrolment compliance is an area where many small businesses fall foul of The Pensions Regulator — often without realising it. Our team has helped businesses across Hounslow, Birmingham, Wolverhampton and Dudley achieve and maintain full compliance. We handle everything from initial setup to ongoing monthly contributions and triennial re-enrolment, so you never have to worry about pension compliance again. Romanian-speaking support available."
      faqs={[
        { q: "When do I need to auto-enrol my employees into a pension?", a: "New employers must set up a pension scheme immediately when they take on their first member of staff. Existing employers have a staging date set by The Pensions Regulator. You must auto-enrol all eligible workers (aged 22-66, earning over £10,000 per year) into a qualifying pension scheme." },
        { q: "What are the minimum pension contribution rates?", a: "The minimum total contribution is 8% of qualifying earnings, of which at least 3% must come from the employer. Qualifying earnings are between £6,240 and £50,270 per year (2024/25). We ensure your contributions are calculated correctly every pay period." },
        { q: "What happens if I miss my auto-enrolment deadline?", a: "The Pensions Regulator can issue a fixed penalty notice of £400, escalating to daily fines of £50-£10,000 depending on the number of employees. We can help you get compliant quickly and minimise any penalties." },
        { q: "Can employees opt out of the pension?", a: "Yes. Employees can opt out within one month of being enrolled and receive a full refund of any contributions made. However, you must not encourage or induce employees to opt out — this is a criminal offence. We handle all opt-out administration correctly." },
      ]}
    />
  );
}
