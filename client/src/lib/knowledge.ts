export type KnowledgeFaq = {
  question: string;
  answer: string;
};

export type KnowledgeArticle = {
  title: string;
  excerpt: string;
  guideHref?: string;
};

export type KnowledgeFaqSection = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  faqs: KnowledgeFaq[];
  sourceLabel?: string;
  sourceUrl?: string;
};

export type KnowledgeTopic = {
  slug: string;
  path: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  keywords: string[];
  articles: KnowledgeArticle[];
  faqs: KnowledgeFaq[];
  faqSections?: KnowledgeFaqSection[];
  sourceLabel: string;
  sourceUrl: string;
  relatedSlugs: string[];
  visible?: boolean;
};

export const knowledgeTopics: KnowledgeTopic[] = [
  {
    slug: "companies-house",
    path: "/knowledge/companies-house",
    eyebrow: "COMPANY ADMINISTRATION",
    title: "Companies House FAQs for UK Limited Companies",
    metaTitle: "Companies House FAQs",
    metaDescription: "Companies House FAQs for UK limited companies: confirmation statements, accounts, directors, PSCs, dormant companies and filing support.",
    intro: "Clear Companies House guidance for company directors, new limited companies and business owners who want to keep their public company records, annual accounts and confirmation statement obligations organised.",
    keywords: ["Companies House FAQs", "confirmation statement", "limited company accounts", "Companies House filing"],
    articles: [
      { title: "Confirmation statements: a practical director checklist", excerpt: "Understand what you are confirming, what must be updated and how to prepare before your Companies House filing is due.", guideHref: "/knowledge/guides/confirmation-statement-director-checklist" },
      { title: "Company accounts and Corporation Tax: what is the difference?", excerpt: "Separate the Companies House annual accounts process from your HMRC Corporation Tax responsibilities.", guideHref: "/knowledge/guides/company-accounts-and-corporation-tax" },
      { title: "Keeping company records accurate throughout the year", excerpt: "A simple overview of directors, registered office details, PSC information and the records a limited company should maintain.", guideHref: "/knowledge/guides/keeping-company-records-accurate" },
    ],
    faqs: [
      { question: "What is Companies House and what does it do for a limited company?", answer: "Companies House is the UK registrar of companies. It holds public information about limited companies, including directors, registered office details, confirmation statements and filed accounts." },
      { question: "What is a Companies House confirmation statement for a limited company?", answer: "A confirmation statement is a Companies House filing used to confirm that the information held about your company is correct, or to update it. It replaced the annual return." },
      { question: "What is the difference between Companies House accounts and a Corporation Tax return?", answer: "A confirmation statement confirms company information, while annual accounts report financial information. Limited companies commonly have both Companies House obligations, alongside separate HMRC Corporation Tax duties." },
      { question: "Who is responsible for filing Companies House accounts for a limited company?", answer: "Company directors remain legally responsible for making sure accounts and company filings are accurate and submitted on time, even where an accountant prepares or files them on the company’s behalf." },
      { question: "What details should I check before filing a Companies House confirmation statement?", answer: "Review the registered office, director and secretary details, shareholder information, people with significant control (PSC), SIC code and company activity before confirming the record." },
      { question: "Does a dormant company still need to file Companies House accounts?", answer: "A dormant limited company can still have filing responsibilities. The correct accounts and confirmation statement requirements depend on the company’s status and should be checked before a deadline is missed." },
      { question: "What is a Companies House authentication code and how is it used?", answer: "It is a company-specific code used to file certain information online. Treat it securely because it helps authorise filings for your company." },
      { question: "How do I change a director or registered office address at Companies House?", answer: "Changes to statutory company information should be reported promptly through the appropriate Companies House process so the public record remains accurate." },
      { question: "What does a PSC mean for a UK limited company?", answer: "A PSC is generally someone who owns or controls a company in a way that meets the statutory conditions, such as holding significant shares or voting rights. Companies need to keep PSC information up to date." },
      { question: "Can an accountant file Companies House accounts and confirmation statements for me?", answer: "Yes. An accountant can help prepare accounts, review records and support filings, but directors should still review information carefully because ultimate legal responsibility remains with them." },
    ],
    sourceLabel: "Companies House and limited company guidance on GOV.UK",
    sourceUrl: "https://www.gov.uk/limited-company-formation",
    relatedSlugs: ["corporation-tax", "hmrc"],
  },
  {
    slug: "hmrc",
    path: "/knowledge/hmrc",
    eyebrow: "HMRC COMPLIANCE",
    title: "HMRC FAQs: Tax Accounts, Letters and Deadlines",
    metaTitle: "HMRC FAQs & Tax Help",
    metaDescription: "HMRC FAQs covering online tax accounts, HMRC letters, tax records, deadlines, payments, penalties and accountant authorisation for UK clients.",
    intro: "Practical HMRC FAQs for individuals, sole traders and limited companies. Use this guide to understand online tax services, common HMRC correspondence and when to ask for professional support.",
    keywords: ["HMRC FAQs", "HMRC tax help", "HMRC online account", "HMRC letter help"],
    articles: [
      { title: "How to organise your HMRC online account", excerpt: "A plain-English introduction to the personal tax account, business tax account and the services you may access online." },
      { title: "What to do when an HMRC letter arrives", excerpt: "Learn how to identify the issue, protect deadlines, gather records and avoid responding without understanding the request." },
      { title: "Keeping records that support your tax position", excerpt: "Create a reliable record-keeping routine for invoices, expenses, payroll data, bank information and submitted returns." },
    ],
    faqs: [
      { question: "What does HMRC do for UK taxpayers and businesses?", answer: "HM Revenue and Customs administers and collects many UK taxes, including Income Tax, PAYE, VAT, Corporation Tax and CIS-related deductions." },
      { question: "How do I set up and use an HMRC online tax account?", answer: "HMRC provides online services for personal and business taxes. Depending on your circumstances, you may use a personal tax account, business tax account or an authorised agent arrangement." },
      { question: "What should I do if I receive an HMRC letter about my tax?", answer: "Read it promptly, note every deadline and keep a copy. If the letter requests records, raises a compliance issue or is unclear, obtain advice before giving a detailed response." },
      { question: "Can an accountant contact HMRC and deal with a tax enquiry for me?", answer: "Usually, yes, once appropriate authorisation is in place. The correct authorisation depends on the tax service and the type of access your accountant needs." },
      { question: "What tax records do I need to keep for HMRC?", answer: "Keep records that support the figures in your returns, such as invoices, receipts, bank records, payroll reports, CIS statements and relevant contracts. Retention periods vary by tax and circumstances." },
      { question: "How can I correct a tax return already sent to HMRC?", answer: "Many returns can be corrected through a formal process, but the method and time limit depend on the tax. Do not assume a correction has been accepted until the relevant HMRC record is updated." },
      { question: "What happens if I miss an HMRC tax filing or payment deadline?", answer: "Interest, penalties or additional action may apply depending on the tax and timing. Act quickly, keep evidence of any relevant circumstances and seek advice if you cannot pay or file on time." },
      { question: "How do I pay an HMRC tax bill using the correct reference?", answer: "HMRC offers payment routes that vary by tax. Use the correct reference for the liability and allow enough processing time, especially close to a filing or payment deadline." },
      { question: "What is the difference between an HMRC personal tax account and a business tax account?", answer: "A personal tax account is used for an individual’s tax matters, while a business tax account supports eligible business tax services. The services available depend on your registration and tax obligations." },
      { question: "When should I get help with an HMRC compliance check or tax enquiry?", answer: "Seek support early if HMRC asks for extensive records, questions declared figures, starts a compliance check or if you are unsure how a response could affect your tax position." },
    ],
    sourceLabel: "HMRC online services guidance on GOV.UK",
    sourceUrl: "https://www.gov.uk/log-in-register-hmrc-online-services",
    relatedSlugs: ["paye", "cis", "corporation-tax", "pensions"],
  },
  {
    slug: "paye",
    path: "/knowledge/hmrc/paye",
    eyebrow: "HMRC PAYE & PAYROLL",
    title: "PAYE FAQs for Employers and Payroll",
    metaTitle: "PAYE FAQs for Employers",
    metaDescription: "PAYE FAQs for UK employers: payroll registration, RTI submissions, payslips, starters, leavers, PAYE records and payroll support.",
    intro: "A keyword-focused PAYE and payroll FAQ guide for UK employers. Understand the everyday reporting, record-keeping and employee payroll questions that arise when running PAYE.",
    keywords: ["PAYE FAQs", "PAYE payroll", "RTI submission", "employer payroll help"],
    articles: [
      { title: "PAYE payroll: the employer’s monthly routine", excerpt: "Map the key steps from calculating pay and deductions to submitting payroll information and paying HMRC." },
      { title: "Payroll starters and leavers without confusion", excerpt: "A practical guide to gathering information, updating payroll records and avoiding common administrative errors." },
      { title: "Why accurate payroll records matter", excerpt: "See how timely payroll data supports payslips, HMRC reporting, pension duties and year-end processes." },
    ],
    faqs: [
      { question: "What is PAYE payroll and how does it work for UK employers?", answer: "PAYE, or Pay As You Earn, is HMRC’s system for collecting Income Tax and National Insurance through payroll from employees’ pay." },
      { question: "When must a new employer register for PAYE with HMRC?", answer: "An employer normally needs to register where PAYE conditions apply to an employee, such as relevant pay, benefits or other employment circumstances. Check current HMRC guidance before paying staff for the first time." },
      { question: "What is an RTI submission to HMRC and when is it sent?", answer: "Real Time Information (RTI) is the reporting process used to send payroll pay and deduction information to HMRC. Employers running payroll generally report on or before payday." },
      { question: "Can I outsource PAYE payroll, payslips and RTI submissions to an accountant?", answer: "Yes. Many employers outsource payroll processing, payslips and RTI reporting. The employer should still provide complete and timely information and remains responsible for meeting obligations." },
      { question: "What payroll information do I need for a new employee?", answer: "Collect the details needed to set up the employee accurately, including identity and starter information, pay arrangements and any relevant tax or pension information." },
      { question: "Do UK employers have to provide itemised payslips?", answer: "Employees are generally entitled to a written, itemised pay statement. Payroll should clearly show relevant pay, deductions and other required information." },
      { question: "What PAYE payroll records must an employer keep?", answer: "Keep payroll records that support payments, deductions, RTI reports, tax code information, pension deductions and any corrections. Use a secure and consistent record-keeping process." },
      { question: "How do I correct a PAYE payroll error reported to HMRC?", answer: "Correct the error through the appropriate payroll and HMRC reporting process as soon as it is identified. The right route depends on the error and the reporting period affected." },
      { question: "Does PAYE payroll include workplace pension deductions?", answer: "Payroll often handles employee pension deductions and employer contributions, but pension auto-enrolment duties are separate and should be managed alongside payroll." },
      { question: "What PAYE payroll tasks are needed at the end of the tax year?", answer: "Employers have year-end payroll reporting and record-keeping tasks. Check current HMRC guidance and make sure payroll data, employee records and any benefits information are complete." },
    ],
    sourceLabel: "PAYE and payroll for employers guidance on GOV.UK",
    sourceUrl: "https://www.gov.uk/paye-for-employers",
    relatedSlugs: ["pensions", "hmrc"],
  },
  {
    slug: "cis",
    path: "/knowledge/hmrc/cis",
    eyebrow: "HMRC CIS TAX",
    title: "CIS FAQs for Contractors and Subcontractors",
    metaTitle: "CIS FAQs for Contractors",
    metaDescription: "CIS FAQs for UK contractors and subcontractors: registration, verification, deductions, monthly returns, CIS statements and tax support.",
    intro: "Construction Industry Scheme FAQs for contractors and subcontractors who need clearer CIS registration, deduction, verification and monthly return guidance in the UK.",
    keywords: ["CIS FAQs", "CIS tax", "CIS monthly return", "CIS contractor payroll"],
    articles: [
      { title: "CIS for contractors: from verification to monthly returns", excerpt: "Follow the key administration steps when paying subcontractors for construction work covered by CIS." },
      { title: "Understanding CIS deduction statements", excerpt: "Why subcontractors should keep every monthly statement and how these records support their tax return or company tax position." },
      { title: "CIS and Self Assessment: keeping the evidence together", excerpt: "Bring together income records, expenses and CIS deductions before preparing a subcontractor’s tax return." },
    ],
    faqs: [
      { question: "What is CIS tax and how does CIS work for subcontractors?", answer: "CIS is an HMRC scheme under which contractors deduct amounts from qualifying subcontractor payments and pass them to HMRC. The deductions are advance payments towards the subcontractor’s tax and National Insurance." },
      { question: "Who needs to register for CIS as a contractor or subcontractor?", answer: "Contractors who pay subcontractors for construction work generally need to register. Subcontractors can register too; non-registration can result in deductions at a higher rate." },
      { question: "What construction work is covered by the CIS scheme?", answer: "CIS covers much construction work on buildings, structures and civil engineering projects, including certain preparation, alteration, repair and installation work. There are exceptions, so check the nature of each activity." },
      { question: "How do I verify a CIS subcontractor with HMRC before payment?", answer: "Before paying a new subcontractor, a contractor may need to verify them with HMRC so that the correct tax treatment can be applied to payments." },
      { question: "What are CIS tax deductions on subcontractor payments?", answer: "CIS deductions are amounts withheld by a contractor from eligible payments to a subcontractor. They are not usually a final tax calculation and should be supported by deduction statements." },
      { question: "Do CIS contractors need to file monthly returns with HMRC?", answer: "Contractors within CIS have recurring HMRC reporting responsibilities. The return process and deadline should be checked against current HMRC guidance for each period." },
      { question: "What is a CIS deduction statement and why do subcontractors need it?", answer: "A CIS deduction statement records deductions made from a subcontractor’s payment. Subcontractors should retain these statements because they can support a tax return, repayment claim or company tax record." },
      { question: "How can a CIS subcontractor claim tax deductions back?", answer: "CIS deductions may be set against the subcontractor’s final tax liability or dealt with through the relevant tax process. The correct approach depends on whether the subcontractor is a sole trader, company or partnership." },
      { question: "What is CIS gross payment status for construction subcontractors?", answer: "Gross payment status can allow eligible subcontractors to be paid without CIS deductions. Eligibility and compliance conditions apply, so it should be considered carefully with current HMRC guidance." },
      { question: "Can an accountant help with CIS registration, monthly returns and refunds?", answer: "Yes. An accountant can help register and verify subcontractors, prepare CIS returns, reconcile deduction statements and connect CIS data to payroll, accounts or tax returns." },
    ],
    sourceLabel: "Construction Industry Scheme guidance on GOV.UK",
    sourceUrl: "https://www.gov.uk/what-is-the-construction-industry-scheme",
    relatedSlugs: ["paye", "hmrc"],
  },
  {
    slug: "corporation-tax",
    path: "/knowledge/hmrc/corporation-tax",
    eyebrow: "HMRC COMPANY TAX",
    title: "Corporation Tax FAQs for UK Companies",
    metaTitle: "Corporation Tax FAQs",
    metaDescription: "Corporation Tax FAQs for UK limited companies: registration, accounting periods, Company Tax Returns, records, expenses, dormant companies and HMRC help.",
    intro: "Corporation Tax FAQs for UK limited companies, directors and business owners. Learn the essential concepts behind taxable profits, Company Tax Returns, company records and HMRC registration.",
    keywords: ["Corporation Tax FAQs", "Company Tax Return", "limited company tax", "Corporation Tax accountant"],
    articles: [
      { title: "Corporation Tax, annual accounts and Company Tax Returns", excerpt: "Understand why company accounts and HMRC tax filings are related but separate pieces of limited company compliance." },
      { title: "Preparing records before your Corporation Tax calculation", excerpt: "A practical record checklist for sales, expenses, bank activity, assets, payroll, dividends and director transactions." },
      { title: "Dormant companies: what directors should check", excerpt: "A simple guide to the difference between not trading, accounting dormancy and Corporation Tax status." },
    ],
    faqs: [
      { question: "What is Corporation Tax for a UK limited company?", answer: "Corporation Tax is a tax paid to HMRC by companies and certain organisations on taxable profits for an accounting period." },
      { question: "Which UK businesses and companies have to pay Corporation Tax?", answer: "Limited companies, overseas companies with UK branches or offices, and some clubs, co-operatives and unincorporated associations can have Corporation Tax obligations." },
      { question: "Does HMRC send a limited company a Corporation Tax bill?", answer: "No. Companies are responsible for working out, reporting and paying Corporation Tax through the appropriate HMRC process. This is why accurate records and timely preparation matter." },
      { question: "What is a Company Tax Return and how does a company file it?", answer: "A Company Tax Return is the HMRC return used to report a company’s taxable profits and tax calculation. It is distinct from annual accounts filed at Companies House." },
      { question: "What is a Corporation Tax accounting period for a limited company?", answer: "An accounting period is the period used for Corporation Tax reporting. It may not always align exactly with a company’s financial year, especially when a company starts, stops or changes its accounting reference date." },
      { question: "How do I register a new limited company for Corporation Tax?", answer: "A company normally needs Corporation Tax services set up with HMRC. Companies registered with Companies House may be offered this as part of the set-up journey, but directors should confirm the position." },
      { question: "What records are needed to prepare a Corporation Tax return?", answer: "Companies should keep records supporting income, expenditure, assets, liabilities, payroll, bank activity and other transactions used in accounts and tax calculations." },
      { question: "Does a dormant company need to deal with Corporation Tax?", answer: "A company that is not trading may be treated as dormant for Corporation Tax, but directors should not assume this automatically. Confirm the company’s status and complete any required notifications or filings." },
      { question: "Which limited company expenses are deductible for Corporation Tax?", answer: "Not automatically. The tax treatment of an expense depends on its nature, purpose and the applicable tax rules. Keep evidence and obtain advice for unclear, mixed-use or unusual expenditure." },
      { question: "Can an accountant prepare Company Tax Returns and Corporation Tax calculations?", answer: "Yes. An accountant can prepare statutory accounts, calculate taxable profits, prepare the Company Tax Return and explain the information directors need to approve before filing." },
    ],
    sourceLabel: "Corporation Tax overview on GOV.UK",
    sourceUrl: "https://www.gov.uk/corporation-tax",
    relatedSlugs: ["companies-house", "hmrc"],
  },
  {
    slug: "pensions",
    path: "/knowledge/hmrc/pensions",
    eyebrow: "WORKPLACE PENSIONS",
    title: "Workplace Pension and Auto-Enrolment FAQs",
    metaTitle: "Workplace Pension FAQs",
    metaDescription: "Workplace pension FAQs for UK employers: auto-enrolment, payroll deductions, pension filing, declarations, re-enrolment and compliance support.",
    intro: "Workplace pension and auto-enrolment FAQs for UK employers. Use this resource to understand how pensions interact with payroll, employee communications and ongoing compliance activity.",
    keywords: ["workplace pension FAQs", "auto enrolment", "pension declaration", "pension filing payroll"],
    articles: [
      { title: "Workplace pensions and payroll: working together", excerpt: "See how pension deductions, employer contributions and payroll data should be coordinated accurately each pay period." },
      { title: "Auto-enrolment duties: a practical compliance overview", excerpt: "A high-level guide to assessment, employee communications, records and actions that employers need to manage." },
      { title: "Pension declarations and re-enrolment explained", excerpt: "Understand the difference between ongoing pension administration, declarations of compliance and later re-enrolment activity." },
    ],
    faqs: [
      { question: "What is a workplace pension for UK employees and employers?", answer: "A workplace pension is a retirement savings arrangement set up by an employer. Contributions are normally made through pay, and employers commonly contribute too." },
      { question: "What is workplace pension auto-enrolment for employers?", answer: "Auto-enrolment is the employer duty to assess workers and take the appropriate workplace pension action for eligible staff, while following the required communications and record-keeping processes." },
      { question: "How do workplace pension deductions work through payroll?", answer: "Payroll commonly calculates and deducts employee contributions, records employer contributions and supplies data needed by the pension provider. Accurate pay and worker data are essential." },
      { question: "What is a pension declaration of compliance for employers?", answer: "A declaration of compliance is a formal employer submission confirming that workplace pension duties have been met. It is separate from normal payroll processing and pension contribution payments." },
      { question: "What is workplace pension re-enrolment and when does it apply?", answer: "Re-enrolment is a periodic employer duty involving a reassessment of certain staff and related pension actions. Employers should plan early because obligations, communications and reporting may apply." },
      { question: "Can an employee opt out of workplace pension auto-enrolment?", answer: "An employee may have opt-out rights in the relevant circumstances. Employers should follow the provider and regulatory process and should not encourage workers to opt out." },
      { question: "Which employees qualify for workplace pension auto-enrolment?", answer: "Eligibility depends on factors such as age, earnings and worker status. Employers should use current guidance and payroll information to assess staff correctly." },
      { question: "What workplace pension records must an employer keep?", answer: "Keep evidence of assessments, communications, enrolment actions, opt-outs, contribution information and declarations. Record-keeping duties and retention periods should be checked against current guidance." },
      { question: "Can a payroll error affect workplace pension contributions?", answer: "Yes. Incorrect pay or worker data can lead to incorrect pension deductions or employer contributions. Resolve payroll discrepancies quickly and coordinate corrections with the pension provider where necessary." },
      { question: "Can an accountant help with pension filing, declarations and re-enrolment?", answer: "Yes. An accountant or payroll provider can support pension set-up, payroll deductions, contribution reporting, declarations and re-enrolment administration, while employers remain responsible for their duties." },
    ],
    sourceLabel: "Workplace pension guidance on GOV.UK",
    sourceUrl: "https://www.gov.uk/workplace-pensions",
    relatedSlugs: ["paye", "hmrc"],
  },
  {
    slug: "vat",
    path: "/knowledge/vat",
    eyebrow: "VAT RETURNS & REGISTRATION",
    title: "VAT FAQs for UK Businesses",
    metaTitle: "VAT FAQs for UK Businesses",
    metaDescription: "VAT FAQs for UK businesses: VAT registration, VAT Returns, deadlines, VAT records, error corrections, voluntary registration and accountant support.",
    intro: "VAT FAQs for UK businesses, sole traders and limited companies. Understand VAT registration, VAT Return filing, record keeping and common issues before they become a deadline problem.",
    keywords: ["VAT FAQs", "VAT Return", "VAT registration", "VAT accountant"],
    articles: [
      { title: "VAT registration: when a business needs to act", excerpt: "Learn how taxable turnover, expected sales and business circumstances affect VAT registration decisions." },
      { title: "Preparing a VAT Return from better records", excerpt: "A practical guide to organising sales invoices, purchase invoices and VAT data before the return period ends." },
      { title: "Correcting a VAT Return error", excerpt: "Understand why the right correction route depends on the error, the VAT period and current HMRC rules." },
    ],
    faqs: [
      { question: "When must a UK business register for VAT with HMRC?", answer: "A business may need to register when its taxable turnover passes the current registration threshold or when it expects to exceed the threshold in the next 30 days. Other rules can apply, so check the latest HMRC guidance." },
      { question: "What is included in taxable turnover for VAT registration?", answer: "Taxable turnover generally includes the value of supplies that are standard-rated, reduced-rated or zero-rated, but it does not include exempt or out-of-scope supplies. The calculation can be more complex for some transactions." },
      { question: "Can I register for VAT voluntarily below the VAT threshold?", answer: "Yes. Some businesses voluntarily register for VAT before compulsory registration. Whether this is appropriate depends on customers, costs, pricing and the business’s wider circumstances." },
      { question: "How do I submit a VAT Return to HMRC?", answer: "VAT-registered businesses submit VAT Returns through the appropriate HMRC process, usually using compatible software or an authorised agent. Keep digital records and make sure the figures can be supported." },
      { question: "Do I need to submit a VAT Return if I have no sales or no VAT to pay?", answer: "If you are VAT registered, you normally still submit a VAT Return even where there is no VAT to pay or reclaim for the accounting period." },
      { question: "What is the VAT Return deadline and VAT payment deadline?", answer: "VAT return and payment deadlines depend on the business’s VAT accounting period and scheme. Check the due date in your VAT account and allow enough time for payment to reach HMRC." },
      { question: "What VAT records does a business need to keep?", answer: "Maintain records that support sales, purchases, VAT charged, VAT claimed and the figures reported on each return. Digital record requirements can apply, particularly where Making Tax Digital is relevant." },
      { question: "How do I correct a VAT Return error submitted to HMRC?", answer: "The correction method depends on the type and size of the error and other current HMRC conditions. Review the official guidance before adjusting a later return or making a separate disclosure." },
      { question: "What happens if a business registers for VAT late?", answer: "Late registration can mean VAT is due from the effective registration date and may lead to interest or penalties. Act promptly and gather sales records from the relevant period." },
      { question: "Can an accountant prepare and file VAT Returns for me?", answer: "Yes. An accountant can help review VAT records, prepare VAT Returns, support registration or deregistration and address queries, while you remain responsible for approving accurate information." },
    ],
    sourceLabel: "VAT registration and VAT Return guidance on GOV.UK",
    sourceUrl: "https://www.gov.uk/submit-vat-return",
    relatedSlugs: ["mtd", "hmrc", "corporation-tax"],
  },
  {
    slug: "self-assessment",
    path: "/knowledge/self-assessment",
    eyebrow: "SELF ASSESSMENT TAX RETURNS",
    title: "Self Assessment & Making Tax Digital FAQs",
    metaTitle: "Self Assessment & MTD FAQs",
    metaDescription: "Self Assessment and Making Tax Digital FAQs for UK taxpayers: filing, MTD software, digital records, quarterly updates, deadlines and accountant help.",
    intro: "A combined Self Assessment and Making Tax Digital guide for sole traders, landlords, directors and individuals with tax return or MTD reporting questions.",
    keywords: ["Self Assessment FAQs", "Making Tax Digital FAQs", "MTD for Income Tax", "Self Assessment tax return"],
    articles: [
      { title: "Self Assessment: a record-keeping checklist", excerpt: "Bring together income, expenses, bank records, invoices, property information and other documents before starting a tax return." },
      { title: "Registering for Self Assessment before your first return", excerpt: "Understand why registration, sign-in details and filing preparation should not be left until the final deadline window." },
      { title: "Late Self Assessment returns: act early", excerpt: "A practical overview of the immediate steps to take if a return is overdue, incomplete or likely to contain an error." },
      { title: "MTD for Income Tax: getting ready as a sole trader or landlord", excerpt: "Understand the current eligibility journey, compatible software and the records you may need before moving to Making Tax Digital." },
      { title: "MTD VAT and MTD Income Tax: the key difference", excerpt: "Separate VAT record and return requirements from the Income Tax reporting process so your software setup is fit for purpose." },
      { title: "Digital records and quarterly updates explained", excerpt: "A plain-English look at digital record keeping, periodic reporting and why consistent bookkeeping is the foundation of MTD compliance." },
    ],
    faqs: [
      { question: "Who needs to complete a Self Assessment tax return in the UK?", answer: "HMRC uses Self Assessment to collect Income Tax where income is not fully dealt with through PAYE. You must file if HMRC asks you to, and other sources of income can create a filing requirement." },
      { question: "How do I register for Self Assessment for the first time?", answer: "Register through HMRC before your first required return. The route and information needed can depend on whether you are self-employed, a landlord, a company director or have another reason for filing." },
      { question: "What records do I need for a Self Assessment tax return?", answer: "Keep records that support the income, expenses and claims reported on your return, such as invoices, receipts, bank records, CIS statements and property information where relevant." },
      { question: "What is the online Self Assessment tax return deadline?", answer: "Self Assessment filing and payment deadlines can lead to interest or penalties if missed. Check the current HMRC deadline for the tax year and start preparation early." },
      { question: "Can a landlord use Self Assessment to report rental income?", answer: "Rental income may need to be reported through Self Assessment, depending on the individual’s circumstances. Keep rental statements, letting agent information, expenses and property records." },
      { question: "How do I correct a Self Assessment tax return after filing?", answer: "A submitted Self Assessment return can often be amended through the relevant process, but time limits and correction routes apply. Keep a clear record of the original and revised figures." },
      { question: "What are Self Assessment payments on account?", answer: "Payments on account are advance payments toward a future Self Assessment tax bill in certain circumstances. The calculation and whether they apply depend on the previous liability and current rules." },
      { question: "How do I claim a Self Assessment tax refund from HMRC?", answer: "Where a return shows an overpayment, HMRC may offer repayment options. Check the account details, confirm that all information is complete and retain records supporting the figures." },
      { question: "What should I do if my Self Assessment tax return is late?", answer: "Submit the return as soon as possible, deal with any payment position and seek advice if you have missing records or a penalty concern. Delaying usually increases the risk of further charges." },
      { question: "Can an accountant complete and file my Self Assessment tax return?", answer: "Yes. An accountant can organise records, prepare the return, explain the calculation and file with authority, while you remain responsible for reviewing and approving the information." },
    ],
    faqSections: [
      {
        id: "making-tax-digital",
        eyebrow: "MAKING TAX DIGITAL FAQS",
        title: "Making Tax Digital (MTD) for Income Tax FAQs",
        intro: "These MTD FAQs explain digital records, compatible software, quarterly updates and the relationship between Making Tax Digital and Self Assessment.",
        sourceLabel: "Making Tax Digital for Income Tax guidance on GOV.UK",
        sourceUrl: "https://www.gov.uk/guidance/sign-up-for-making-tax-digital-for-income-tax",
        faqs: [
          { question: "What is Making Tax Digital for Income Tax?", answer: "Making Tax Digital for Income Tax is HMRC’s digital reporting approach for eligible sole traders and landlords. It uses compatible software and digital records to report income and expenses." },
          { question: "Who needs to use Making Tax Digital for Income Tax?", answer: "Eligibility depends on current HMRC rules, qualifying income and the rollout timetable. Check HMRC’s latest guidance because the groups required to use MTD can change over time." },
          { question: "Do landlords need to use Making Tax Digital for Income Tax?", answer: "Landlords may be within the MTD for Income Tax rules depending on their qualifying income and circumstances. Review the latest HMRC eligibility guidance rather than relying only on historic Self Assessment arrangements." },
          { question: "Do sole traders need compatible MTD software?", answer: "Eligible users need software that works with Making Tax Digital for Income Tax. Choose software that suits the business records you need to keep and confirm compatibility with the provider." },
          { question: "What digital records do I need to keep for Making Tax Digital?", answer: "Digital record requirements are part of the MTD process. Keep accurate, up-to-date income and expense information in a system that can support the required submissions." },
          { question: "What are MTD quarterly updates for Income Tax?", answer: "Quarterly updates are periodic reports sent through compatible software under the MTD process. They are based on digital records and form part of the reporting journey before finalising the tax position." },
          { question: "How do I sign up for Making Tax Digital for Income Tax?", answer: "HMRC provides an online sign-up route for eligible taxpayers and agents can assist where authorised. You will need to meet the applicable conditions and have the required Self Assessment history and information." },
          { question: "Can I voluntarily sign up for Making Tax Digital before it is mandatory?", answer: "HMRC may allow voluntary sign-up in certain cases. This can help a business or landlord prepare, but check the implications, software requirements and current guidance before joining." },
          { question: "What is the difference between MTD for VAT and MTD for Income Tax?", answer: "MTD for VAT relates to VAT records and VAT Return reporting, while MTD for Income Tax applies to qualifying income from self-employment and property. The eligibility and reporting processes are not identical." },
          { question: "Can an accountant help me move to Making Tax Digital?", answer: "Yes. An accountant can help review readiness, select an appropriate bookkeeping workflow, organise digital records and support registration and reporting, based on your business or property circumstances." },
        ],
      },
    ],
    sourceLabel: "Self Assessment tax return guidance on GOV.UK",
    sourceUrl: "https://www.gov.uk/self-assessment-tax-returns",
    relatedSlugs: ["vat", "cis", "hmrc"],
  },
  {
    slug: "mtd",
    visible: false,
    path: "/knowledge/making-tax-digital",
    eyebrow: "MAKING TAX DIGITAL",
    title: "Making Tax Digital (MTD) FAQs",
    metaTitle: "Making Tax Digital FAQs",
    metaDescription: "Making Tax Digital FAQs for UK sole traders, landlords and businesses: MTD for Income Tax, MTD VAT, digital records, software and quarterly updates.",
    intro: "Making Tax Digital FAQs for UK sole traders, landlords and businesses. Understand MTD for Income Tax, MTD for VAT, compatible software, digital records and reporting changes.",
    keywords: ["Making Tax Digital FAQs", "MTD for Income Tax", "MTD VAT", "MTD software"],
    articles: [
      { title: "MTD for Income Tax: getting ready as a sole trader or landlord", excerpt: "Understand the current eligibility journey, compatible software and the records you may need before moving to Making Tax Digital." },
      { title: "MTD VAT and MTD Income Tax: the key difference", excerpt: "Separate VAT record and return requirements from the emerging Income Tax reporting process so your software setup is fit for purpose." },
      { title: "Digital records and quarterly updates explained", excerpt: "A plain-English look at digital record keeping, periodic reporting and why consistent bookkeeping is the foundation of MTD compliance." },
    ],
    faqs: [
      { question: "What is Making Tax Digital for Income Tax?", answer: "Making Tax Digital for Income Tax is HMRC’s digital reporting approach for eligible sole traders and landlords. It uses compatible software and digital records to report income and expenses." },
      { question: "Who needs to use Making Tax Digital for Income Tax?", answer: "Eligibility depends on current HMRC rules, qualifying income and the rollout timetable. Check HMRC’s latest guidance because the groups required to use MTD can change over time." },
      { question: "Do landlords need to use Making Tax Digital for Income Tax?", answer: "Landlords may be within the MTD for Income Tax rules depending on their qualifying income and circumstances. Review the latest HMRC eligibility guidance rather than relying only on historic Self Assessment arrangements." },
      { question: "Do sole traders need compatible MTD software?", answer: "Eligible users need software that works with Making Tax Digital for Income Tax. Choose software that suits the business records you need to keep and confirm compatibility with the provider." },
      { question: "What digital records do I need to keep for Making Tax Digital?", answer: "Digital record requirements are part of the MTD process. Keep accurate, up-to-date income and expense information in a system that can support the required submissions." },
      { question: "What are MTD quarterly updates for Income Tax?", answer: "Quarterly updates are periodic reports sent through compatible software under the MTD process. They are based on digital records and form part of the reporting journey before finalising the tax position." },
      { question: "How do I sign up for Making Tax Digital for Income Tax?", answer: "HMRC provides an online sign-up route for eligible taxpayers and agents can assist where authorised. You will need to meet the applicable conditions and have the required Self Assessment history and information." },
      { question: "Can I voluntarily sign up for Making Tax Digital before it is mandatory?", answer: "HMRC may allow voluntary sign-up in certain cases. This can help a business or landlord prepare, but check the implications, software requirements and current guidance before joining." },
      { question: "What is the difference between MTD for VAT and MTD for Income Tax?", answer: "MTD for VAT relates to VAT records and VAT Return reporting, while MTD for Income Tax applies to qualifying income from self-employment and property. The eligibility and reporting processes are not identical." },
      { question: "Can an accountant help me move to Making Tax Digital?", answer: "Yes. An accountant can help review readiness, select an appropriate bookkeeping workflow, organise digital records and support registration and reporting, based on your business or property circumstances." },
    ],
    sourceLabel: "Making Tax Digital for Income Tax guidance on GOV.UK",
    sourceUrl: "https://www.gov.uk/guidance/sign-up-for-making-tax-digital-for-income-tax",
    relatedSlugs: ["vat", "self-assessment", "hmrc"],
  },
];

export const knowledgeTopicBySlug = Object.fromEntries(
  knowledgeTopics.map((topic) => [topic.slug, topic]),
) as Record<string, KnowledgeTopic>;
