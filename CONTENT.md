# CONTENT.md — Official Agency Content & Brand Guide

This document defines the official, verified content for **FLEXER** to replace all dummy/template content across the website.

> **Content Rule**: Do not fabricate client names, reviews, testimonials, partnerships, or unverified metrics. Keep copy professional, accurate, and SEO-friendly.

---

## 1. Brand Identity

- **Official Agency Name**: **FLEXER**
- **Legacy Names to Remove Everywhere**: `AXONTECH`, `AXON TECH`, `Axon Tech Solution`, `AXON LIMITED`, `Alright Tech`, `Code Ninja`
- **Brand Positioning**: Full-service software development, e-commerce, and AI automation agency building custom web applications, WordPress and Shopify stores, business management systems, and intelligent AI agents.
- **Page Title**: `FLEXER — Custom Software, Web & AI Solutions` (update `index.html` `<title>`).
- **Logo**: Update `src/components/Atoms/Logo.jsx` to render the FLEXER brand mark/wordmark consistently with the existing cyan (`#00A7E1` / `#01a7e1`) and green/dark accent palette.

---

## 2. Official Services Catalog

All 10 services below must be professionally presented across the Home `Services` section (and/or dedicated services presentation) without placeholder copy:

1. **Custom Web & Software Development**
   Tailored websites and custom software engineered for performance, maintainability, and business scalability.
2. **Full-Stack Web Applications**
   End-to-end web application development using modern frontend frameworks, REST/API backends, and relational or NoSQL databases.
3. **WordPress Development**
   Custom WordPress websites, theme customization, plugin integration, and speed/SEO optimization for businesses and organizations.
4. **Shopify & E-commerce Solutions**
   Conversion-focused Shopify storefronts, product catalog architecture, and marketplace growth support across e-commerce channels.
5. **AI Automation & Workflow Integration**
   Automated operational pipelines connecting CRMs, forms, messaging channels, and internal tools to reduce manual work.
6. **Custom AI Agents Development**
   Task-oriented AI agents designed for customer support, sales qualification, lead generation, and HR workflows.
7. **AI Chatbots & Customer Support Automation**
   24/7 intelligent chat assistants trained on business knowledge bases to answer inquiries and route support requests.
8. **AI Translation & Multilingual Agents**
   Multilingual translation and localization agents enabling cross-border communication and localized customer experiences.
9. **Business Process Automation**
   Digitization of repetitive administrative workflows, approvals, reporting, and operational tracking.
10. **API Integration & System Development**
    Secure third-party API integrations, payment/wallet connectors, and unified backend systems bridging existing business software.

---

## 3. Official Team Profiles

Replace all dummy team entries in `src/pages/AboutUs.jsx` with the verified team profiles below.

| Name | Role / Title | Focus & Technologies | Employment Status Note |
| --- | --- | --- | --- |
| **Sulaiman Afridi** | Owner & Business Manager | Business strategy, operations, and management | Current Leadership |
| **Mehmood Afridi** | HR Manager | Recruitment, team coordination, and human resources | Current Team |
| **M. Naeem** | Full-Stack Web Application Developer | React, Next.js, Node.js, NestJS, PostgreSQL, MongoDB | Current Team |
| **M. Qasim** | Graphic Designer & E-commerce Specialist | Amazon, eBay, Shopify, TikTok Shop | Current Team |
| **Shahab Afridi** | AI Agents & Automation Developer | AI solutions, intelligent agents, and workflow automation | **Previous Experience (Sept 2024 – Sept 2026)** — MUST be clearly labeled as previous experience / alumni, **not** current employment |

### Team Display Guidelines
- Visually distinguish current team members from **Shahab Afridi (Previous Team / Alumni: Sept 2024 – Sept 2026)** on `TeamCard.jsx` / `AboutUs.jsx` so employment timelines remain 100% truthful.
- Use clean, appropriate visual avatars/initials or verified portraits (never reuse unrelated stock/dentist photos).

---

## 4. Website Sections Copy Guidelines

### 4.1 Home Page (`src/pages/Home.jsx`)
- **Hero (`SummarVibes.jsx`)**:
  - Headline: Clear value proposition for custom web software, e-commerce, and AI automation (e.g., *"Engineering Scalable Software & AI Solutions"* or *"Taking Your Idea to Scale"*).
  - Subtext: Concise description of FLEXER's software engineering, e-commerce, and AI workflow capabilities.
  - CTA: `"Let's Talk"` linked directly to `/contact`.
- **Technology Stack (`FeaturedIn.jsx`)**:
  - Replace `"Featured In / Trusted by tech leaders"` (if implying unverified endorsements) with an accurate technology/stack strip (e.g., `"Core Technologies"` / `"Technologies We Build With"`) featuring verified technologies such as React, Next.js, Node.js, NestJS, WordPress, Shopify, PostgreSQL, MongoDB, and AI Automation.
- **Services (`Services.jsx`)**:
  - Replace `"Our Services Marketing Expertise"` and Lorem ipsum with FLEXER's 10 core services.
- **Why Choose FLEXER (`WhyChoose.jsx`)**:
  - Replace `AXONTECH`, Lorem ipsum, unverified `"+25K Customers"` badge (`CustomerCard.jsx`), and fake `$20 / $30 / 83%` revenue widget with realistic value pillars (e.g., Full-Stack Engineering, AI & Automation Readiness, End-to-End Delivery, Transparent Communication).
- **Latest Work (`LatestWK.jsx`)**:
  - Showcase a curated preview of FLEXER's real verified portfolio projects (e.g., Daftari, CEERAT, Najeeb Group of Companies) with links to `/projects` and live URLs.
- **Blogs / Insights (`Blogs.jsx` & `src/assets/data/blogs.js`)**:
  - Replace `"Are you a restaurant owner..."` and Lorem ipsum with realistic, educational software/AI/e-commerce articles authored by FLEXER (clearly marked as editorial insights, not fake news/press).
- **Testimonials (`Testimontial.jsx` & `TestimonialsPage.jsx`)**:
  - **CRITICAL**: Do not invent fictional client reviews (`Zoe Mantis`, `Don Joe`, `Natalie Colin` must be removed). Since no verified client quotes have been supplied yet, either replace this section with verified **Engagement Highlights / Delivery Principles** or an honest placeholder/empty-state until real client feedback is added — never fabricate testimonials.
- **FAQs (`Accordion.jsx`)**:
  - Replace repeated `"Essentially, the timeline cannot be defined instantly..."` and `"Code Ninja"` with clear, honest answers about FLEXER's project timelines, post-launch support, technology stack, NDA/confidentiality, QA process, and AI/e-commerce engagements.

### 4.2 About Us (`src/pages/AboutUs.jsx`)
- Remove `dentist1.png`, `dentalCheck-up1.png`, `dentist3.png`, and all Lorem ipsum.
- Present **FLEXER** company overview, client-first delivery approach, verified team & alumni profiles, and mission/vision.

### 4.3 Contact, Find Job & Privacy Policy
- **`Contact.jsx`**: Remove dummy US address (`508 Bridle Avenue Newnan, GA 30263`) and phone (`642-084-3368`). Use clear FLEXER contact channels (or clearly marked official placeholders/configurable constants pending confirmed business phone/address) and make the form interactive with client-side validation/feedback.
- **`FindJob.jsx`**: Replace `AXONTECH` with `FLEXER` and update role options to match FLEXER's domains (Full-Stack Web Development, WordPress Development, Shopify & E-commerce, AI Agents & Automation, UI/UX & Graphic Design).
- **`PrivacyPolicy.jsx`**: Replace `Axon Tech Solution`, `AXON LIMITED` Dubai address, `info.eservices@gmail.com`, and `[your email address]` with `FLEXER` and clean, consistent legal text.
- **`Footer.jsx`**: Replace Lorem ipsum, fix typos (`Prjects`, `Suppport`), and wire navigation links cleanly.
