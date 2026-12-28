/**
 * Structured content for the dedicated UAE E-Invoicing page (/services/e-invoicing).
 * Aligned with UAE Ministry of Finance Ministerial Decisions No. 243 & 244 of 2025.
 * No invented penalties, registration fees, ASP pricing, or unverified claims.
 */

export const eInvoicingBenefits = [
  {
    id: 'faster-processing',
    icon: 'Zap',
    title: 'Faster invoice processing',
    description:
      'Exchange structured invoices directly between systems to shorten approval and billing cycles.',
  },
  {
    id: 'less-manual-entry',
    icon: 'FileEdit',
    title: 'Reduced manual data entry',
    description:
      'Eliminate repetitive re-keying from PDFs or paper documents into your accounting platform.',
  },
  {
    id: 'financial-accuracy',
    icon: 'CheckCircle2',
    title: 'Improved financial accuracy',
    description:
      'Automated validation checks catch missing fields and formatting errors before transmission.',
  },
  {
    id: 'easier-reconciliation',
    icon: 'GitCompareArrows',
    title: 'Easier account reconciliation',
    description:
      'Standardised invoice records line up cleanly with purchase orders, bank feeds and ledgers.',
  },
  {
    id: 'transparency',
    icon: 'Eye',
    title: 'Enhanced business transparency',
    description:
      'Track invoice status in real time with a clear digital audit trail across buyers and suppliers.',
  },
  {
    id: 'compliance-readiness',
    icon: 'ShieldCheck',
    title: 'Regulatory compliance readiness',
    description:
      'Build repeatable workflows aligned with UAE structured invoicing and tax reporting rules.',
  },
];

export const eInvoicingWhoItems = [
  'Mainland companies',
  'Free zone companies',
  'Small and medium enterprises',
  'Large corporations',
  'Eligible VAT-registered businesses',
  'Eligible non-VAT-registered businesses',
  'Businesses supplying government entities',
];

export const eInvoicingExclusions = [
  'Businesses exclusively conducting B2C transactions.',
  'Specified government activities performed in a sovereign capacity.',
  'Certain international airline transportation services.',
  'Qualifying exempt or zero-rated financial services.',
  'Natural persons who are not taxable persons, where specified under the regulations.',
  'Eligible transactions between members of the same VAT group, temporarily excluded for 24 months from 1 January 2027.',
  'Other specifically excluded transactions under UAE regulations.',
];

export const eInvoicingTransactionTypes = [
  {
    id: 'b2b',
    code: 'B2B',
    title: 'Business to Business',
    status: 'In Scope',
    inScope: true,
    description: 'Transactions between two businesses.',
    example: 'A wholesale company supplies products to a retail company.',
  },
  {
    id: 'b2g',
    code: 'B2G',
    title: 'Business to Government',
    status: 'In Scope',
    inScope: true,
    description: 'Transactions between businesses and government entities.',
    example: 'An IT company supplies software to a government department.',
  },
  {
    id: 'b2c',
    code: 'B2C',
    title: 'Business to Consumer',
    status: 'Currently Excluded',
    inScope: false,
    description: 'Transactions involving direct sales to individual consumers.',
    example: 'A customer purchases clothes from a retail store for personal use.',
  },
];

export const eInvoicingImplementationSteps = [
  {
    step: '01',
    icon: 'ClipboardCheck',
    title: 'Business & Readiness Assessment',
    description:
      'We review your transaction profile, invoice volumes, revenue tier and current bookkeeping setup to establish your starting point.',
  },
  {
    step: '02',
    icon: 'Scale',
    title: 'Eligibility and Compliance Review',
    description:
      'We assess which B2B, B2G and B2C flows fall within scope under applicable UAE regulations, noting relevant exclusions and target timelines.',
  },
  {
    step: '03',
    icon: 'Network',
    title: 'ASP Selection & Onboarding',
    description:
      'We help you evaluate Accredited Service Providers and coordinate the onboarding details required to connect to the UAE network.',
  },
  {
    step: '04',
    icon: 'Plug',
    title: 'Accounting Software Integration',
    description:
      'We assist with aligning your accounting platform, master data and invoice fields with your chosen ASP and structured data format.',
  },
  {
    step: '05',
    icon: 'TestTube2',
    title: 'Invoice Testing & Implementation',
    description:
      'We validate sample electronic invoices end to end—checking structure, transmission and status updates—before transitioning live workflows.',
  },
  {
    step: '06',
    icon: 'RefreshCw',
    title: 'Ongoing Bookkeeping & Compliance Support',
    description:
      'We keep your monthly books reconciled, monitor changes in requirements and support accurate reporting as your business grows.',
  },
];

export const eInvoicingChecklistItems = [
  { id: 'records', label: 'Accounting records updated' },
  { id: 'tin-trn', label: 'Business TIN and TRN details reviewed' },
  { id: 'master-data', label: 'Customer and supplier information organised' },
  { id: 'software', label: 'Accounting software compatibility reviewed' },
  { id: 'asp', label: 'ASP appointment completed' },
  { id: 'configured', label: 'Electronic invoices configured' },
  { id: 'testing', label: 'Invoice testing completed' },
  { id: 'training', label: 'Accounting team trained' },
];

export const eInvoicingSoftwarePlatforms = [
  {
    id: 'zoho-books',
    name: 'Zoho Books',
    featured: true,
    tag: 'Primary Cloud Platform',
    description:
      'Ideal for SMEs and growing UAE businesses looking to organise master data, structure tax fields and streamline invoice workflows ahead of ASP connectivity.',
    highlights: [
      'Structured customer, supplier & tax records',
      'Clean chart of accounts & monthly reconciliation',
      'API-ready architecture (subject to ASP compatibility)',
    ],
  },
  {
    id: 'odoo',
    name: 'Odoo',
    featured: false,
    tag: 'Modular ERP',
    description:
      'Commonly used by trading, manufacturing and service firms needing connected sales, inventory and invoicing workflows reviewed for e-invoicing readiness.',
    highlights: [
      'Sales-to-ledger document mapping',
      'Entity & tax code alignment',
    ],
  },
  {
    id: 'sap',
    name: 'SAP',
    featured: false,
    tag: 'Enterprise ERP',
    description:
      'Suited to larger or multi-entity organisations aligning ERP billing data, validation rules and middleware with an Accredited Service Provider.',
    highlights: [
      'Structured data field gap reviews',
      'Coordination with internal IT & ASP teams',
    ],
  },
];

export const eInvoicingFaqs = [
  {
    id: 'new-tax',
    question: 'Is E-Invoicing a new tax?',
    answer:
      'No. E-Invoicing is not a new tax and does not introduce a new tax rate. It is a standardised digital framework for issuing, exchanging and reporting structured business invoices electronically under UAE regulations.',
  },
  {
    id: 'who-must-implement',
    question: 'Who must implement E-Invoicing?',
    answer:
      'Under the UAE E-Invoicing framework, businesses conducting eligible commercial transactions (primarily B2B and B2G) must adopt electronic invoicing regardless of VAT registration status, unless a specific regulatory exclusion applies. Annual revenue determines the implementation phase.',
  },
  {
    id: 'free-zone',
    question: 'Is E-Invoicing mandatory for free zone companies?',
    answer:
      'Yes, free zone companies carrying out in-scope B2B or B2G transactions are generally covered by the UAE E-Invoicing framework on the same phased timeline as mainland entities, subject to specific regulatory exclusions.',
  },
  {
    id: 'non-vat',
    question: 'Do non-VAT-registered businesses need E-Invoicing?',
    answer:
      'Potentially yes. VAT registration status alone does not determine E-Invoicing applicability. Eligible businesses below the VAT threshold that conduct in-scope B2B or B2G transactions must still assess their obligations based on applicable exclusions and revenue tier.',
  },
  {
    id: 'what-is-peppol',
    question: 'What is Peppol?',
    answer:
      'Peppol is an international, standardised electronic document exchange network. The UAE framework uses a decentralised five-corner model based on Peppol standards (PINT AE structured format) so businesses can exchange validated e-invoices through Accredited Service Providers.',
  },
  {
    id: 'what-is-asp',
    question: 'What is an ASP?',
    answer:
      'An Accredited Service Provider (ASP) is a provider accredited under the UAE framework to connect businesses to the E-Invoicing network. ASPs validate structured invoice data, transmit invoices between suppliers and buyers, and facilitate tax data reporting to the UAE tax authorities.',
  },
  {
    id: 'tin-vs-trn',
    question: 'What is the difference between TIN and TRN?',
    answer:
      'A TIN (Tax Identification Number) is the core identifier issued to a taxable person by the Federal Tax Authority. A TRN (Tax Registration Number) is issued specifically upon registration for a tax such as VAT or Corporate Tax. Keeping both records accurate is essential for structured e-invoicing.',
  },
  {
    id: 'b2c-apply',
    question: 'Does E-Invoicing apply to B2C transactions?',
    answer:
      'B2C (Business to Consumer) transactions are currently excluded from mandatory UAE E-Invoicing. However, businesses that handle both B2B and B2C sales must evaluate each transaction stream separately, as their B2B or B2G invoices may still fall in scope.',
  },
  {
    id: 'few-invoices',
    question: 'What if my business generates only two or three invoices every month?',
    answer:
      'Low invoice volume does not automatically exempt a business. If your entity conducts eligible B2B or B2G transactions and is not covered by a specific exclusion, you should still prepare and connect through an appropriate ASP by your applicable deadline.',
  },
  {
    id: 'existing-software',
    question: 'Can I use my existing accounting software?',
    answer:
      'In many cases, yes—depending on whether your platform supports structured invoice data fields and can integrate with your chosen Accredited Service Provider. CKBS reviews software compatibility and helps plan any adjustments needed.',
  },
  {
    id: 'how-much-cost',
    question: 'How much does E-Invoicing cost?',
    answer:
      'Total cost depends on your business size, invoice volume, accounting software readiness, integration scope and the Accredited Service Provider you select. Contact CKBS for a tailored readiness review after assessing your exact requirements.',
  },
  {
    id: 'how-ckbs-helps',
    question: 'How can CKBS help my business?',
    answer:
      'CKBS supports you end to end with readiness assessments, scope and compliance reviews, ASP selection and onboarding coordination, accounting software alignment, invoice testing and ongoing bookkeeping support. CKBS acts as your accounting and implementation adviser, not as an Accredited Service Provider.',
  },
];
