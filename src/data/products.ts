export type ProductStatus = 'Completed' | 'In Development' | 'Studio Concept';

export type MockupVariant = 'business' | 'invoice' | 'poultry' | 'ai' | 'lms';

export interface ProductMetric {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  tagline: string;
  image: string;
  useRealImage?: boolean;
  imageOrientation?: 'landscape' | 'portrait';
  technologies: string[];
  status: ProductStatus;
  demoUrl: string | null;
  websiteUrl: string | null;
  features: string[];
  highlights?: { label: string; detail: string }[];
  metrics: ProductMetric[];
  mockupVariant: MockupVariant;
  modelPlaceholder: string;
  videoPlaceholder: string;
  screenshots: {
    title: string;
    caption: string;
    src: string;
  }[];
  year: string;
}

export const products: Product[] = [
  {
    id: 'business-management-software',
    name: 'Business Management Software',
    category: 'Enterprise SaaS',
    tagline: 'Unified operations, inventory, payroll, and executive analytics in one calm workspace.',
    description:
      'A modular operating system designed for growing teams to manage workflows, inventory, client accounts, staff scheduling, and real-time financial insights without spreadsheet friction.',
    longDescription:
      'Engineered to replace fragmented legacy tools, our Business Management Software unifies core operational pillars into a fast, role-aware platform. Multi-branch teams gain live visibility across sales pipelines, inventory thresholds, supplier orders, and profit margins—backed by automated alerts and audit-ready reporting.',
    image: '/assets/products/business-management.webp',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Express.js'],
    status: 'In Development',
    demoUrl: null,
    websiteUrl: null,
    year: '2026',
    mockupVariant: 'business',
    modelPlaceholder: '/assets/3d/laptop-business.glb',
    videoPlaceholder: '/assets/videos/business-management.mp4',
    metrics: [
      { label: 'Core Modules', value: '08+' },
      { label: 'Access Control', value: 'RBAC' },
      { label: 'Architecture', value: 'Multi-tenant' },
    ],
    features: [
      'Real-time executive dashboard with customizable KPI widgets',
      'Role-based permissions for owners, managers, and branch staff',
      'Inventory tracking with automated low-stock reorder triggers',
      'CRM, supplier management, and purchase order approvals',
      'Scheduled PDF and CSV financial reporting exports',
    ],
    screenshots: [
      {
        title: 'Executive Overview',
        caption: 'Revenue velocity, active branches, and cash flow projections.',
        src: '/assets/products/business-management-overview.webp',
      },
      {
        title: 'Operations & Inventory',
        caption: 'Stock levels, movement logs, and automated vendor alerts.',
        src: '/assets/products/business-management-ops.webp',
      },
    ],
  },
  {
    id: 'bizinvoice',
    name: 'BizInvoice — Simple Billing & Business Software',
    category: 'Billing & Business Management',
    tagline:
      'Create GST-ready invoices, track customers and stock, and view your daily profit—even without internet.',
    description:
      'Everything you need to bill customers and run your business from one desktop app. Make professional bills in seconds, keep track of who owes you money, manage your products, and download clear profit reports—all saved safely on your own computer.',
    longDescription:
      'BizInvoice is built for shop owners, wholesalers, agencies, and growing businesses who want simple, dependable billing without monthly headaches or slow websites. Install it once on Windows, Mac, or Linux and start creating invoices right away—even if your internet goes down. Add your customers and products once, print or send clean GST-ready PDF bills, record cash or bank payments, and check your sales and pending dues whenever you want. Your data is backed up automatically and stays completely under your control.',
    image: '/assets/products/bizinvoice-invoice-modal.jpg',
    useRealImage: true,
    technologies: [
      'Windows / Mac / Linux',
      'Works Offline',
      'GST Billing',
      'PDF Printing',
      'Auto Backup',
      'Analytics Reports',
    ],
    status: 'Completed',
    demoUrl: null,
    websiteUrl: null,
    year: '2026',
    mockupVariant: 'invoice',
    modelPlaceholder: '/assets/3d/device-bizinvoice.glb',
    videoPlaceholder: '/assets/videos/bizinvoice.mp4',
    metrics: [
      { label: 'Works On', value: 'Win / Mac / Linux' },
      { label: 'Internet Needed', value: 'No (Offline)' },
      { label: 'Backups', value: 'Automatic' },
    ],
    features: [
      'Create GST-ready invoices, quotations, proformas, credit notes & receipts in seconds',
      'Print or save clean, professional PDF bills with your own business details and layout',
      'Keep all customers, suppliers, phone numbers, GST numbers & pending balances in one list',
      'Track product stock levels, pricing, tax rates & get alerts before items run low',
      'See daily sales, payments received, unpaid dues, and profit with easy-to-read charts',
      'Import existing customer, product, or invoice sheets from Excel/CSV without retyping',
      'Works smoothly without internet—your billing counter never stops when Wi-Fi drops',
      'Automatic encrypted backups protect your records so you never lose business data',
    ],
    highlights: [
      {
        label: '1. Add Your Business & Products',
        detail:
          'Set up your shop details, GST number, customers, and products once—or import them straight from your existing Excel/CSV files.',
      },
      {
        label: '2. Create & Print Bills Fast',
        detail:
          'Pick a customer, add items, apply discounts if needed, and save or print a clean PDF invoice in just a few clicks.',
      },
      {
        label: '3. Track Payments & Pending Dues',
        detail:
          'Instantly see who has paid, who still owes money, and how much you earned today, this week, or this month.',
      },
      {
        label: '4. Stay Safe & Offline-Ready',
        detail:
          'Everything runs directly on your Windows, Mac, or Linux computer with automatic backups—no constant internet required.',
      },
    ],
    screenshots: [
      {
        title: 'Create Invoice',
        caption: 'Add customer details, items, discounts, and save or print a clean GST-ready bill in seconds.',
        src: '/assets/products/bizinvoice-invoice-modal.jpg',
      },
      {
        title: 'Sales & Bills List',
        caption: 'Search every invoice, quotation, proforma, credit note, and receipt and filter paid vs unpaid.',
        src: '/assets/products/bizinvoice-sales.png',
      },
      {
        title: 'Customers & Suppliers',
        caption: 'Store client and vendor contacts, GST numbers, total bills, and pending balances in one place.',
        src: '/assets/products/bizinvoice-customers.png',
      },
      {
        title: 'Products & Stock',
        caption: 'Manage your full item catalog, selling prices, stock value, and low-stock warnings effortlessly.',
        src: '/assets/products/bizinvoice-products.png',
      },
      {
        title: 'Import & Export Data',
        caption: 'Move your existing spreadsheets into BizInvoice or export clean backups anytime.',
        src: '/assets/products/bizinvoice-import-export.png',
      },
    ],
  },
  {
    id: 'poultrydesk',
    name: 'PoultryDesk — Simple Chicken Stall & Shop App',
    category: 'Mobile & Shop Counter App',
    tagline:
      'Record daily chicken sales, live stock, expenses, and Cash/UPI profit right from your phone—even offline.',
    description:
      'Made specifically for chicken stalls and meat shops. Log every sale by weight and bird count in seconds, track your morning rate, note daily shop expenses, and see your real net profit at the end of the day without pen and paper.',
    longDescription:
      'Running a busy chicken stall leaves no time for notebooks or confusing software. PoultryDesk works right on your phone or browser—even without internet. Every morning, set today’s selling rate and opening stock. During the rush, tap in the weight, bird count, and whether the customer paid by Cash or UPI. Record stall rent, feed, or ice expenses as they happen, and check your exact profit, remaining stock, and Cash vs UPI totals anytime. Your shop’s private sales records stay safely on your own device, with easy one-tap backups.',
    image: '/assets/products/poultrydesk-home.jpeg',
    useRealImage: true,
    imageOrientation: 'portrait',
    technologies: [
      'Android & Web',
      'Works Offline',
      'Cash & UPI Split',
      'Live Stock Track',
      'Daily Profit View',
      'Private Backups',
    ],
    status: 'Completed',
    demoUrl: null,
    websiteUrl: null,
    year: '2026',
    mockupVariant: 'poultry',
    modelPlaceholder: '/assets/3d/pos-stall.glb',
    videoPlaceholder: '/assets/videos/chicken-stall.mp4',
    metrics: [
      { label: 'Works On', value: 'Phone & Browser' },
      { label: 'Internet Needed', value: 'No (Offline)' },
      { label: 'Data Privacy', value: 'On Your Device' },
    ],
    features: [
      'Set today’s chicken rate once each morning—it fills in automatically on every new sale',
      'Log sales in seconds by weight (kg) and bird count with one-tap Cash or UPI selection',
      'Track opening stock, new stock received, kg sold, and remaining balance live all day',
      'Record daily expenses like stall rent, food, transport, or live bird purchases in one tap',
      'View clear profit reports for Today, Yesterday, 7 Days, and 30 Days with Cash vs UPI totals',
      'Customize your shop name, emblem, and choose Dark, Light, or System display mode',
      'Works fully offline at the counter—even in low-network or busy market areas',
      'Save one-tap backups or send scheduled email backups so your shop records are always safe',
    ],
    highlights: [
      {
        label: '1. Morning Rate & Stock Setup',
        detail:
          'Open the app in the morning, enter today’s selling price per kg and your opening chicken stock, and you are ready to sell.',
      },
      {
        label: '2. Quick Counter Billing',
        detail:
          'Enter weight and bird count, tap Cash or UPI, and save the sale—stock updates automatically right after every order.',
      },
      {
        label: '3. Log Daily Shop Expenses',
        detail:
          'Quickly note stall rent, refreshments, or fresh stock purchases so nothing is forgotten at closing time.',
      },
      {
        label: '4. Know Your Real Profit',
        detail:
          'Check total sales, expenses, Cash vs UPI split, and net profit anytime—while keeping all private data safely on your phone.',
      },
    ],
    screenshots: [
      {
        title: 'Home Dashboard',
        caption:
          'Daily net profit overview, total sales vs expenses, kg sold, quick actions, Cash/UPI split, and live available stock (e.g. ₹220/kg morning rate).',
        src: '/assets/products/poultrydesk-home.jpeg',
      },
      {
        title: 'Sales Counter',
        caption:
          'Fast offline-first sale entry with weight (kg), bird count (pcs), auto-filled selling rate (₹220/kg), and one-tap Cash / UPI payment toggle.',
        src: '/assets/products/poultrydesk-sales.jpeg',
      },
      {
        title: 'Chicken Stock',
        caption:
          'Live inventory balance tracking opening stock, new stock purchased, sold today (kg & pcs), and instant daily selling rate updates.',
        src: '/assets/products/poultrydesk-stock.jpeg',
      },
      {
        title: 'Daily Expenses',
        caption:
          'Quick operational cost logging with custom categories (Stall Rent, Food & Refreshments, live bird purchases) and today’s running total.',
        src: '/assets/products/poultrydesk-expenses.jpeg',
      },
      {
        title: 'Business Reports',
        caption:
          'Today, Yesterday, 7-Day & 30-Day summaries featuring net estimated profit, Cash vs UPI payment breakdown, and full sales history.',
        src: '/assets/products/poultrydesk-reports.jpeg',
      },
      {
        title: 'Settings & License',
        caption:
          'Subscription & offline license management, Dark/Light/System theme selector, and custom shop identity (stall name & emblem).',
        src: '/assets/products/poultrydesk-settings.jpeg',
      },
    ],
  },
  {
    id: 'ai-powered-applications',
    name: 'AI-Powered Applications',
    category: 'Applied AI & Automation',
    tagline: 'Domain-specific assistants, document intelligence, and workflow agents built for reliability.',
    description:
      'A suite of practical AI-integrated products combining large language models, structured retrieval, and human-in-the-loop controls to automate support, document parsing, and operational decisions.',
    longDescription:
      'Rather than wrapping generic chat boxes, Zizlen Lab engineers grounded AI applications connected cleanly to real business data. From invoice extraction and knowledge search to automated triage and reporting copilots, every pipeline prioritizes traceability, latency, and predictable outputs.',
    image: '/assets/products/ai-applications.webp',
    technologies: ['TypeScript', 'React', 'Node.js', 'AI / LLM', 'PostgreSQL'],
    status: 'In Development',
    demoUrl: null,
    websiteUrl: null,
    year: '2026',
    mockupVariant: 'ai',
    modelPlaceholder: '/assets/3d/core-ai.glb',
    videoPlaceholder: '/assets/videos/ai-applications.mp4',
    metrics: [
      { label: 'Pipelines', value: 'RAG + Tools' },
      { label: 'Responses', value: 'Streaming' },
      { label: 'Guardrails', value: 'Typed JSON' },
    ],
    features: [
      'Structured document extraction for receipts, PDFs, and contracts',
      'Semantic knowledge retrieval grounded in private company docs',
      'Streaming conversational interfaces with inline citations',
      'Human-in-the-loop approval flows for critical business actions',
      'Provider-agnostic LLM routing and token cost observability',
    ],
    screenshots: [
      {
        title: 'Prompt & Agent Studio',
        caption: 'Live structured outputs, tool traces, and latency metrics.',
        src: '/assets/products/ai-studio.webp',
      },
      {
        title: 'Knowledge Pipeline',
        caption: 'Vector indexing status and citation verification viewer.',
        src: '/assets/products/ai-knowledge.webp',
      },
    ],
  },
  {
    id: 'learning-management-platform',
    name: 'Learning Management Platform',
    category: 'EdTech SaaS',
    tagline: 'Modern cohort learning, interactive assessments, and distraction-free course delivery.',
    description:
      'A sleek learning management platform built for educators, training academies, and internal teams—combining structured modules, progress analytics, interactive quizzes, and automated certificates.',
    longDescription:
      'Designed to make online learning feel deliberate and focused, our Learning Management Platform gives instructors intuitive curriculum authoring while giving learners a responsive, calm classroom experience across desktop and mobile devices.',
    image: '/assets/products/learning-management.webp',
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Three.js'],
    status: 'Studio Concept',
    demoUrl: null,
    websiteUrl: null,
    year: '2026',
    mockupVariant: 'lms',
    modelPlaceholder: '/assets/3d/tablet-lms.glb',
    videoPlaceholder: '/assets/videos/lms-platform.mp4',
    metrics: [
      { label: 'Delivery', value: 'Cohort + Self' },
      { label: 'Progress', value: 'Real-Time' },
      { label: 'Experience', value: 'Mobile Ready' },
    ],
    features: [
      'Structured curriculum builder with video, text, and resource blocks',
      'Interactive assessments, grading queues, and instant feedback',
      'Cohort progress heatmaps and completion velocity analytics',
      'Automated verifiable completion certificates',
      'Responsive distraction-free student reader mode',
    ],
    screenshots: [
      {
        title: 'Course Workspace',
        caption: 'Clean lesson navigation, progress ring, and resource drawer.',
        src: '/assets/products/lms-workspace.webp',
      },
      {
        title: 'Instructor Analytics',
        caption: 'Completion rates, quiz scores, and active learner trends.',
        src: '/assets/products/lms-analytics.webp',
      },
    ],
  },
];

