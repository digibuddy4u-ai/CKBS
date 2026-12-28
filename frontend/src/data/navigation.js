/**
 * Primary navigation configured exclusively for the 6 requested CKBS pages:
 * Home, Our Services, Packages, Business Setup in Dubai, About Us, and Contact Us.
 */
export const primaryNavigation = [
  {
    id: 'home',
    label: 'Home',
    href: '#top',
    columns: null,
  },
  {
    id: 'our-services',
    label: 'Our Services',
    href: '#services',
    columns: [
      {
        heading: 'Our Services',
        links: [
          {
            label: 'Bookkeeping',
            href: '#services',
            description: 'Monthly ledgers, reconciliations & IFRS close',
          },
          {
            label: 'Business Setup in UAE',
            href: '/business-setup-in-uae',
            description: 'Mainland, free zone & corporate licensing',
          },
          {
            label: 'UAE Tax Management',
            href: '/uae-tax-management',
            description: 'Corporate tax, VAT returns & FTA compliance',
          },
          {
            label: 'Zoho Integration',
            href: '/zoho-integration',
            description: 'Cloud accounting setup, migration & automation',
          },
          {
            label: 'Customized Back Office Solutions',
            href: '/customized-back-office-solutions',
            description: 'Dedicated AP/AR, payroll & finance operations',
          },
          {
            label: 'E-Invoicing',
            href: '/services/e-invoicing',
            description: 'UAE 2027 readiness, ASP onboarding & software integration',
          },
        ],
      },
    ],
    preview: {
      badge: 'Core Practice Areas',
      title: 'Our Services',
      summary:
        'Integrated accounting, taxation, cloud automation, and advisory tailored for businesses in Dubai and across the UAE.',
      ctaLabel: 'Explore Our Services',
      href: '#services',
      icon: 'BookOpen',
    },
  },
  {
    id: 'packages',
    label: 'Packages',
    href: '#packages',
    columns: [
      {
        heading: 'Packages',
        links: [
          {
            label: 'UAE Packages',
            href: '/uae-packages',
            description: 'Tailored monthly & annual retainers for UAE entities',
          },
          {
            label: 'Global Packages',
            href: '/global-packages',
            description: 'Cross-border accounting & multi-entity support',
          },
        ],
      },
    ],
    preview: {
      badge: 'Structured Retainers',
      title: 'CKBS Packages',
      summary:
        'Transparent monthly and annual service packages scaled to your transaction volume and compliance needs.',
      ctaLabel: 'View Packages',
      href: '#packages',
      icon: 'Cpu',
    },
  },
  {
    id: 'business-setup-dubai',
    label: 'Business Setup in Dubai',
    href: '/business-setup-in-uae',
    columns: null,
  },
  {
    id: 'insights',
    label: 'Insights',
    href: '/dubai-tax-insights',
    columns: null,
  },
  {
    id: 'faq',
    label: 'FAQ',
    href: '/faq',
    columns: null,
  },
  {
    id: 'about-us',
    label: 'About Us',
    href: '/about-us',
    columns: null,
  },
];

export const megaMenuQuickLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Our Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Business Setup in Dubai', href: '/business-setup-in-uae' },
  { label: 'Insights', href: '/dubai-tax-insights' },
  { label: 'FAQ', href: '#faq' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Contact Us', href: '#contact' },
];
