import ServicePageTemplate from "@/components/ServicePageTemplate";

const schema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Pension Declaration of Compliance",
  "provider": { "@type": "AccountingService", "name": "Phoenix Tax Accountancy", "telephone": "+447518075357" },
  "areaServed": ["Hounslow","West London","Birmingham","Dudley","Wolverhampton"],
  "description": "Statutory pension re-enrolment and re-declaration of compliance with The Pensions Regulator for businesses in West London, Birmingham and Wolverhampton.",
  "url": "https://www.phoenixtaxaccountancy.co.uk/services/pension-declaration"
});

export default function PensionDeclarationPage() {
  return (
    <ServicePageTemplate
      pageTitle="Pension Declaration of Compliance in Hounslow, Birmingham & Wolverhampton | Phoenix Tax"
      metaDescription="Statutory pension re-enrolment and re-declaration of compliance with The Pensions Regulator for businesses in Hounslow, West London, Birmingham, Dudley and Wolverhampton. Avoid fines. Free consultation."
      keywords="pension declaration compliance Hounslow, re-enrolment Birmingham, re-declaration Pensions Regulator Wolverhampton, pension compliance small business West London, TPR declaration"
      canonicalPath="/services/pension-declaration"
      schemaService={schema}
      breadcrumbLabel="Pension Declaration"
      badgeText="Pensions Regulator Compliance — West London & West Midlands"
      heroTitle="Pension Re-Enrolment & Declaration of Compliance — West London & West Midlands"
      heroSubtitle="Every three years, employers must re-enrol eligible workers and complete a re-declaration of compliance with The Pensions Regulator. Phoenix Tax Accountancy handles this entire process for businesses in Hounslow, Birmingham, Dudley and Wolverhampton."
      heroUrgency="Missing your re-declaration deadline results in a £400 fixed penalty notice from The Pensions Regulator, escalating to daily fines. Check your deadline now."
      intro="Every three years, UK employers are legally required to re-enrol any eligible workers who have previously opted out of their workplace pension, and then complete a re-declaration of compliance with The Pensions Regulator (TPR). This process — known as triennial re-enrolment — is a statutory obligation that many small business owners overlook, often resulting in unexpected penalty notices. Phoenix Tax Accountancy manages the entire re-enrolment and re-declaration process for businesses across Hounslow, West London, Birmingham, Dudley and Wolverhampton, ensuring you remain fully compliant with TPR requirements and avoid costly fines."
      benefits={[
        { icon: "📅", title: "Re-Enrolment Date Identification", desc: "We identify your re-enrolment date (3 years after your original staging date) and ensure you act within the required window." },
        { icon: "👥", title: "Worker Re-Assessment", desc: "Re-assessment of all workers to identify those who must be re-enrolled, including previously opted-out employees." },
        { icon: "📬", title: "Employee Communications", desc: "Statutory re-enrolment letters and communications issued to all affected employees within required timeframes." },
        { icon: "✅", title: "Re-Declaration Submission", desc: "Completion and submission of your re-declaration of compliance to The Pensions Regulator within the 5-month window." },
        { icon: "🔄", title: "Opt-Out Processing", desc: "Processing of any opt-outs received from re-enrolled workers within the statutory opt-out window." },
        { icon: "📊", title: "Compliance Records", desc: "Maintenance of all required records for TPR inspection, including re-enrolment dates and employee communications." },
      ]}
      whatWeOffer={[
        "Triennial re-enrolment date identification and planning",
        "Worker re-assessment and categorisation",
        "Re-enrolment of eligible opted-out workers",
        "Statutory re-enrolment letters to employees",
        "Re-declaration of compliance submission to TPR",
        "Opt-out processing during re-enrolment window",
        "Pension contribution resumption management",
        "TPR compliance records maintenance",
        "Reminder service for future re-enrolment dates",
        "Advice on pension scheme suitability",
        "TPR penalty notice response and mitigation",
      ]}
      whyChooseUs="Triennial re-enrolment is one of the most commonly missed pension obligations for small businesses. Our team proactively tracks your re-enrolment dates and manages the entire process, so you never miss a deadline. We serve businesses across Hounslow, Birmingham, Wolverhampton and Dudley, and we provide Romanian-language support for our Romanian community clients. Fixed, transparent pricing — no surprises."
      faqs={[
        { q: "What is pension re-enrolment?", a: "Every three years, employers must re-enrol any eligible workers who have previously opted out of the workplace pension. This is a legal requirement under the Pensions Act 2008. The re-enrolment date falls within a 3-month window around the third anniversary of your original staging date." },
        { q: "What is the re-declaration of compliance?", a: "After completing re-enrolment, you must submit a re-declaration of compliance to The Pensions Regulator within 5 months of your re-enrolment date. This confirms that you have met your re-enrolment duties. Failure to submit results in a £400 fixed penalty notice." },
        { q: "What if I have no employees to re-enrol?", a: "Even if all your workers have opted out or there are no eligible workers to re-enrol, you must still complete the re-declaration of compliance with TPR. Many employers are caught out by this requirement." },
        { q: "How do I know when my re-enrolment date is?", a: "Your re-enrolment date is approximately 3 years after your original staging date or the date you first became an employer. The Pensions Regulator will write to you, but we recommend proactively tracking this date. Contact us and we'll identify your deadline for free." },
      ]}
    />
  );
}
