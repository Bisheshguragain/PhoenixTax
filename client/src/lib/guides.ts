export type GuideSection = {
  heading: string;
  paragraphs: string[];
  checklist?: string[];
};

export type GuideSource = {
  label: string;
  url: string;
};

export type KnowledgeGuide = {
  slug: string;
  topicSlug: string;
  categoryLabel?: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  readingMinutes: number;
  sections: GuideSection[];
  sources: GuideSource[];
  relatedPaths: { label: string; href: string }[];
};

export const companiesHouseGuides: KnowledgeGuide[] = [
  {
    slug: "confirmation-statement-director-checklist",
    topicSlug: "companies-house",
    title: "Confirmation Statements: A Practical Director Checklist",
    metaTitle: "Confirmation Statement Checklist",
    metaDescription: "A practical Companies House confirmation statement checklist for UK directors: what to review, update, file and record before submitting CS01.",
    excerpt: "Understand what you are confirming, what must be updated and how to prepare before your Companies House filing is due.",
    readingMinutes: 8,
    sections: [
      {
        heading: "Why the confirmation statement deserves a proper review",
        paragraphs: [
          "A confirmation statement is not simply an administrative tick-box. It is the regular Companies House filing through which a company confirms that its public record is correct and up to date. For a director, that makes it a useful annual compliance checkpoint: a point to compare the company’s legal and public information with what has actually happened during the review period.",
          "It is easy to treat the filing as something to complete only when an email reminder arrives. That approach can create avoidable risk. Changes to directors, people with significant control, shareholders, share capital, the registered office or the company’s activity may need attention before the statement is submitted. A filing that is rushed without records being checked can perpetuate an inaccurate public record.",
          "Current Companies House guidance says that every company, including a dormant or non-trading company, must file a confirmation statement at least once every year. The guidance also makes clear that a statement is required even where no changes have occurred. In other words, the statement is an affirmative confirmation of the record, not only a form for reporting changes.[1]",
        ],
      },
      {
        heading: "Start with dates, access and responsibility",
        paragraphs: [
          "The first step is to identify the company’s confirmation date and filing deadline. These can be checked on the Companies House register. Do not rely only on an internal calendar, a previous return or an informal note from a director. When a company has filed early in the past, its confirmation date may have changed and the next review period may not fall when someone expects it to.",
          "A company should also confirm that it can access the online filing service. The appropriate sign-in credentials and authentication code should be held securely and only made available to people authorised to deal with the company’s filings. The authentication code is not a general company reference number; it helps authorise filing activity, so it should be treated carefully.",
          "Directors can delegate preparation to an accountant, company secretarial adviser or other trusted professional. Delegation can make the process more efficient, but it does not remove the director’s responsibility for making sure the company’s records, accounts and filings are accurate. A sensible workflow is for a preparer to collect the data and draft the filing, then for the director to review the key facts before approval.",
        ],
        checklist: [
          "Check the confirmation date and filing deadline on the Companies House register.",
          "Confirm access to the filing service and secure storage of the authentication code.",
          "Identify the director or adviser responsible for preparing the review.",
          "Create a short evidence file showing what was checked and who approved it.",
        ],
      },
      {
        heading: "Review the registered office, registered email and company activity",
        paragraphs: [
          "The registered office is the company’s official address for formal communications. It is not merely a contact preference. Important notices can be sent there, so directors should verify that the address remains appropriate, that post can be received there and that any service provider or occupier arrangement still works as intended. If the company has moved, confirm that the change was filed rather than assuming an address update in a business system changed the Companies House record.",
          "Companies House guidance also refers to the registered email address. This is used by Companies House to contact the company and is not published on the public register. The practical check is simple: does the company have access to the inbox, does it have appropriate continuity if a director or employee leaves, and is it monitored by someone who will act on formal correspondence?",
          "The company’s SIC code, which describes its business activity, is another useful item to review. Businesses can evolve from their original trading plan. A code selected at incorporation may no longer describe the main activity. The confirmation statement process includes an additional information section that can be used for changes such as the SIC code, so it is a sensible time to check that the public description remains reasonable.",
        ],
      },
      {
        heading: "Check directors, secretaries and identity-verification requirements",
        paragraphs: [
          "A director review should compare the current Companies House record with board minutes, appointment and resignation records, and the company’s actual management structure. If a director or secretary was appointed, resigned, changed name or changed service address, make sure the relevant update has been made through the appropriate Companies House process before the confirmation statement is sent.",
          "Identity verification has become an important part of the confirmation statement process. Current Companies House guidance states that directors must verify their identity and that a personal code is required for each director when filing the next confirmation statement. Companies House may not accept the statement until required director verification has been completed.[1]",
          "This is a good example of why a confirmation statement should not be left until the last day. Verification is not a task that should be discovered only when a filing screen refuses to proceed. Directors should check the current requirements and their own status early, especially where the company has multiple directors, recent appointments or individuals who are less familiar with Companies House systems.",
        ],
      },
      {
        heading: "Review PSCs, shareholdings and the statement of capital",
        paragraphs: [
          "A person with significant control, usually referred to as a PSC, is an individual or legal entity that meets statutory conditions for ownership or control. A common example is someone holding more than 25% of shares or voting rights, but control can take other forms. The point is not to rely on labels alone. Directors should compare the PSC register, shareholder records, relevant agreements and the Companies House entry.",
          "Share transactions, allotments, transfers, reorganisations and changes in voting rights can affect the shareholder information or statement of capital held on the public register. The confirmation statement provides an opportunity to identify whether the public information still reflects the company’s share structure. Where there has been a more complex transaction, obtain company secretarial or legal advice rather than guessing how it should be recorded.",
          "The review should also consider whether any PSC exemptions or special conditions apply. This is an area where precision matters because the public register is designed to provide transparency about ownership and control. If the company has had investment, a family transfer, a restructuring or an informal change in who makes decisions, document the facts and assess the reporting implications properly.",
        ],
      },
      {
        heading: "File, pay and retain evidence of the decision",
        paragraphs: [
          "Once the information has been checked, the company can file its confirmation statement. Companies House guidance explains that a company normally reviews its records at least once every 12 months and may file within 14 days after the end of the review period. A company can also file early, but early filing may establish a new confirmation statement date, which changes the start of the next review period.[1]",
          "The annual fee and payment period should be treated separately from the review period. A company may only need to pay the fee with the first confirmation statement in its payment period, but the current fee and payment process should always be checked directly with Companies House because these can change. Keep the submission confirmation, payment evidence and any internal approval note with the company’s compliance records.",
          "After filing, update the company’s internal compliance calendar. Record the next likely review date, identify who receives reminders and set an earlier internal preparation date. The goal is not just to meet one filing deadline; it is to make the next review predictable, supported by records and less dependent on last-minute memory.",
        ],
      },
      {
        heading: "A practical annual routine for directors",
        paragraphs: [
          "The strongest confirmation statement process is continuous rather than annual. When a director appointment, share transfer, registered office change or PSC event occurs, record it promptly and seek advice on the correct filing. The annual statement then becomes a validation exercise rather than a reconstruction of a year’s events.",
          "Keep a simple director compliance pack: incorporation documents, articles, shareholder records, PSC information, confirmation statements, filing receipts, board minutes and evidence of material changes. The pack does not need to be complicated, but it should be organised enough for a director or adviser to see what happened and when.",
          "If the company has experienced significant changes, the confirmation statement may sit alongside accounts, Corporation Tax, payroll, VAT or pension duties. Treat those obligations as related but distinct. A confirmation statement does not replace annual accounts, a Company Tax Return or a tax payment. It confirms company information held by Companies House. That distinction helps directors give each process the right attention.",
        ],
      },
      {
        heading: "When to pause and obtain professional help",
        paragraphs: [
          "Most straightforward confirmation statement reviews can be managed with a clear checklist and current company records. A director should pause rather than guess, however, where ownership has changed, shares have been issued or transferred, a person may have become or ceased to be a PSC, a director’s appointment or resignation was not filed at the time, or the company has been inactive and is now restarting. These are not reasons to avoid filing; they are reasons to make sure the statement reflects the legal facts.",
          "It is also sensible to get help if the Companies House record conflicts with the company’s own documents, if an authentication code cannot be located, if identity-verification requirements are unclear, or if a strike-off notice, penalty notice or other official correspondence has been received. An adviser can help organise the facts, identify the relevant filing route and explain what a director needs to approve. Professional support can reduce administrative pressure, but a director should still understand the core information being confirmed and retain the final filing evidence with the company’s records.",
        ],
      },
    ],
    sources: [
      { label: "Companies House: Filing your company’s confirmation statement", url: "https://www.gov.uk/guidance/filing-your-companys-confirmation-statement" },
      { label: "Companies House: Find and update company information", url: "https://find-and-update.company-information.service.gov.uk/" },
      { label: "GOV.UK: Running a limited company", url: "https://www.gov.uk/running-a-limited-company" },
    ],
    relatedPaths: [
      { label: "Companies House FAQs", href: "/knowledge/companies-house" },
      { label: "Corporation Tax FAQs", href: "/knowledge/hmrc/corporation-tax" },
    ],
  },
  {
    slug: "company-accounts-and-corporation-tax",
    topicSlug: "companies-house",
    title: "Company Accounts and Corporation Tax: What Is the Difference?",
    metaTitle: "Company Accounts vs Corporation Tax",
    metaDescription: "Learn how UK company accounts and Corporation Tax differ, including records, filing routes, deadlines and director responsibilities.",
    excerpt: "Separate the Companies House annual accounts process from your HMRC Corporation Tax responsibilities.",
    readingMinutes: 9,
    sections: [
      {
        heading: "The short answer: related work, different legal jobs",
        paragraphs: [
          "Limited company directors often use the words “accounts”, “tax return” and “Companies House filing” as if they describe one task. They do not. Company accounts and Corporation Tax work use much of the same underlying financial information, but they serve different legal purposes, go to different public bodies and can have different deadlines.",
          "Statutory annual accounts are prepared from the company’s financial records at the end of its financial year. They are sent to Companies House and are also provided to shareholders and certain others entitled to receive them. HMRC receives accounts as part of the Company Tax Return process, but the tax return itself is a distinct HMRC filing used to report taxable profits and the Corporation Tax calculation.[2]",
          "Understanding the separation prevents two common errors. The first is believing that filing accounts at Companies House automatically completes the Corporation Tax work. The second is believing that a Corporation Tax payment or return automatically updates the Companies House public record. Directors should plan for both compliance streams, even where software or an accountant can submit information through a combined route.",
        ],
      },
      {
        heading: "What statutory annual accounts are for",
        paragraphs: [
          "Statutory accounts show the company’s financial position and performance for a financial year. Government guidance describes core components such as a balance sheet, a profit and loss account, notes to the accounts and, unless the company is a micro-entity, a director’s report. Depending on the company’s size and circumstances, an auditor’s report may also be required.[2]",
          "The accounts are not simply an HMRC tax calculation. They are a structured financial report prepared under the relevant accounting framework. They are used by shareholders, Companies House, lenders, suppliers and other stakeholders who may need to understand the company’s financial position. The public filing version may contain less detail for eligible small or micro companies, but it remains an important statutory document.",
          "The balance sheet needs particular care. It shows what the company owns, owes and is owed at the period end, and it must be approved and signed in accordance with the applicable rules. Directors should not view this as a formality. Signing accounts means taking responsibility for whether the reported position is reasonably supported by the company’s books, reconciliations and evidence.",
        ],
      },
      {
        heading: "What the Company Tax Return is for",
        paragraphs: [
          "The Company Tax Return is an HMRC document. It reports the company’s taxable profits and its Corporation Tax calculation for the relevant Corporation Tax accounting period. The accounting period is usually aligned with the financial year but does not always match exactly, particularly in the first period after incorporation, when a company changes its accounting reference date or when other events affect the reporting period.",
          "Taxable profit is not necessarily the same as the profit shown in the accounts. Accounting profit is the starting point, but tax rules can require adjustments. Examples can include capital allowances, disallowable expenditure, reliefs, timing differences or specific transactions. The exact treatment depends on the facts, so companies should not assume that a profit and loss figure can be copied into a tax return without review.",
          "HMRC expects the company to work out, report and pay its Corporation Tax. Government guidance makes clear that companies do not normally wait for an HMRC bill to begin this process. Good year-end planning therefore includes a provisional tax estimate, a review of records and enough time to resolve queries before the applicable payment and filing deadlines.[3]",
        ],
      },
      {
        heading: "Why the deadlines differ",
        paragraphs: [
          "The Accounts and tax returns for private limited companies guidance gives a useful high-level timetable. It currently states that a private limited company normally files annual accounts with Companies House within 9 months after the financial year ends, pays Corporation Tax or tells HMRC it does not owe any within 9 months and 1 day after the Corporation Tax accounting period ends, and files the Company Tax Return within 12 months after that accounting period ends.[4]",
          "These are different deadlines with different consequences. They should be put in a compliance calendar separately, with earlier internal dates for bookkeeping completion, director review, query resolution and filing approval. First accounts can have a different deadline, and a company that restarts after being dormant may have additional steps. Always check the current due dates for the individual company rather than relying on a generic year-end rule.",
          "It may be possible to file accounts and the Company Tax Return together using suitable software or an adviser, but a combined submission route does not eliminate the need to understand the obligations. The director should know which documents are being submitted, to whom, what period they cover and whether the Corporation Tax payment has been planned separately.",
        ],
        checklist: [
          "Record the financial year end and Corporation Tax accounting period separately.",
          "Set internal preparation dates before the Companies House, HMRC payment and HMRC return deadlines.",
          "Reconcile bank, payroll, VAT, director loan and balance sheet accounts before drafting accounts.",
          "Review tax adjustments rather than assuming accounting profit equals taxable profit.",
        ],
      },
      {
        heading: "The records both processes depend on",
        paragraphs: [
          "Good accounts and a sound tax return begin with the same discipline: reliable records. This usually means a clear business bank trail, sales invoices, purchase invoices, receipts, expense evidence, payroll data, VAT information where applicable, loan records, asset information and records of money moving between the company and its directors or shareholders.",
          "The quality of these records affects both speed and accuracy. If sales are not reconciled, expenses are missing or director transactions are unclear, the accounts may be delayed and the tax calculation may require estimates or corrections. A director should make time during the year for bookkeeping reviews rather than leaving all classification and document collection until the accountant asks for information after year end.",
          "The company is a separate legal entity. Keeping company and personal finances separate is therefore not merely convenient. Government guidance highlights the need for a clear division between the company’s finances and those of owners and directors. A dedicated business bank account and a documented process for director transactions make the year-end process considerably easier.[5]",
        ],
      },
      {
        heading: "Small, micro and dormant companies still need careful treatment",
        paragraphs: [
          "Some companies may be eligible for simpler accounts because they are small, micro-entities or dormant. That can reduce the amount of information filed publicly, but it does not mean records can be informal or that Corporation Tax obligations disappear automatically. Eligibility conditions, filing choices and HMRC treatment should be checked for the company’s circumstances.",
          "A dormant company is not simply a company with low sales. Dormancy can mean different things for Companies House and for HMRC. A director should confirm the company’s actual trading and tax status, retain evidence and deal with any notification or return requirement. Restarting a company after a period of dormancy can also create additional filing and registration steps.",
          "Where a company has no activity, it can be tempting to postpone accounts and tax work. In practice, the simplest dormant filings are often easiest when completed promptly using records that clearly demonstrate the company’s status. Waiting until a deadline approaches makes it harder to distinguish a genuinely dormant period from overlooked transactions or unaddressed bank charges.",
        ],
      },
      {
        heading: "A director’s practical year-end workflow",
        paragraphs: [
          "Start before the year end if possible. Review bookkeeping, clear unreconciled transactions, identify unusual expenses, confirm payroll and VAT information, and make a list of assets, loans and outstanding invoices. Once the year ends, avoid changing records casually without a clear audit trail. If information is corrected, keep a note of why.",
          "When the draft accounts are ready, directors should review the profit and loss account, balance sheet, notes, director loan position and any items that appear unusual. Ask questions in plain English. What does this creditor represent? Why has an expense increased? Is the cash position consistent with the bank? The role is not to recreate every calculation but to recognise that approval requires an informed review.",
          "Then consider the Corporation Tax calculation and payment separately. Ask what adjustments have been made to accounting profit, whether there are any relief claims or losses, what payment date applies and how payment will be funded. Keep final copies of filed accounts, the tax return, tax computation, filing receipts and payment confirmation together in the company’s year-end records.",
        ],
      },
      {
        heading: "When professional support adds value",
        paragraphs: [
          "An accountant can prepare accounts, calculate taxable profits, explain tax adjustments, file documents and help directors create better records. The greatest value often comes from involvement before the deadline: setting up bookkeeping habits, identifying issues early and making sure a director understands what needs approval.",
          "Professional support is especially useful where the company has changed ownership, has significant director loan activity, owns assets, trades internationally, has complex VAT or payroll issues, has received HMRC correspondence or is approaching a filing deadline without complete records. These situations can affect both financial reporting and tax treatment.",
          "The director remains central to the process. Accounts and the Company Tax Return are different but connected responsibilities. Once that distinction is understood, a company can plan its records, timetable and adviser communication around the full compliance picture rather than treating each filing as an isolated emergency.",
        ],
      },
    ],
    sources: [
      { label: "GOV.UK: Prepare annual accounts for a private limited company", url: "https://www.gov.uk/annual-accounts" },
      { label: "GOV.UK: Accounts and tax returns for private limited companies", url: "https://www.gov.uk/prepare-file-annual-accounts-for-limited-company" },
      { label: "GOV.UK: Corporation Tax", url: "https://www.gov.uk/corporation-tax" },
    ],
    relatedPaths: [
      { label: "Corporation Tax FAQs", href: "/knowledge/hmrc/corporation-tax" },
      { label: "Companies House FAQs", href: "/knowledge/companies-house" },
    ],
  },
  {
    slug: "keeping-company-records-accurate",
    topicSlug: "companies-house",
    title: "Keeping Company Records Accurate Throughout the Year",
    metaTitle: "How to Keep Company Records Accurate",
    metaDescription: "A practical guide to company and accounting records for UK limited companies: statutory registers, invoices, bank records, PSC data, retention and compliance.",
    excerpt: "A simple overview of directors, registered office details, PSC information and the records a limited company should maintain.",
    readingMinutes: 9,
    sections: [
      {
        heading: "Accurate records are a year-round director responsibility",
        paragraphs: [
          "Keeping company records accurate is one of the foundations of running a UK limited company. It supports annual accounts, the Company Tax Return, VAT and payroll obligations where relevant, Companies House filings, business decisions and any later request for evidence. When records are maintained throughout the year, deadlines become a review and reporting exercise rather than an attempt to reconstruct the past.",
          "Government guidance distinguishes between records about the company itself and financial or accounting records. Both matter. Company records establish who owns or controls the company and what legal decisions have been made. Accounting records explain the company’s financial activity. A company can have neat bookkeeping but an incomplete statutory record, or complete statutory records but disorganised financial evidence. Both gaps create compliance risk.[5]",
          "The director can ask an accountant, bookkeeper, payroll provider or company secretary to help, but responsibility does not disappear. A useful principle is that the company should be able to explain each important fact: who made a decision, when it happened, what record supports it and whether the relevant external filing has been completed.",
        ],
      },
      {
        heading: "Keep statutory company information in one controlled place",
        paragraphs: [
          "Company records include information about shareholders, shareholder votes and resolutions, certain debentures, indemnities, share transactions and loans or mortgages secured against company assets. These records may not all change every month, but they should be collected when an event occurs and stored where a director or adviser can find them without relying on memory or an old email chain.",
          "Shareholder decisions deserve particular attention. A change in shares, voting rights, ownership, dividend approval, director appointment or other corporate action may require formal documentation and could affect Companies House information. Record the decision, retain the signed document or written resolution and consider whether the event requires a filing. If a company uses informal discussion but never records the outcome, it becomes difficult to prove what was agreed later.",
          "The registered office, registered email, directors and PSC information should also be reviewed regularly. Do not wait for the confirmation statement to discover that a director moved, a service address is outdated or a shareholder transfer changed who controls the company. Update internal records first, then use the appropriate Companies House filing route as required.",
        ],
      },
      {
        heading: "Separate company money from personal money",
        paragraphs: [
          "A limited company is legally separate from its owners and directors. That separation should be visible in practical systems. Government guidance says there must be a clear division between company finances and those of owners and directors, and identifies separate banking as the simplest way to achieve this.[5]",
          "In practice, use a business bank account for company receipts and payments. If a director pays a company expense personally, record it as a clear director transaction supported by the receipt. If the company pays a personal cost or a director withdraws money, record the nature of the transaction rather than leaving it as an unexplained bank entry. These records can affect the accounts, tax treatment and director loan account.",
          "The benefit is not only compliance. Clean separation improves cash-flow visibility. Directors can see what the business has earned, what it owes, whether VAT or tax money needs to be reserved and whether a payment is business-related. It also reduces the chance of an expense being claimed twice, forgotten or incorrectly classified at year end.",
        ],
        checklist: [
          "Use a dedicated business bank account for company transactions.",
          "Keep receipts, invoices and agreements linked to significant payments.",
          "Record director-paid expenses and company-paid personal items clearly.",
          "Reconcile the bank account regularly rather than relying on an annual catch-up.",
        ],
      },
      {
        heading: "Build a reliable accounting evidence trail",
        paragraphs: [
          "Accounting records should show all money received and spent, assets owned, debts owed or due to the company, stock where relevant, goods bought and sold, and information needed to prepare annual accounts and the Company Tax Return. Examples of supporting evidence include invoices, contracts, bank statements, delivery notes, orders, petty cash records and correspondence.[5]",
          "The best system is one that captures evidence close to the transaction. Photograph or scan receipts promptly, issue sales invoices in a consistent format, attach contracts to larger projects and reconcile transactions against the bank. If software is used, make sure the digital entry and supporting document can be connected. A label such as “expense” is rarely enough on its own if a later reviewer needs to understand what was bought and why.",
          "For businesses with stock, assets, loans, payroll or VAT, create additional routines. Stock records should support the year-end figure. Asset purchases should be identifiable with purchase evidence and disposal details. Loan agreements should be stored with repayment records. Payroll reports should match the amounts paid through the bank. VAT records should support submitted returns. Each routine reduces the number of questions that have to be answered at year end.",
        ],
      },
      {
        heading: "Keep PSC, director and share information current",
        paragraphs: [
          "People with significant control information is not a one-time incorporation task. Ownership and control can change after an investment, share transfer, family arrangement, voting agreement or restructuring. A company should have a simple process for asking whether a proposed transaction affects share ownership, voting rights, the right to appoint directors or another form of control.",
          "Directors should also monitor changes to personal details, service addresses, appointments and resignations. The same applies to the registered office and registered email. The company’s internal record should be updated at the point of change, then compared with the Companies House register. Waiting for an annual filing can mean the public record is out of date for months.",
          "Where a change is complex, do not force it into a generic template. Share reorganisations, new investment, trusts, overseas ownership and changes in control can have company law and tax implications. Obtain appropriate professional advice and retain the underlying legal documents with the company records.",
        ],
      },
      {
        heading: "Understand retention, security and lost records",
        paragraphs: [
          "Current HMRC guidance says that companies normally need to keep records for 6 years from the end of the last company financial year they relate to. Longer retention can be required where a transaction covers more than one accounting period, an asset is expected to last more than 6 years, a Company Tax Return was filed late or HMRC has started a compliance check.[5]",
          "Retention is only useful if records remain accessible and secure. Use clear folder names, controlled access, routine backups and a method for retaining original source documents where needed. Directors should know where the company’s accounting system, statutory documents, filing receipts and key passwords are held. A process that depends on one former employee’s laptop or private email account is not a resilient record-keeping system.",
          "If records are lost, stolen or destroyed, act quickly. Guidance says the company should do its best to recreate them, notify its Corporation Tax office without delay where records cannot be replaced and include the position in the Company Tax Return. The practical response may include requesting duplicate bank statements, invoices or supplier records and documenting what cannot be reconstructed.[5]",
        ],
      },
      {
        heading: "Use monthly and quarterly checks to prevent annual surprises",
        paragraphs: [
          "A short monthly process can make a large difference. Reconcile the bank, review unpaid sales invoices, identify expenses without receipts, record director transactions, check payroll and VAT payments, and file documents from the period. This does not need to be a long meeting, but it should be consistent enough that the company can identify gaps before they become old and difficult to solve.",
          "A quarterly director review can add the statutory dimension. Check whether the registered office, registered email, directors, shareholders, PSCs, share capital and SIC code remain correct. Confirm whether any board or shareholder decisions need formal records. Use the review to prepare for the next confirmation statement rather than treating the confirmation statement as the first time those questions are asked.",
          "At year end, the accountant or director can then focus on analysis and compliance rather than data rescue. Better records improve the quality of accounts, make tax calculations easier to explain and give the business clearer information for decisions on pricing, investment, staffing or dividends.",
        ],
      },
      {
        heading: "A simple records checklist for a growing company",
        paragraphs: [
          "The right level of detail varies by business, but every limited company benefits from a clear record map. Identify where statutory documents are held, where financial documents are stored, who can approve transactions, how bank reconciliations are reviewed and when the director checks the Companies House record. Build the map into onboarding for new directors, administrators or finance staff.",
          "Record keeping is not about creating unnecessary administration. It is about making the company’s history understandable and defensible. If an invoice, resolution or ownership change is important enough to affect the company, it is important enough to be stored in a way that can be found and explained later.",
          "If the company has fallen behind, begin with the current period rather than trying to perfect everything at once. Reconcile the bank, collect the highest-value missing evidence, identify the statutory changes and ask for help with unusual or historic issues. A structured catch-up plan is usually more effective than continuing with incomplete records because the backlog feels too large.",
        ],
      },
    ],
    sources: [
      { label: "GOV.UK: Company and accounting records", url: "https://www.gov.uk/running-a-limited-company/company-and-accounting-records" },
      { label: "GOV.UK: Running a limited company", url: "https://www.gov.uk/running-a-limited-company" },
      { label: "Companies House: Filing your company’s confirmation statement", url: "https://www.gov.uk/guidance/filing-your-companys-confirmation-statement" },
    ],
    relatedPaths: [
      { label: "Companies House FAQs", href: "/knowledge/companies-house" },
      { label: "HMRC FAQs", href: "/knowledge/hmrc" },
    ],
  },
];

import { allTopicGuides } from "./allTopicGuides";

export const knowledgeGuides: KnowledgeGuide[] = [...companiesHouseGuides, ...allTopicGuides];

export const companiesHouseGuideBySlug = Object.fromEntries(
  companiesHouseGuides.map((guide) => [guide.slug, guide]),
) as Record<string, KnowledgeGuide>;

export const knowledgeGuideBySlug = Object.fromEntries(
  knowledgeGuides.map((guide) => [guide.slug, guide]),
) as Record<string, KnowledgeGuide>;

export function guidesForTopic(topicSlug: string) {
  return knowledgeGuides.filter((guide) => guide.topicSlug === topicSlug);
}
