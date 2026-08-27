import ServicePageTemplate from "@/components/ServicePageTemplate";

const schema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Self Assessment Tax Return",
  "provider": { "@type": "AccountingService", "name": "Phoenix Tax Accountancy", "telephone": "+447518075357" },
  "areaServed": ["Hounslow","West London","Birmingham","Dudley","Wolverhampton"],
  "description": "Stress-free self assessment tax return filing for the self-employed, landlords, sole traders and higher earners in West London, Birmingham and Wolverhampton.",
  "url": "https://www.phoenixtaxaccountancy.co.uk/services/self-assessment"
});

export default function SelfAssessmentPage() {
  return (
    <ServicePageTemplate
      pageTitle="Self Assessment Tax Return in Hounslow, Birmingham & Wolverhampton | Phoenix Tax"
      metaDescription="Expert self assessment tax return filing for sole traders, landlords and self-employed in Hounslow, West London, Birmingham, Dudley and Wolverhampton. Avoid penalties. Maximise your tax refund. Free consultation."
      keywords="self assessment tax return Hounslow, self assessment Birmingham, self assessment Wolverhampton, self employed tax return West London, landlord tax return, sole trader tax return, HMRC self assessment"
      canonicalPath="/services/self-assessment"
      schemaService={schema}
      breadcrumbLabel="Self Assessment Tax Return"
      relatedCampaign={{ href: "/mtd-itsa", label: "Explore MTD ITSA support", title: "Preparing for MTD ITSA?", description: "See the practical campaign for digital records, quarterly updates and tailored support for sole traders and landlords." }}
      badgeText="31 January Deadline — Don't Risk a Penalty"
      heroTitle="Self Assessment Tax Returns — Expert Filing for Hounslow, Birmingham & Wolverhampton"
      heroSubtitle="Phoenix Tax Accountancy files self assessment tax returns for sole traders, self-employed individuals, landlords, CIS contractors and higher earners across West London, Birmingham, Dudley and Wolverhampton. We maximise your allowances and ensure accurate, on-time filing."
      heroUrgency="The self assessment deadline is 31 January. Missing it triggers an automatic £100 penalty — even if you owe no tax. Further penalties apply after 3 and 6 months. File now to avoid fines."
      intro="Self assessment can be confusing, time-consuming and stressful — especially if you have multiple income sources, rental income, or complex expenses. Phoenix Tax Accountancy makes the process simple and stress-free for clients across Hounslow, West London, Birmingham, Dudley and Wolverhampton. Our tax specialists prepare your self assessment return accurately, claim every allowable expense and relief you're entitled to, and file it with HMRC well before the deadline. We also handle late returns, multiple years of unfiled returns, and HMRC queries — giving you complete peace of mind. Romanian-speaking advisors are available for our Romanian community clients."
      benefits={[
        { icon: "📝", title: "Self Assessment Preparation", desc: "Complete preparation of your SA100 self assessment tax return, including all supplementary pages for your income types." },
        { icon: "💰", title: "Maximise Your Tax Refund", desc: "We identify every allowable expense, relief and allowance you're entitled to — many clients receive a larger refund than expected." },
        { icon: "🏠", title: "Rental Income (SA105)", desc: "Specialist handling of rental income, allowable expenses, wear and tear allowances and mortgage interest relief for landlords." },
        { icon: "🏗️", title: "CIS Contractor Returns", desc: "Self assessment for CIS sub-contractors, including CIS deduction reclaims and construction industry expenses." },
        { icon: "📅", title: "On-Time Filing", desc: "We file well before the 31 January deadline, ensuring you avoid automatic penalties and interest charges." },
        { icon: "🔄", title: "Late & Multiple Year Returns", desc: "Specialist service for catching up on multiple years of unfiled returns, minimising penalties and getting you up to date." },
      ]}
      whatWeOffer={[
        "Self assessment tax return (SA100) preparation and filing",
        "Self-employment income (SA103) — sole traders and freelancers",
        "Rental income (SA105) — landlords and property investors",
        "CIS contractor self assessment and deduction reclaims",
        "Capital gains tax (SA108) — property and investment disposals",
        "Foreign income (SA106) — overseas earnings and pensions",
        "Partnership income (SA104)",
        "Higher earner returns (income over £100,000)",
        "Multiple employment income returns",
        "Late self assessment returns and penalty minimisation",
        "Multiple years of unfiled returns (catch-up service)",
        "HMRC payment on account advice and reduction applications",
        "HMRC self assessment enquiry representation",
      ]}
      whyChooseUs="Self assessment is one of our core specialisms. We have filed hundreds of returns for clients across Hounslow, West London, Birmingham, Dudley and Wolverhampton — including sole traders, landlords, CIS contractors, company directors and higher earners. We know exactly which expenses and reliefs apply to your situation, and we work hard to minimise your tax bill within HMRC rules. Our Romanian-speaking advisors make the process straightforward for Romanian community clients across the UK."
      faqs={[
        { q: "Who needs to file a self assessment tax return?", a: "You must file a self assessment if you are self-employed or a sole trader, a company director, a landlord, earn over £100,000, have untaxed income (savings, investments, foreign income), or if HMRC has asked you to file one. If you're unsure, contact us for a free assessment." },
        { q: "What is the self assessment deadline?", a: "The online self assessment deadline is 31 January each year for the previous tax year (6 April to 5 April). Paper returns must be filed by 31 October. Missing the online deadline results in an automatic £100 penalty, with further charges after 3 months (£10/day), 6 months (5% of tax owed) and 12 months." },
        { q: "How much does it cost to file a self assessment return?", a: "Our self assessment service starts from £150 for straightforward returns. Fees depend on complexity, number of income sources and volume of transactions. We always agree a fixed price upfront. Contact us for a free, no-obligation quote." },
        { q: "Can you help with late or unfiled tax returns?", a: "Yes. We specialise in catching up on multiple years of missed self assessment returns. We calculate what you owe, minimise penalties where possible, and bring your tax affairs fully up to date with HMRC. The sooner you act, the lower your penalties." },
        { q: "I'm a CIS sub-contractor — can I get a tax refund?", a: "Yes. CIS sub-contractors often overpay tax through CIS deductions. We prepare your self assessment return to reclaim any overpaid tax — many CIS clients receive substantial refunds. Contact us to find out how much you could be owed." },
        { q: "Do you offer self assessment in Romanian? / Oferiți declarație fiscală în română?", a: "Da! Oferim servicii complete de declarație fiscală în limba română pentru clienții noștri români din Londra, Birmingham, Wolverhampton și toată Anglia. Contactați-ne pentru o consultație gratuită." },
      ]}
    />
  );
}
