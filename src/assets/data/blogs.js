import img1 from "../../assets/Blogs-img/image1.png";
import img2 from "../../assets/Blogs-img/image2.png";
import img3 from "../../assets/Blogs-img/image3.png";
import img4 from "../../assets/Blogs-img/image4.png";
import img5 from "../../assets/Blogs-img/image5.png";
import img6 from "../../assets/Blogs-img/image6.png";
import svg1 from "../../assets/4star.svg";
import svg2 from "../../assets/star.svg";
import svg3 from "../../assets/andro.svg";

export const details = [
  {
    slug: "digitizing-school-and-business-management-workflows",
    img: img1,
    svg: svg2,
    category: "Web Applications",
    readTime: "4 min read",
    author: "FLEXER Engineering Team",
    title: "Digitizing School & Business Administration Without Operational Friction",
    content:
      "How structured data models for fees, student records, and receipts replace error-prone spreadsheets.",
    sections: [
      {
        heading: "Moving Beyond Paper Ledgers and Disconnected Sheets",
        body: "Administrative teams often spend hours reconciling fee receipts, attendance logs, and student records across manual registers. A centralized web platform unifies billing, record tracking, and role-based access in a single interface.",
      },
      {
        heading: "Key Principles From Production Platforms",
        body: "When building platforms like Daftari, keeping daily workflows fast—one-click receipt generation, clean student search, and clear financial summaries—matters far more than adding bloated, rarely used menus.",
      },
    ],
  },
  {
    slug: "ai-agents-for-customer-support-sales-and-hr",
    img: img2,
    svg: svg3,
    category: "AI Agents",
    readTime: "5 min read",
    author: "FLEXER AI & Automation",
    title: "Where AI Agents Deliver Real Value in Support, Sales & HR",
    content:
      "Practical patterns for deploying AI chatbots, lead qualification agents, and automated workflow routing.",
    sections: [
      {
        heading: "Focus on High-Volume, Repeatable Touchpoints",
        body: "AI agents perform best when grounded in structured business documentation—answering common customer questions 24/7, collecting qualified project details before a sales call, or organizing incoming applicant profiles for HR teams.",
      },
      {
        heading: "Human-in-the-Loop Escalation",
        body: "Reliable automation always preserves clean handoffs to human specialists whenever nuanced judgment, custom pricing, or sensitive account actions are required.",
      },
    ],
  },
  {
    slug: "multilingual-ai-translation-agents-for-global-teams",
    img: img3,
    svg: svg1,
    category: "AI Translation",
    readTime: "4 min read",
    author: "FLEXER AI & Automation",
    title: "Scaling Cross-Border Operations With AI Translation & Localization Agents",
    content:
      "Why context-aware translation agents outperform literal word-for-word translation in customer support.",
    sections: [
      {
        heading: "Context & Brand Terminology Consistency",
        body: "Global service companies and e-commerce brands serve customers across multiple languages daily. Domain-aware translation agents preserve product terminology, tone, and structured formatting across tickets and storefronts.",
      },
      {
        heading: "Integrating Translation Into Existing Channels",
        body: "Rather than forcing staff to copy-paste between tools, API-connected translation workflows operate directly inside helpdesks, web forms, and CMS pipelines.",
      },
    ],
  },
  {
    slug: "choosing-between-custom-fullstack-wordpress-and-shopify",
    img: img4,
    svg: svg2,
    category: "Architecture",
    readTime: "5 min read",
    author: "FLEXER Engineering Team",
    title: "Custom Full-Stack vs. WordPress vs. Shopify: Choosing the Right Stack",
    content:
      "A practical framework for matching your project budget, operational complexity, and growth plans to the right platform.",
    sections: [
      {
        heading: "When Custom Full-Stack Wins",
        body: "Choose React, Next.js, Node.js, or NestJS with PostgreSQL or MongoDB when you need custom user roles, SaaS workflows, real-time dashboards, or specialized API integrations.",
      },
      {
        heading: "When WordPress or Shopify Is Ideal",
        body: "WordPress excels for content-heavy corporate sites and fast editorial publishing, while Shopify streamlines storefront checkout, inventory management, and multi-channel retail.",
      },
    ],
  },
  {
    slug: "scaling-ecommerce-across-shopify-amazon-ebay-tiktok-shop",
    img: img5,
    svg: svg3,
    category: "E-commerce",
    readTime: "4 min read",
    author: "FLEXER E-commerce Team",
    title: "Aligning Brand Design & Product Operations Across Multi-Channel E-commerce",
    content:
      "Coordinating storefront UX, visual merchandising, and catalog consistency across Shopify, Amazon, eBay, and TikTok Shop.",
    sections: [
      {
        heading: "Consistent Visual Merchandising",
        body: "Shoppers evaluate product trust in seconds. Clear product imagery, structured feature callouts, and consistent brand design lift conversion across both D2C Shopify stores and third-party marketplaces.",
      },
      {
        heading: "Unified Catalog & Order Workflows",
        body: "Synchronizing inventory and SKU details prevents overselling and reduces manual catalog maintenance as sales channels expand.",
      },
    ],
  },
  {
    slug: "api-integrations-that-connect-legacy-and-modern-systems",
    img: img6,
    svg: svg1,
    category: "Systems & APIs",
    readTime: "4 min read",
    author: "FLEXER Engineering Team",
    title: "Building Reliable API Integrations Between Web Apps & Business Tools",
    content:
      "Design practices for webhooks, authentication, error handling, and clean data synchronization.",
    sections: [
      {
        heading: "Resilient Integration Design",
        body: "Production integrations need clear schema validation, idempotent webhook handlers, and transparent error logging so payment gateways, CRMs, and notification systems stay synchronized.",
      },
    ],
  },
];
