import ServicePageTemplate from "@/components/ServicePageTemplate";

const schema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Payroll Services",
  "provider": { "@type": "AccountingService", "name": "Phoenix Tax Accountancy", "telephone": "+447518075357" },
  "areaServed": ["Hounslow","West London","Birmingham","Dudley","Wolverhampton"],
  "description": "Reliable PAYE payroll processing, RTI submissions, CIS payroll and pension auto-enrolment for businesses in West London, Birmingham and Wolverhampton.",
  "url": "https://www.phoenixtaxaccountancy.co.uk/services/payroll"
});

export default function PayrollPage() {
  return (
    <ServicePageTemplate
      pageTitle="Payroll Services in Hounslow, Birmingham & Wolverhampton | Phoenix Tax"
      metaDescription="Reliable PAYE payroll processing, RTI submissions, CIS payroll and pension auto-enrolment for businesses in Hounslow, West London, Birmingham, Dudley and Wolverhampton. Free consultation."
      keywords="payroll services Hounslow, payroll Birmingham, payroll Wolverhampton, PAYE payroll, RTI submission, CIS payroll, auto-enrolment payroll, small business payroll West London"
      canonicalPath="/services/payroll"
      schemaService={schema}
      breadcrumbLabel="Payroll Services"
      badgeText="PAYE & CIS Payroll — West London & West Midlands"
      heroTitle="Reliable Payroll Services for Businesses in West London & West Midlands"
      heroSubtitle="Phoenix Tax Accountancy handles all aspects of payroll for businesses in Hounslow, Birmingham, Dudley and Wolverhampton. PAYE processing, RTI submissions, CIS payroll, auto-enrolment and payslips — all handled accurately and on time."
      heroUrgency="PAYE payroll must be reported to HMRC on or before each pay date via RTI. Late or incorrect submissions attract penalties. Let us handle it for you."
      intro="Managing payroll accurately is a legal obligation for every employer in the UK. Errors in PAYE calculations, missed RTI submissions, or incorrect CIS deductions can result in significant HMRC penalties and damage employee trust. Phoenix Tax Accountancy provides a fully managed payroll service for businesses of all sizes across Hounslow, West London, Birmingham, Dudley and Wolverhampton. We handle everything from weekly and monthly payroll runs to CIS payroll for construction businesses, pension auto-enrolment, and year-end P60 production — giving you complete peace of mind."
      benefits={[
        { icon: "💼", title: "PAYE Payroll Processing", desc: "Accurate weekly, fortnightly or monthly payroll calculations including tax, National Insurance and student loan deductions." },
        { icon: "📡", title: "RTI Submissions to HMRC", desc: "Real Time Information (RTI) submissions to HMRC on or before each pay date, ensuring full compliance." },
        { icon: "🏗️", title: "CIS Payroll", desc: "Construction Industry Scheme payroll for contractors and sub-contractors, including CIS deduction statements." },
        { icon: "📄", title: "Payslips & P60s", desc: "Professional payslips issued to employees each pay period, plus P60 year-end certificates." },
        { icon: "🏦", title: "Pension Auto-Enrolment", desc: "Workplace pension auto-enrolment setup and ongoing management to keep you compliant with The Pensions Regulator." },
        { icon: "📊", title: "P11D & Benefits in Kind", desc: "Preparation and filing of P11D forms for employee benefits in kind, including company cars and private medical." },
      ]}
      whatWeOffer={[
        "Weekly, fortnightly and monthly PAYE payroll processing",
        "Real Time Information (RTI) submissions to HMRC",
        "CIS payroll for construction contractors and sub-contractors",
        "CIS deduction statements and monthly CIS returns",
        "Payslip production and distribution",
        "P60 year-end certificates",
        "P45 for leavers",
        "P11D benefits in kind reporting",
        "Pension auto-enrolment setup and management",
        "Statutory pay calculations (SSP, SMP, SPP)",
        "New employee PAYE setup",
        "HMRC payroll enquiry representation",
      ]}
      whyChooseUs="Our payroll team has extensive experience managing payroll for businesses across all sectors — from small sole traders with one employee to companies with 50+ staff. We understand the complexities of CIS payroll for the construction industry, which is particularly important for our clients in Birmingham, Wolverhampton and Dudley. We process payroll accurately and on time, every time — and we're always available to answer your questions. Romanian-speaking support available."
      faqs={[
        { q: "How much does payroll cost for a small business?", a: "Our payroll service starts from £25 per month for businesses with 1-3 employees. Pricing scales with the number of employees and payroll frequency. We offer fixed monthly pricing with no hidden charges. Contact us for a tailored quote." },
        { q: "What is RTI (Real Time Information)?", a: "RTI requires employers to report PAYE information to HMRC on or before each pay date. This includes details of pay, tax, National Insurance and other deductions. Failure to submit RTI on time can result in HMRC penalties." },
        { q: "Do you handle CIS payroll for construction businesses?", a: "Yes. We specialise in CIS payroll for contractors and sub-contractors in the construction industry. We handle CIS deductions, monthly CIS returns to HMRC, and CIS deduction statements for sub-contractors — all areas where errors are common and costly." },
        { q: "What is pension auto-enrolment?", a: "Employers must automatically enrol eligible workers into a workplace pension scheme and make contributions. The Pensions Regulator enforces compliance strictly. We handle your auto-enrolment setup, ongoing management and declaration of compliance." },
      ]}
    />
  );
}
