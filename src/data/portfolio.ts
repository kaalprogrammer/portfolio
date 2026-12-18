// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Kamal Parekh",
  shortName: "Kamal",
  titles: ["Full-Stack Developer", "Python Odoo Developer"],
  location: "Gujarat, India", // TODO: confirm or change
  tagline:
    "I build ERP solutions with Odoo and fast, reliable web apps with Python, Django and React.",
  about: [
    "I'm a full-stack developer with 4+ years of professional experience building business software. Most of that time I worked as a Python Odoo developer at Xamta Infotech, designing custom modules, running version migrations and integrating Odoo with third-party systems.",
    "Today I work as a freelancer, helping businesses ship ERP customisations, Django back-ends and modern React / Next.js front-ends. I care about clean data models, fast queries and interfaces that people actually enjoy using.",
  ],
  email: "kaal.parekh@gmail.com",
  resumeUrl: "", // e.g. "/resume.pdf" (put the file in /public). Empty = button hidden.
  photo: "", // e.g. "/kamal.jpg" (put the file in /public). Empty = initials avatar.
  availableForWork: true,
  socials: {
    github: "https://github.com/kaalprogrammer",
    linkedin: "https://www.linkedin.com/in/kamal-parekh-08344516a",
  },
};

export const stats = [
  { value: "4+", label: "Years experience" },
  { value: "Odoo", label: "ERP specialist" },
  { value: "Full", label: "Stack, end to end" },
];

export type SkillGroup = { title: string; icon: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Core Stack",
    icon: "boxes",
    items: ["Odoo Framework", "Python", "Django", "Django REST Framework", "Flask", "PostgreSQL"],
  },
  {
    title: "Frontend",
    icon: "layout",
    items: ["React", "Next.js", "Tailwind CSS", "Odoo OWL", "XML / QWeb", "Electron.js"],
  },
  {
    title: "Backend & APIs",
    icon: "server",
    items: ["Python", "JavaScript", "Java", "REST APIs", "Odoo RPC", "C / C++"],
  },
  {
    title: "Data, Cloud & DevOps",
    icon: "database",
    items: ["PostgreSQL", "MongoDB", "Supabase", "Oracle", "AWS", "Azure", "Docker", "Jenkins", "CI/CD", "Git", "Linux Admin"],
  },
];

export const odooExpertise = [
  { title: "Custom module development", text: "Purpose-built Odoo modules that fit the business, not the other way round." },
  { title: "Migrations & upgrades", text: "Moving custom code and data safely between Odoo versions." },
  { title: "Performance optimisation", text: "Profiling slow views, ORM queries and PostgreSQL to keep Odoo fast." },
  { title: "Third-party integrations", text: "Connecting Odoo to payment, shipping, e-commerce and external APIs." },
  { title: "UI/UX with OWL", text: "Custom widgets, views and dashboards with the Odoo Web Library." },
];

export type Shot = { src: string; alt: string; width: number; height: number; device: "desktop" | "mobile" };

export type Project = {
  title: string;
  description: string;
  tech: string[];
  category: "Web App" | "Desktop & Mobile" | "Django";
  liveUrl?: string;
  githubUrl?: string;
  image?: string; // card cover, put screenshots in /public/projects/
  featured?: boolean;
  /** Projects with a slug get their own case-study page at /projects/<slug> */
  slug?: string;
  tagline?: string;
  role?: string;
  overview?: string[];
  highlights?: { title: string; text: string }[];
  stats?: { value: string; label: string }[];
  gallery?: Shot[];
};

const inv = "/projects/invoice-system";
const cat = "/projects/online-catalogue";

export const projects: Project[] = [
  {
    slug: "invoice-system",
    featured: true,
    title: "Invoice System",
    tagline: "Offline GST invoicing that works the same on a shop computer and the owner's phone.",
    description:
      "Offline-first GST billing app for Indian retail. Tax-compliant invoices, dues tracking and A4 / thermal PDFs, shipped as a desktop app and a native Android app from one codebase.",
    tech: ["Electron", "Capacitor", "JavaScript", "SQLite", "Node.js", "Android"],
    category: "Desktop & Mobile",
    image: `${inv}/desktop-1-home.webp`,
    role: "Solo developer: product, architecture, UI/UX, desktop + Android implementation, build & release pipeline.",
    overview: [
      "Small retailers in India need GST-compliant bills but rarely have reliable internet or budget for subscription SaaS. Invoice System is a self-contained billing app that stores everything locally in SQLite and works fully offline.",
      "The interesting engineering challenge was shipping the same product on desktop and mobile from one codebase. The data layer is driver-agnostic: it talks to a tiny run / get / all interface backed by sqlite3 on desktop and @capacitor-community/sqlite on Android. The UI, invoice renderer, GST maths, PIN-lock logic and backup format are all shared; a small platform shim swaps only the database driver, the PDF/print pipeline and the crypto implementation.",
      "Invoices render from one shared template into A4 or 80mm-thermal layouts, with live preview, amount-in-words, rate-wise GST summaries and an optional UPI scan-and-pay QR code. Backups are a single JSON file that restores across platforms, phone to desktop and back.",
    ],
    highlights: [
      { title: "One codebase, two apps", text: "Electron desktop + Capacitor Android share the data core, UI, tax engine and backup format." },
      { title: "Fully offline", text: "Local SQLite database: no server, no account, no subscription." },
      { title: "GST-compliant invoices", text: "CGST / SGST / IGST, intra/inter-state, per-line or whole-invoice tax, HSN-ready." },
      { title: "A4 + 80mm thermal printing", text: "Shareable PDFs via native print service and share sheet on Android." },
      { title: "Payments & dues ledger", text: "Partial payments, balances, and multi-invoice customer statements with a pay-the-total UPI QR." },
      { title: "Secure & portable", text: "PIN app-lock (scrypt / PBKDF2) with owner recovery PIN, and cross-platform JSON backup & restore." },
    ],
    stats: [
      { value: "10k", label: "invoices tested on a phone" },
      { value: "~100ms", label: "product list with 5k products" },
      { value: "~1.4s", label: "full restore (8.5 MB backup)" },
      { value: "2", label: "platforms, 1 codebase" },
    ],
    gallery: [
      { src: `${inv}/desktop-1-home.webp`, alt: "Dashboard with today's sales, monthly totals, dues and recent invoices", width: 1600, height: 1000, device: "desktop" },
      { src: `${inv}/desktop-3-new-invoice.webp`, alt: "New invoice builder with product search, GST and payment", width: 1600, height: 1000, device: "desktop" },
      { src: `${inv}/desktop-2-invoices.webp`, alt: "Invoice list with status, dues and quick actions", width: 1600, height: 1000, device: "desktop" },
      { src: `${inv}/desktop-5-settings-preview.webp`, alt: "Company settings with a live invoice preview", width: 1600, height: 1000, device: "desktop" },
      { src: `${inv}/desktop-4-products.webp`, alt: "Product catalogue", width: 1600, height: 1000, device: "desktop" },
      { src: `${inv}/desktop-7-confirm-dialog.webp`, alt: "Payments and confirmation dialog", width: 1280, height: 791, device: "desktop" },
      { src: `${inv}/desktop-6-invoice-pdf.webp`, alt: "Final A4 GST tax invoice PDF", width: 720, height: 944, device: "mobile" },
      { src: `${inv}/mobile-1-home.webp`, alt: "Android dashboard with bottom tab navigation", width: 720, height: 1600, device: "mobile" },
      { src: `${inv}/mobile-2-invoices.webp`, alt: "Android invoice list as touch-friendly cards", width: 720, height: 1600, device: "mobile" },
      { src: `${inv}/mobile-3-new-invoice.webp`, alt: "Android invoice builder", width: 720, height: 1600, device: "mobile" },
      { src: `${inv}/mobile-4-invoice-pdf.webp`, alt: "Android invoice preview with Print and Share PDF", width: 720, height: 1600, device: "mobile" },
    ],
  },
  {
    slug: "online-catalogue",
    title: "Online Catalogue: TONIQ Lights",
    tagline: "A premium online catalogue and enquiry storefront for an LED lighting brand.",
    description:
      "Product catalogue for a premium LED lighting brand: 90+ products with search and filters, cart, live pricelist and one-tap WhatsApp enquiries for customers and dealers.",
    tech: ["React", "Vite", "Supabase", "Vercel"],
    category: "Web App",
    liveUrl: "https://kismat-portfolio.vercel.app",
    image: `${cat}/products.webp`,
    role: "Developer: design, front-end build, data model and deployment.",
    overview: [
      "TONIQ sells energy-efficient LED panels, COB, decorative and outdoor lights through a dealer network across India. They needed a polished place to show the full range and turn browsing into enquiries.",
      "The catalogue loads products, categories and the pricelist live from Supabase, so the range can be updated without redeploying. Customers search and filter the catalogue, add items to a cart, and send a product enquiry or dealer request straight to WhatsApp.",
    ],
    highlights: [
      { title: "Search & smart filters", text: "Filter 90+ products by category, brand, price range and in-stock only." },
      { title: "Grid & list views", text: "Switch layouts to browse visually or compare quickly." },
      { title: "Cart & WhatsApp enquiry", text: "Add to cart or tap Inquire to start a WhatsApp chat about a product." },
      { title: "Live pricelist", text: "Product specs and pricing served from Supabase, always up to date." },
      { title: "Dealer funnel", text: "Get-a-quote and become-a-dealer calls to action across the site." },
      { title: "Responsive premium design", text: "Warm, brand-matched UI that works beautifully on phones." },
    ],
    stats: [
      { value: "91+", label: "products" },
      { value: "12+", label: "categories" },
      { value: "Live", label: "data from Supabase" },
    ],
    gallery: [
      { src: `${cat}/home.webp`, alt: "TONIQ home page hero", width: 1600, height: 1000, device: "desktop" },
      { src: `${cat}/products.webp`, alt: "All products page with filters and product cards", width: 1600, height: 1000, device: "desktop" },
      { src: `${cat}/mobile-home.webp`, alt: "Mobile home page", width: 720, height: 1558, device: "mobile" },
      { src: `${cat}/mobile-products.webp`, alt: "Mobile product listing", width: 720, height: 1558, device: "mobile" },
    ],
  },
  {
    title: "E-commerce Platform",
    description:
      "Online store with product management, cart and checkout, order tracking and an admin dashboard.",
    tech: ["Django", "DRF", "PostgreSQL"],
    category: "Django",
  },
  {
    title: "CRM System",
    description:
      "Lead and customer pipeline with activity tracking, follow-up reminders and sales reporting.",
    tech: ["Django", "REST APIs", "PostgreSQL"],
    category: "Django",
  },
  {
    title: "Inventory Management",
    description:
      "Stock levels across warehouses, purchase and sales movements, and low-stock alerts.",
    tech: ["Django", "PostgreSQL", "Docker"],
    category: "Django",
  },
];

export type TimelineItem = {
  role: string;
  org: string;
  period: string;
  points: string[];
  current?: boolean;
};

export const experience: TimelineItem[] = [
  {
    role: "Freelance Full-Stack Developer",
    org: "Self-employed",
    period: "May 2026 – Present",
    current: true,
    points: [
      "Building Odoo customisations, Django back-ends and React / Next.js front-ends for clients.",
      "Owning projects end to end: requirements, data modelling, development and deployment.",
    ],
  },
  {
    role: "Python Odoo Developer",
    org: "Xamta Infotech",
    period: "May 2022 – May 2026",
    points: [
      "Developed custom Odoo modules and OWL-based UI customisations for client ERP systems.",
      "Carried out Odoo version migrations and upgrades, including custom code and data.",
      "Integrated Odoo with third-party systems via REST APIs and Odoo RPC, and tuned performance.",
    ],
  },
  {
    role: "Python Trainee",
    org: "Arth Infosoft Pvt. Ltd.",
    period: "Jan 2022 – Apr 2022",
    points: ["Trained in Python, Odoo fundamentals and PostgreSQL on real project work."],
  },
];

export const education: TimelineItem[] = [
  {
    role: "B.E. in Electronics & Communication Engineering",
    org: "Government Engineering College, Modasa",
    period: "2018 – 2022",
    points: [],
  },
];
