// Clean domain-specific SVG thumbnail generator encoded as data URIs for crisp portfolio cards
const makeCover = ({ title, badge, bgStart, bgEnd, accent, motif }) => {
  const esc = (s) =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="640" y2="380" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${bgStart}"/>
      <stop offset="100%" stop-color="${bgEnd}"/>
    </linearGradient>
  </defs>
  <rect width="640" height="380" fill="url(#bg)"/>
  <circle cx="560" cy="60" r="110" fill="${accent}" fill-opacity="0.14"/>
  <circle cx="90" cy="340" r="120" fill="${accent}" fill-opacity="0.10"/>
  <rect x="40" y="42" width="560" height="296" rx="18" fill="#FFFFFF" fill-opacity="0.08" stroke="#FFFFFF" stroke-opacity="0.16"/>
  <circle cx="68" cy="68" r="5" fill="#F87171"/>
  <circle cx="86" cy="68" r="5" fill="#FBBF24"/>
  <circle cx="104" cy="68" r="5" fill="#34D399"/>
  <rect x="440" y="56" width="136" height="24" rx="12" fill="${accent}" fill-opacity="0.22"/>
  <text x="508" y="72" text-anchor="middle" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="11" font-weight="700">${esc(badge)}</text>
  ${motif}
  <text x="68" y="255" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="28" font-weight="700">${esc(title)}</text>
  <rect x="68" y="274" width="110" height="4" rx="2" fill="${accent}"/>
  <rect x="68" y="294" width="210" height="10" rx="5" fill="#FFFFFF" fill-opacity="0.24"/>
  <rect x="292" y="294" width="130" height="10" rx="5" fill="#FFFFFF" fill-opacity="0.15"/>
</svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const motifs = {
  dashboard: `<rect x="68" y="102" width="160" height="92" rx="10" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="244" y="102" width="150" height="92" rx="10" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="410" y="102" width="162" height="92" rx="10" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="86" y="122" width="60" height="10" rx="5" fill="#FFFFFF" fill-opacity="0.45"/>
    <rect x="86" y="146" width="110" height="26" rx="6" fill="#38BDF8" fill-opacity="0.45"/>
    <rect x="262" y="122" width="74" height="10" rx="5" fill="#FFFFFF" fill-opacity="0.45"/>
    <rect x="262" y="146" width="108" height="26" rx="6" fill="#34D399" fill-opacity="0.45"/>
    <rect x="428" y="122" width="84" height="10" rx="5" fill="#FFFFFF" fill-opacity="0.45"/>
    <rect x="428" y="146" width="118" height="26" rx="6" fill="#A78BFA" fill-opacity="0.45"/>`,
  grid: `<rect x="68" y="102" width="240" height="96" rx="12" fill="#FFFFFF" fill-opacity="0.12"/>
    <rect x="326" y="102" width="246" height="42" rx="10" fill="#FFFFFF" fill-opacity="0.14"/>
    <rect x="326" y="156" width="246" height="42" rx="10" fill="#FFFFFF" fill-opacity="0.10"/>
    <circle cx="116" cy="150" r="24" fill="#38BDF8" fill-opacity="0.5"/>
    <rect x="156" y="134" width="126" height="12" rx="6" fill="#FFFFFF" fill-opacity="0.5"/>
    <rect x="156" y="156" width="90" height="10" rx="5" fill="#FFFFFF" fill-opacity="0.3"/>`,
  ai: `<circle cx="160" cy="148" r="36" fill="#38BDF8" fill-opacity="0.25" stroke="#38BDF8" stroke-width="2"/>
    <circle cx="320" cy="148" r="36" fill="#10B981" fill-opacity="0.25" stroke="#10B981" stroke-width="2"/>
    <circle cx="480" cy="148" r="36" fill="#A78BFA" fill-opacity="0.25" stroke="#A78BFA" stroke-width="2"/>
    <line x1="196" y1="148" x2="284" y2="148" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="6 4"/>
    <line x1="356" y1="148" x2="444" y2="148" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="6 4"/>`,
  commerce: `<rect x="68" y="102" width="150" height="96" rx="10" fill="#FFFFFF" fill-opacity="0.14"/>
    <rect x="238" y="102" width="150" height="96" rx="10" fill="#FFFFFF" fill-opacity="0.14"/>
    <rect x="408" y="102" width="164" height="96" rx="10" fill="#FFFFFF" fill-opacity="0.14"/>
    <circle cx="143" cy="136" r="18" fill="#34D399" fill-opacity="0.5"/>
    <circle cx="313" cy="136" r="18" fill="#38BDF8" fill-opacity="0.5"/>
    <circle cx="490" cy="136" r="18" fill="#FBBF24" fill-opacity="0.5"/>`,
};

export const portfolioCategories = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Web & Web Apps" },
  { id: "bms", label: "Business Management" },
  { id: "wordpress", label: "WordPress" },
  { id: "ecommerce", label: "Shopify & E-commerce" },
  { id: "ai-automation", label: "AI Automation" },
  { id: "ai-agents", label: "AI Agents" },
  { id: "ai-translation", label: "AI Translation Agents" },
  { id: "ui-prototype", label: "UI & Prototypes" },
];

export const details = [
  // === 1–4: Enterprise Platforms & Web Applications (Verified Production) ===
  {
    id: "daftari",
    title: "Daftari",
    url: "https://daftari.pk",
    categoryLabel: "EdTech / SaaS",
    filterCategories: ["web", "bms"],
    status: "Production",
    isVerifiedClientWork: true,
    description:
      "School administration platform digitizing fee management, receipts, student records, and financial workflows.",
    tags: ["School Administration", "Fee Management", "Student Records", "Financial Workflows"],
    img: makeCover({
      title: "Daftari",
      badge: "EdTech / SaaS",
      bgStart: "#0F172A",
      bgEnd: "#0369A1",
      accent: "#38BDF8",
      motif: motifs.dashboard,
    }),
  },
  {
    id: "ceerat",
    title: "CEERAT",
    url: "https://ceerat.com",
    categoryLabel: "Corporate / Sustainability",
    filterCategories: ["web"],
    status: "Production",
    isVerifiedClientWork: true,
    description:
      "Research centre and consultancy platform supporting pilot projects, environmental sustainability, and public sector governance.",
    tags: ["Research Centre", "Sustainability", "Public Sector Governance"],
    img: makeCover({
      title: "CEERAT",
      badge: "Sustainability",
      bgStart: "#064E3B",
      bgEnd: "#0F766E",
      accent: "#34D399",
      motif: motifs.grid,
    }),
  },
  {
    id: "eden-doge-chain",
    title: "Eden Doge Chain",
    url: "https://eden-dog.vercel.app",
    categoryLabel: "Web3 / Blockchain",
    filterCategories: ["web"],
    status: "Production",
    isVerifiedClientWork: true,
    description:
      "Interactive Web3 NFT platform featuring NFT creation tools, multi-wallet authentication (DogeGuard / MetaMask), and token minting.",
    tags: ["NFT Creation", "DogeGuard", "MetaMask", "Token Minting"],
    img: makeCover({
      title: "Eden Doge Chain",
      badge: "Web3 / Blockchain",
      bgStart: "#1E1B4B",
      bgEnd: "#4338CA",
      accent: "#A78BFA",
      motif: motifs.dashboard,
    }),
  },
  {
    id: "wservice",
    title: "WService",
    url: "https://wservice.vercel.app",
    categoryLabel: "Service Marketplace",
    filterCategories: ["web"],
    status: "Production",
    isVerifiedClientWork: true,
    description:
      "Handyman service directory connecting users with professionals in painting, carpentry, electrical work, and plumbing.",
    tags: ["Service Directory", "Trades & Home Services", "Marketplace"],
    img: makeCover({
      title: "WService",
      badge: "Marketplace",
      bgStart: "#0F172A",
      bgEnd: "#1D4ED8",
      accent: "#60A5FA",
      motif: motifs.grid,
    }),
  },

  // === 5–8: Engineering & Infrastructure Websites (Verified Production) ===
  {
    id: "najeeb-group",
    title: "Najeeb Group of Companies",
    url: "https://najeebgroupofcompanies.com",
    categoryLabel: "Corporate / Engineering",
    filterCategories: ["web"],
    status: "Production",
    isVerifiedClientWork: true,
    description:
      "Corporate website for a UAE engineering company specializing in civil infrastructure, electromechanical services, and solar installations.",
    tags: ["Civil Infrastructure", "Electromechanical", "Solar Installations"],
    img: makeCover({
      title: "Najeeb Group",
      badge: "UAE Engineering",
      bgStart: "#111827",
      bgEnd: "#0E7490",
      accent: "#22D3EE",
      motif: motifs.grid,
    }),
  },
  {
    id: "barq-khyber",
    title: "Barq Khyber",
    url: "https://barqkhyber.com",
    categoryLabel: "Corporate / Industrial",
    filterCategories: ["web"],
    status: "Production",
    isVerifiedClientWork: true,
    description:
      "Corporate website representing industrial construction, equipment distribution, and international trading operations.",
    tags: ["Industrial Construction", "Equipment Distribution", "Trading"],
    img: makeCover({
      title: "Barq Khyber",
      badge: "Industrial",
      bgStart: "#1E293B",
      bgEnd: "#0F4C81",
      accent: "#38BDF8",
      motif: motifs.dashboard,
    }),
  },
  {
    id: "the-box-construction",
    title: "The Box Construction",
    url: "https://thebox-frontend-mu.vercel.app",
    categoryLabel: "Construction",
    filterCategories: ["web"],
    status: "Production",
    isVerifiedClientWork: true,
    description:
      "Construction company portfolio highlighting 30+ years of experience, quality standards, and construction projects.",
    tags: ["Construction Portfolio", "Quality Standards", "Corporate Web"],
    img: makeCover({
      title: "The Box Construction",
      badge: "Construction",
      bgStart: "#1F2937",
      bgEnd: "#374151",
      accent: "#F59E0B",
      motif: motifs.grid,
    }),
  },
  {
    id: "kumrat-construction",
    title: "Kumrat Construction",
    url: "https://kumrat-construction.vercel.app",
    categoryLabel: "Construction / Engineering",
    filterCategories: ["web"],
    status: "Production",
    isVerifiedClientWork: true,
    description:
      "Contractor portfolio showcasing structural construction, safety standards, and regulatory compliance.",
    tags: ["Structural Construction", "Safety Standards", "Compliance"],
    img: makeCover({
      title: "Kumrat Construction",
      badge: "Engineering",
      bgStart: "#0F172A",
      bgEnd: "#334155",
      accent: "#38BDF8",
      motif: motifs.grid,
    }),
  },

  // === 9–10: UI & Prototype Projects (Verified) ===
  {
    id: "the-space-press",
    title: "The Space Press",
    url: "https://thespacepress-frontend.vercel.app",
    categoryLabel: "Media / Frontend Development",
    filterCategories: ["web", "ui-prototype"],
    status: "Prototype",
    isVerifiedClientWork: true,
    description:
      "Modern frontend implementation for a digital news magazine and media platform.",
    tags: ["Digital Media", "Editorial Layout", "Frontend UI"],
    img: makeCover({
      title: "The Space Press",
      badge: "UI / Frontend",
      bgStart: "#18181B",
      bgEnd: "#3F3F46",
      accent: "#38BDF8",
      motif: motifs.grid,
    }),
  },
  {
    id: "doctor-on-call",
    title: "Doctor On Call",
    url: "https://doctoroncall-bd.netlify.app",
    categoryLabel: "Healthcare UI / Prototype",
    filterCategories: ["ui-prototype"],
    status: "Prototype",
    isVerifiedClientWork: true,
    description:
      "Healthcare interface prototype for browsing medical specialists and scheduling virtual appointments.",
    tags: ["Healthcare UI", "Appointment Scheduling", "Interactive Prototype"],
    img: makeCover({
      title: "Doctor On Call",
      badge: "UI Prototype",
      bgStart: "#0C4A6E",
      bgEnd: "#0284C7",
      accent: "#6EE7B7",
      motif: motifs.dashboard,
    }),
  },

  // === Capability / Reference Architectures (Clearly Labeled — Non-Client Blueprints) ===
  {
    id: "cap-wordpress-cms",
    title: "WordPress Corporate & CMS Architecture",
    url: null,
    categoryLabel: "WordPress Websites",
    filterCategories: ["wordpress"],
    status: "Capability Reference",
    isVerifiedClientWork: false,
    description:
      "Reference capability for SEO-ready WordPress business websites, custom themes, plugin customization, and content management workflows.",
    tags: ["WordPress", "Custom Themes", "Plugin Integration", "SEO Structure"],
    img: makeCover({
      title: "WordPress CMS",
      badge: "Capability Blueprint",
      bgStart: "#1E293B",
      bgEnd: "#0369A1",
      accent: "#38BDF8",
      motif: motifs.grid,
    }),
  },
  {
    id: "cap-shopify-ecommerce",
    title: "Shopify & Multi-Channel E-commerce Suite",
    url: null,
    categoryLabel: "Shopify & E-commerce",
    filterCategories: ["ecommerce"],
    status: "Capability Reference",
    isVerifiedClientWork: false,
    description:
      "Reference capability for conversion-focused Shopify storefronts, catalog merchandising, and marketplace operations (Amazon, eBay, TikTok Shop).",
    tags: ["Shopify", "Amazon", "eBay", "TikTok Shop"],
    img: makeCover({
      title: "Shopify & Commerce",
      badge: "Capability Blueprint",
      bgStart: "#064E3B",
      bgEnd: "#047857",
      accent: "#34D399",
      motif: motifs.commerce,
    }),
  },
  {
    id: "cap-ai-automation",
    title: "AI Workflow & CRM Automation Pipeline",
    url: null,
    categoryLabel: "AI Automation Systems",
    filterCategories: ["ai-automation"],
    status: "Capability Reference",
    isVerifiedClientWork: false,
    description:
      "Reference architecture connecting web forms, CRMs, email triggers, and LLM processing to automate lead routing and internal operations.",
    tags: ["Workflow Automation", "API Webhooks", "CRM Sync"],
    img: makeCover({
      title: "AI Automation",
      badge: "Capability Blueprint",
      bgStart: "#0F172A",
      bgEnd: "#312E81",
      accent: "#38BDF8",
      motif: motifs.ai,
    }),
  },
  {
    id: "cap-ai-agents",
    title: "AI Support, Sales & HR Agent Systems",
    url: null,
    categoryLabel: "AI Agents",
    filterCategories: ["ai-agents"],
    status: "Capability Reference",
    isVerifiedClientWork: false,
    description:
      "Reference capability for task-oriented AI agents handling customer support triage, lead qualification, sales follow-ups, and HR candidate screening.",
    tags: ["Customer Support", "Sales & Lead Gen", "HR Screening"],
    img: makeCover({
      title: "Custom AI Agents",
      badge: "Capability Blueprint",
      bgStart: "#1E1B4B",
      bgEnd: "#0F172A",
      accent: "#A78BFA",
      motif: motifs.ai,
    }),
  },
  {
    id: "cap-ai-translation",
    title: "AI Translation & Multilingual Localization Agent",
    url: null,
    categoryLabel: "AI Translation Agents",
    filterCategories: ["ai-translation"],
    status: "Capability Reference",
    isVerifiedClientWork: false,
    description:
      "Reference capability for context-aware multilingual translation and localization agents across customer support chats, documents, and storefronts.",
    tags: ["Multilingual AI", "Localization", "Cross-Border Support"],
    img: makeCover({
      title: "AI Translation Agent",
      badge: "Capability Blueprint",
      bgStart: "#0F172A",
      bgEnd: "#0E7490",
      accent: "#22D3EE",
      motif: motifs.ai,
    }),
  },
];
