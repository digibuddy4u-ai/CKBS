/**
 * Hero orbital service labels and future Services section data.
 * Outer ring (4 services) and Inner ring (4 services) rotate in opposite directions.
 */
export const heroOrbitServices = {
  outerRing: [
    {
      id: 'accounting-bookkeeping',
      label: 'Accounting & Bookkeeping',
      shortLabel: 'Accounting & Bookkeeping',
      icon: 'Calculator',
      href: '#services',
      initialAngleDeg: -45,
      summary: 'Monthly ledgers, reconciliations, and IFRS-ready accounts.',
    },
    {
      id: 'vat-corporate-tax',
      label: 'VAT & Corporate Tax',
      shortLabel: 'VAT & Corporate Tax',
      icon: 'Percent',
      href: '#services',
      initialAngleDeg: 45,
      summary: 'UAE Corporate Tax & VAT registrations, returns, and reviews.',
    },
    {
      id: 'financial-reporting',
      label: 'Financial Reporting',
      shortLabel: 'Financial Reporting',
      icon: 'BarChart3',
      href: '#services',
      initialAngleDeg: 135,
      summary: 'Executive P&L, balance sheet, and cashflow intelligence.',
    },
    {
      id: 'business-advisory',
      label: 'Business Advisory',
      shortLabel: 'Business Advisory',
      icon: 'Compass',
      href: '#services',
      initialAngleDeg: 225,
      summary: 'Strategic financial planning, budgeting, and growth clarity.',
    },
  ],
  innerRing: [
    {
      id: 'payroll-hr',
      label: 'Payroll & HR',
      shortLabel: 'Payroll & HR',
      icon: 'Users',
      href: '#services',
      initialAngleDeg: 0,
      summary: 'WPS payroll runs, leave accruals, and gratuity compliance.',
    },
    {
      id: 'zoho-implementation',
      label: 'Zoho Implementation',
      shortLabel: 'Zoho Implementation',
      icon: 'Layers',
      href: '#services',
      initialAngleDeg: 90,
      summary: 'Cloud accounting setup, chart of accounts, and automation.',
    },
    {
      id: 'e-invoicing',
      label: 'E-Invoicing',
      shortLabel: 'E-Invoicing',
      icon: 'FileCheck2',
      href: '#services',
      initialAngleDeg: 180,
      summary: 'UAE-compliant digital invoicing pipelines and integrations.',
    },
    {
      id: 'back-office-support',
      label: 'Back Office Support',
      shortLabel: 'Back Office Support',
      icon: 'Headset',
      href: '#services',
      initialAngleDeg: 270,
      summary: 'Receivables, payables, and day-to-day finance operations.',
    },
  ],
};

export const coreServices = [
  ...heroOrbitServices.outerRing,
  ...heroOrbitServices.innerRing,
];

/**
 * Interactive 5-practice showcase data ("Our Services" section).
 * Powers both the desktop vertical tablist + sticky preview stage and the mobile accordion.
 */
export const practiceAreas = [
  {
    id: 'accounting',
    slug: 'bookkeeping',
    stepNo: '01',
    title: 'Bookkeeping',
    cadence: 'Every month',
    description:
      'Books kept every month, reconciled to the bank and closed properly at year end, in the software you already use.',
    ctaLabel: 'Open Bookkeeping',
    ctaHref: '/services/bookkeeping',
    subLinks: [
      { label: 'Bookkeeping', href: '/services/bookkeeping' },
      { label: 'Reconciliation & backlog accounting', href: '/services/backlog-accounting' },
      { label: 'Payroll outsourcing', href: '/services/payroll-outsourcing' },
      { label: 'CFO services', href: '/services/cfo-services' },
    ],
    previewType: 'accounting',
    previewData: {
      title: 'General ledger · Oct 2026',
      currency: 'AED',
      account: '1010 · Bank, current account',
      rows: [
        { date: '04 Oct', label: 'Customer receipt #408', amount: '18,450.00', type: 'dr' },
        { date: '11 Oct', label: 'Supplier settlement', amount: '9,120.50', type: 'cr' },
        { date: '18 Oct', label: 'WPS payroll run', amount: '24,600.00', type: 'cr' },
        { date: '24 Oct', label: 'Retainer invoice #512', amount: '28,800.00', type: 'dr' },
        { date: '29 Oct', label: 'Cloud & banking fees', amount: '6,382.00', type: 'cr' },
      ],
      totalDr: '47,250.00',
      totalCr: '40,102.50',
      stampTitle: 'RECONCILED',
      stampSub: 'difference AED 0.00',
    },
  },
  {
    id: 'audit',
    slug: 'audit',
    stepNo: '02',
    title: 'Audit & Assurance',
    cadence: 'Once a year',
    description:
      'Audits for your free zone, your bank and your shareholders, and assurance work when a deal or a dispute needs numbers that hold.',
    ctaLabel: 'Open Audit & Assurance',
    ctaHref: '/services/audit',
    subLinks: [
      { label: 'External audit', href: '/services/external-audit' },
      { label: 'Internal audit', href: '/services/internal-audit' },
    ],
    previewType: 'audit',
    previewData: {
      eyebrow: "INDEPENDENT AUDITOR'S REPORT",
      heading: 'Financial statements for the year ended 31 December 2026',
      status: 'Opinion: unmodified',
      signatory: 'CKBS Assurance Desk · Oct 2026',
      statementTitle: 'Statement of financial position',
      statementDate: 'As at 31 December 2026',
      figures: [
        { label: 'Total assets', value: '4,820,000' },
        { label: 'Total liabilities', value: '1,945,000' },
        { label: 'Total equity', value: '2,875,000' },
      ],
      sealText: 'AUDIT VERIFIED',
    },
  },
  {
    id: 'taxation',
    slug: 'statutory',
    stepNo: '03',
    title: 'Statutory',
    cadence: 'Every quarter',
    description:
      'VAT and corporate tax registered, filed and handled with the FTA by a registered tax agency, with the returns coming straight from your books.',
    ctaLabel: 'Open Statutory',
    ctaHref: '/services/statutory',
    subLinks: [
      { label: 'Corporate tax registration', href: '/services/corporate-tax-registration' },
      { label: 'Corporate tax filing', href: '/services/corporate-tax-filing' },
      { label: 'VAT consultancy', href: '/services/vat-consultancy' },
      { label: 'VAT & excise registration', href: '/services/vat-excise-registration' },
    ],
    previewType: 'tax',
    previewData: {
      title: 'Corporate tax computation',
      currency: 'AED',
      subtitle: 'Taxable income 1,000,000',
      zeroBandLabel: '0%',
      nineBandLabel: '9%',
      axis: ['0', '375,000', '1,000,000'],
      rows: [
        { label: 'First AED 375,000 at 0%', value: '0' },
        { label: 'Above threshold at 9%', value: '56,250' },
      ],
      totalLabel: 'Corporate tax payable',
      totalValue: '56,250',
      footerNote: 'Return due 9 months after year end',
    },
  },
  {
    id: 'e-invoicing',
    slug: 'e-invoicing',
    stepNo: '04',
    title: 'E-Invoicing',
    cadence: 'Every eligible invoice',
    description:
      "Prepare your business for the UAE's digital invoicing transformation. CKBS helps businesses transition to structured electronic invoicing through readiness assessments, ASP onboarding, accounting software integration and ongoing compliance support.",
    ctaLabel: 'Explore E-Invoicing',
    ctaHref: '/services/e-invoicing',
    subLinks: [
      { label: 'UAE E-Invoicing Explained', href: '/services/e-invoicing' },
      {
        label: 'E-Invoicing Readiness & Registration',
        href: '/services/e-invoicing-readiness',
      },
      {
        label: 'E-Invoicing Compliance & Support',
        href: '/services/e-invoicing-compliance',
      },
    ],
    previewType: 'einvoicing',
    previewData: {},
  },
];
