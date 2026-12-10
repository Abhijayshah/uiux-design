import { lazy } from 'react';

/**
 * Canonical metadata for all 10 UI Gallery entries.
 * Only 'hospital', 'restaurant-pos', and 'billing' are implemented in Phase 1;
 * remaining 7 entries are marked status: 'planned'.
 */
export const GALLERY_ITEMS = [
  {
    id: 'hospital',
    name: 'Hospital Website',
    category: 'Websites',
    status: 'implemented',
    tagline: 'Trust-first patient portal & appointment booking experience',
    description:
      'Public-facing multi-specialty healthcare portal with specialist discovery, qualification cards, and validated appointment scheduling.',
    primaryColor: '#0F6E8C',
    accentColor: '#C2410C',
    lightBackground: '#F5FAFB',
    darkBackground: '#101D25',
    fonts: 'Plus Jakarta Sans, Outfit, system-ui, sans-serif',
    typographyNotes:
      'Generous line-height (1.6) for medical readability, crisp numeric fee badges, and high-contrast headings for anxious patients.',
    layoutNotes:
      'Spacious multi-section marketing & utility flow: sticky top nav, prominent trust hero, specialty grid, filterable doctor directory, and 2-column booking form.',
    useWhen:
      'Designing public healthcare portals, clinic booking sites, or patient-facing medical directories where trust and clarity come first.',
    avoid:
      'High-density clinical EHR charting or ICU telemetry dashboards that require compact tabular density over narrative whitespace.',
    previewVariant: 'hospital',
    screens: [
      { id: 'home', label: 'Home', summary: 'Hospital hero, specialties, featured doctors & testimonials' },
      { id: 'find-doctor', label: 'Find a Doctor', summary: 'Searchable doctor directory with specialty filters & fees' },
      { id: 'book-appointment', label: 'Book Appointment', summary: 'Validated patient booking form with slot selection' }
    ],
    component: lazy(() => import('../gallery/hospital/Hospital.jsx')),
    rawComponentLoader: () => import('../gallery/hospital/Hospital.jsx?raw'),
    rawCssLoader: () => import('../gallery/hospital/hospital.css?raw')
  },
  {
    id: 'restaurant-pos',
    name: 'Restaurant POS',
    category: 'Software',
    status: 'implemented',
    tagline: 'High-speed floor tables, kitchen ordering & split checkout',
    description:
      'Operational point-of-sale workstation featuring live table occupancy, menu ordering cart, discounts, GST calculation, and payment settlement.',
    primaryColor: '#9A3412',
    accentColor: '#166534',
    lightBackground: '#F5F5F4',
    darkBackground: '#141210',
    fonts: 'Inter, Outfit, system-ui, sans-serif',
    typographyNotes:
      'Tabular numerals (`font-variant-numeric: tabular-nums`) on all prices, quantities, and totals for rapid visual scanning during rush hours.',
    layoutNotes:
      'Operational split-pane workbench: compact table status grid, category-filtered menu tiles with large touch targets, and a persistent sticky order cart.',
    useWhen:
      'Building touch-friendly hospitality POS terminals, QSR order kiosks, or cafe counter software requiring rapid tap workflows.',
    avoid:
      'Editorial storytelling sites or low-frequency consumer landing pages where decorative whitespace slows down staff throughput.',
    previewVariant: 'pos',
    screens: [
      { id: 'tables', label: 'Tables', summary: 'Floor status grid with available, occupied & reserved tables' },
      { id: 'order', label: 'Order', summary: 'Category menu, cart controls, discount, GST & kitchen dispatch' },
      { id: 'payment', label: 'Payment', summary: 'Cash, UPI & Card settlement with tax breakdown & receipt' }
    ],
    component: lazy(() => import('../gallery/restaurant-pos/RestaurantPOS.jsx')),
    rawComponentLoader: () => import('../gallery/restaurant-pos/RestaurantPOS.jsx?raw'),
    rawCssLoader: () => import('../gallery/restaurant-pos/restaurant-pos.css?raw')
  },
  {
    id: 'billing',
    name: 'Billing Software',
    category: 'Software',
    status: 'implemented',
    tagline: 'GST-ready invoicing ledger, line-item builder & tax summary',
    description:
      'Financial SaaS workspace with revenue KPI cards, invoice status filters, intra-state CGST/SGST vs. inter-state IGST calculation, and GST summary reports.',
    primaryColor: '#134E4A',
    accentColor: '#1D4ED8',
    lightBackground: '#FFFFFF',
    darkBackground: '#0B1215',
    fonts: 'Outfit, Inter, ui-monospace, sans-serif',
    typographyNotes:
      'Strict tabular alignment for currency amounts, monospace GSTIN/invoice numbers, and clear status pill hierarchy.',
    layoutNotes:
      'Financial SaaS shell with left workspace sidebar, 4-card KPI strip, filterable ledger table, and structured multi-row GST invoice builder.',
    useWhen:
      'Creating Indian SMB accounting suites, B2B invoicing tools, or financial back-office dashboards with structured tax rules.',
    avoid:
      'Consumer impulse-checkout flows or playful consumer apps where dense ledger tables and compliance fields feel intimidating.',
    previewVariant: 'billing',
    screens: [
      { id: 'invoice-list', label: 'Invoice List', summary: 'Revenue KPIs, search, status filters & invoice ledger' },
      { id: 'create-invoice', label: 'Create Invoice', summary: 'Line-item editor with CGST/SGST or IGST tax rules' },
      { id: 'gst-summary', label: 'GST Summary', summary: 'Taxable sales breakdown, tax totals & date filtering' }
    ],
    component: lazy(() => import('../gallery/billing/Billing.jsx')),
    rawComponentLoader: () => import('../gallery/billing/Billing.jsx?raw'),
    rawCssLoader: () => import('../gallery/billing/billing.css?raw')
  },
  {
    id: 'health-insurance',
    name: 'Health Insurance',
    category: 'Websites',
    status: 'planned',
    tagline: 'Policy comparison, family floater estimator & cashless hospital lookup',
    description:
      'Interactive insurance comparison website with premium calculator, rider toggles, claim settlement stats, and hospital network search.',
    primaryColor: '#1E40AF',
    accentColor: '#059669',
    lightBackground: '#F8FAFC',
    darkBackground: '#0F172A',
    fonts: 'Outfit, system-ui, sans-serif',
    typographyNotes: 'Clear benefit comparisons, scannable ₹ premium figures, and reassuring policy disclaimers.',
    layoutNotes: 'Comparison hero with age/member estimator followed by side-by-side plan matrix cards.',
    useWhen: 'Building financial protection marketplaces or policy onboarding funnels.',
    avoid: 'Dense claims-adjuster internal CRM tools.',
    previewVariant: 'insurance',
    screens: [
      { id: 'plans', label: 'Plan Finder', summary: 'Planned screen' },
      { id: 'compare', label: 'Compare Cover', summary: 'Planned screen' },
      { id: 'quote', label: 'Instant Quote', summary: 'Planned screen' }
    ]
  },
  {
    id: 'hotel',
    name: 'Hotel Website',
    category: 'Websites',
    status: 'planned',
    tagline: 'Boutique hospitality showcase with room availability & stay booking',
    description:
      'Warm luxury resort & hotel booking experience featuring suite tiers, dining highlights, guest reviews, and check-in date selection.',
    primaryColor: '#7C2D12',
    accentColor: '#B45309',
    lightBackground: '#FAF7F2',
    darkBackground: '#181310',
    fonts: 'Georgia, Outfit, serif',
    typographyNotes: 'Editorial display headings paired with clean booking bar metadata.',
    layoutNotes: 'Full-bleed visual hero with docked date/guest bar and suite showcase cards.',
    useWhen: 'Designing boutique resorts, heritage stays, or hospitality landing experiences.',
    avoid: 'Back-office housekeeping or front-desk PMS check-in consoles.',
    previewVariant: 'hotel',
    screens: [
      { id: 'overview', label: 'Overview', summary: 'Planned screen' },
      { id: 'rooms', label: 'Suites & Rooms', summary: 'Planned screen' },
      { id: 'reserve', label: 'Reserve Stay', summary: 'Planned screen' }
    ]
  },
  {
    id: 'online-store',
    name: 'Online Store',
    category: 'Websites',
    status: 'planned',
    tagline: 'Modern D2C storefront with facet filters, quick-add & ₹ cart drawer',
    description:
      'Direct-to-consumer e-commerce storefront with category merchandising, product variant selectors, ratings, and slide-over bag summary.',
    primaryColor: '#18181B',
    accentColor: '#D97706',
    lightBackground: '#FAFAFA',
    darkBackground: '#111113',
    fonts: 'Outfit, system-ui, sans-serif',
    typographyNotes: 'Bold product titles, crisp ₹ pricing, and clear stock/discount badges.',
    layoutNotes: 'Merchandising banner, left facet filter rail, 3-column catalog grid, and sticky bag drawer.',
    useWhen: 'Building retail D2C storefronts, catalog marketplaces, or checkout flows.',
    avoid: 'B2B ERP procurement or wholesale warehouse inventory screens.',
    previewVariant: 'store',
    screens: [
      { id: 'catalog', label: 'Storefront', summary: 'Planned screen' },
      { id: 'product', label: 'Product Detail', summary: 'Planned screen' },
      { id: 'checkout', label: 'Cart & Checkout', summary: 'Planned screen' }
    ]
  },
  {
    id: 'online-learning',
    name: 'Online Learning',
    category: 'Websites',
    status: 'planned',
    tagline: 'Cohort course catalog, lesson syllabus & progress tracker',
    description:
      'EdTech learning platform combining course discovery cards, curriculum modules, mentor profiles, and student completion progress.',
    primaryColor: '#4338CA',
    accentColor: '#0D9488',
    lightBackground: '#F8FAFC',
    darkBackground: '#0F1322',
    fonts: 'Outfit, system-ui, sans-serif',
    typographyNotes: 'Readable curriculum outlines, time-to-complete pills, and distraction-free lesson headers.',
    layoutNotes: 'Course catalog grid transitioning into a split syllabus + lesson workspace.',
    useWhen: 'Designing LMS portals, cohort bootcamps, or interactive developer tutorials.',
    avoid: 'Transactional POS or single-page promotional flyers.',
    previewVariant: 'learning',
    screens: [
      { id: 'courses', label: 'Courses', summary: 'Planned screen' },
      { id: 'player', label: 'Lesson View', summary: 'Planned screen' },
      { id: 'progress', label: 'Certificates', summary: 'Planned screen' }
    ]
  },
  {
    id: 'gym-pos',
    name: 'Gym POS',
    category: 'Software',
    status: 'planned',
    tagline: 'Member check-in terminal, membership renewals & PT pass billing',
    description:
      'Fitness club front-desk software tracking active memberships, expiry alerts, day-pass check-ins, and personal training package sales.',
    primaryColor: '#B91C1C',
    accentColor: '#0F766E',
    lightBackground: '#F4F4F5',
    darkBackground: '#141416',
    fonts: 'Outfit, ui-monospace, sans-serif',
    typographyNotes: 'High-contrast status badges for Active / Expiring / Frozen memberships.',
    layoutNotes: 'Fast lookup bar, member check-in roster, and quick-renewal checkout panel.',
    useWhen: 'Building fitness club reception desks, studio pass kiosks, or sports complex terminals.',
    avoid: 'Consumer workout tracking mobile apps.',
    previewVariant: 'gym',
    screens: [
      { id: 'checkin', label: 'Check-In Desk', summary: 'Planned screen' },
      { id: 'plans', label: 'Memberships', summary: 'Planned screen' },
      { id: 'renewals', label: 'Renewals', summary: 'Planned screen' }
    ]
  },
  {
    id: 'hotel-management',
    name: 'Hotel Management',
    category: 'Software',
    status: 'planned',
    tagline: 'Front-desk room rack, housekeeping status & guest folio ledger',
    description:
      'Property management system (PMS) for managing check-ins, room readiness, housekeeping assignments, and guest folio charges.',
    primaryColor: '#3730A3',
    accentColor: '#B45309',
    lightBackground: '#F8FAFC',
    darkBackground: '#11131F',
    fonts: 'Outfit, ui-monospace, sans-serif',
    typographyNotes: 'Compact timeline labels, room number badges, and folio balance alignment.',
    layoutNotes: 'Room status matrix + right-hand reservation & folio drawer.',
    useWhen: 'Designing internal hotel reception consoles and hospitality operations tools.',
    avoid: 'Guest-facing vacation inspiration websites.',
    previewVariant: 'pms',
    screens: [
      { id: 'rack', label: 'Room Rack', summary: 'Planned screen' },
      { id: 'housekeeping', label: 'Housekeeping', summary: 'Planned screen' },
      { id: 'folios', label: 'Guest Folios', summary: 'Planned screen' }
    ]
  },
  {
    id: 'pharmacy-inventory',
    name: 'Pharmacy Inventory',
    category: 'Software',
    status: 'planned',
    tagline: 'Batch expiry alerts, schedule drug stock & dispensary counter',
    description:
      'Medical retail stock and dispensary tool tracking batch numbers, expiry dates, reorder thresholds, and prescription counter billing.',
    primaryColor: '#047857',
    accentColor: '#B45309',
    lightBackground: '#F3FAF7',
    darkBackground: '#0D1915',
    fonts: 'Outfit, ui-monospace, sans-serif',
    typographyNotes: 'Strict monospace batch codes, expiry warning chips, and tabular MRP/stock columns.',
    layoutNotes: 'Alert KPI banner, searchable medicine ledger, and quick-dispense cart.',
    useWhen: 'Building clinical dispensaries, pharmacy inventory trackers, or warehouse batch tools.',
    avoid: 'Consumer wellness blogs or teleconsultation marketing pages.',
    previewVariant: 'pharmacy',
    screens: [
      { id: 'stock', label: 'Batch Stock', summary: 'Planned screen' },
      { id: 'expiry', label: 'Expiry Alerts', summary: 'Planned screen' },
      { id: 'dispense', label: 'Counter Sale', summary: 'Planned screen' }
    ]
  }
];

export function getGalleryItemById(id) {
  return GALLERY_ITEMS.find((item) => item.id === id) || null;
}
