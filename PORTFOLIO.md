# PORTFOLIO.md — Verified Projects & Portfolio Specification

This file is the single source of truth for all portfolio projects displayed on the **FLEXER** website.

> **Verification Rules**:
> - Preserve exact project names, URLs, descriptions, and categories for all 10 verified projects below.
> - Do **not** invent technologies, client testimonials, metrics, or unverified features for any project.
> - Clearly distinguish **Production Applications / Live Websites** from **UI & Prototype Projects** and any **Reference / Capability Concepts**.

---

## 1. Verified Actual Projects (10 Projects)

### A. Enterprise Platforms & Web Applications (Production / Live)

| # | Project Name | Live URL | Category | Verification / Status | Description |
| --- | --- | --- | --- | --- | --- |
| 1 | **Daftari** | https://daftari.pk | EdTech / SaaS | Verified Production Application | School administration platform digitizing fee management, receipts, student records, and financial workflows. |
| 2 | **CEERAT** | https://ceerat.com | Corporate / Sustainability | Verified Production Platform | Research centre and consultancy platform supporting pilot projects, environmental sustainability, and public sector governance. |
| 3 | **Eden Doge Chain** | https://eden-dog.vercel.app | Web3 / Blockchain | Verified Production Application | Interactive Web3 NFT platform featuring NFT creation tools, multi-wallet authentication (DogeGuard / MetaMask), and token minting. |
| 4 | **WService** | https://wservice.vercel.app | Service Marketplace | Verified Web Application | Handyman service directory connecting users with professionals in painting, carpentry, electrical work, and plumbing. |

### B. Engineering & Infrastructure Websites (Production / Live)

| # | Project Name | Live URL | Category | Verification / Status | Description |
| --- | --- | --- | --- | --- | --- |
| 5 | **Najeeb Group of Companies** | https://najeebgroupofcompanies.com | Corporate / Engineering | Verified Production Website | Corporate website for a UAE engineering company specializing in civil infrastructure, electromechanical services, and solar installations. |
| 6 | **Barq Khyber** | https://barqkhyber.com | Corporate / Industrial | Verified Production Website | Corporate website representing industrial construction, equipment distribution, and international trading operations. |
| 7 | **The Box Construction** | https://thebox-frontend-mu.vercel.app | Construction | Verified Production Website | Construction company portfolio highlighting 30+ years of experience, quality standards, and construction projects. |
| 8 | **Kumrat Construction** | https://kumrat-construction.vercel.app | Construction / Engineering | Verified Production Website | Contractor portfolio showcasing structural construction, safety standards, and regulatory compliance. |

### C. UI & Prototype Projects

| # | Project Name | Live URL | Category | Verification / Status | Description |
| --- | --- | --- | --- | --- | --- |
| 9 | **The Space Press** | https://thespacepress-frontend.vercel.app | Media / Frontend Development | Verified UI / Frontend Implementation | Modern frontend implementation for a digital news magazine and media platform. |
| 10 | **Doctor On Call** | https://doctoroncall-bd.netlify.app | Healthcare UI / Prototype | Verified UI / Prototype | Healthcare interface prototype for browsing medical specialists and scheduling virtual appointments. |

---

## 2. Portfolio Categories & Coverage

### Active Category Filters Required
The `/projects` page (`src/pages/Projects.jsx`) should support clear, functional filtering across:
1. **All Projects** (default view showing all verified work)
2. **Web Development & Web Applications** (Daftari, CEERAT, Eden Doge Chain, WService, Najeeb Group, Barq Khyber, The Box Construction, Kumrat Construction, The Space Press)
3. **UI & Prototypes** (The Space Press, Doctor On Call — clearly badged as `Frontend / UI` or `Prototype`)
4. **WordPress Websites** *(capabilities / reference section or future verified entries — clearly labeled if using capability/reference showcases rather than claiming unbuilt client work)*
5. **Shopify & E-commerce** *(capabilities / reference showcase — M. Qasim leads Amazon, eBay, Shopify, TikTok Shop; do not fabricate client stores)*
6. **AI Automation Systems / AI Agents / AI Translation Agents** *(capabilities / reference concepts — clearly labeled as **Reference / Capability Showcase**, never falsely claimed as third-party client deployments)*
7. **Business Management Systems** (Daftari — School Administration & Financial Workflows)

> **Important Distinction Policy**:
> - Every project card must display a status badge: e.g. `Live Production`, `UI / Prototype`, or `Capability Reference`.
> - Only the 10 projects listed in Section 1 may be presented as FLEXER's verified built portfolio projects.
> - Any AI Agent, AI Translation Agent, WordPress, or Shopify entries added to demonstrate capabilities across the requested categories must be **explicitly labeled as "Capability / Reference Concept"** and must never invent client names, companies, or fake live URLs.

---

## 3. Data Schema Target (`src/assets/data/projectsDetails.js`)

Recommended structured object per project so `Projects.jsx` and `ProjectsCard.jsx` remain cleanly editable:

```js
{
  id: "daftari",
  title: "Daftari",
  url: "https://daftari.pk",
  categoryLabel: "EdTech / SaaS",
  filterCategories: ["web", "bms"], // e.g., web, ui-prototype, bms, wordpress, ecommerce, ai-automation, ai-agents, ai-translation
  status: "Production",             // "Production" | "Prototype" | "Capability Reference"
  isVerifiedClientWork: true,
  description: "School administration platform digitizing fee management, receipts, student records, and financial workflows.",
  highlights: ["Fee Management", "Student Records", "Financial Workflows"], // derived strictly from verified description; omit unverified tech claims
  img: daftariImg,                  // local visual thumbnail
}
```
