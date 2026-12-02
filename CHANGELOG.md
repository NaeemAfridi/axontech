# CHANGELOG.md — Change History

All notable project changes, documentation updates, and releases are recorded in this file.

---

## [0.2.0] — 2026-12-02 (FLEXER Rebrand, Verified Portfolio & Content Overhaul)

### Changed
- **Rebranding (`AXONTECH` → `FLEXER`)**:
  - Updated `index.html` (`<title>`, SEO meta description, and `public/flexer-icon.svg`), `package.json`, `src/components/Atoms/Logo.jsx`, `Navbar.jsx`, `navbar/data.js`, `Footer.jsx`, `PrivacyPolicy.jsx`, `FindJob.jsx`, `AboutUs.jsx`, `WhyChoose.jsx`, and `Aims.jsx`.
- **Verified Portfolio & Filters**:
  - Replaced dummy project entries in `src/assets/data/projectsDetails.js` with all 10 verified projects (Daftari, CEERAT, Eden Doge Chain, WService, Najeeb Group of Companies, Barq Khyber, The Box Construction, Kumrat Construction, The Space Press, Doctor On Call) with exact URLs, descriptions, and `Production` vs. `Prototype` status distinctions.
  - Added clearly labeled `Capability Reference` blueprints for WordPress, Shopify & E-commerce, AI Automation Systems, AI Agents, and AI Translation Agents without fabricating client deployments.
  - Updated `src/pages/Projects.jsx`, `src/components/Atoms/ProjectsCard.jsx`, and `src/components/Molcules/Home/LatestWK.jsx` with functional category filtering, live external links, and an overview modal.
- **Services, Team & Agency Copy**:
  - Added `src/assets/data/servicesData.js` covering all 10 official FLEXER services and updated `src/components/Molcules/Home/Services.jsx` and `ServiceCard.jsx`.
  - Added `src/assets/data/teamData.js` and updated `src/pages/AboutUs.jsx` and `TeamCard.jsx` with Sulaiman Afridi, Mehmood Afridi, M. Naeem, M. Qasim, and Shahab Afridi (clearly marked as Previous Experience: Sept 2024 – Sept 2026).
  - Updated `SummarVibes.jsx`, `FeaturedIn.jsx`, `WhyChoose.jsx`, `CustomerCard.jsx`, `Accordion.jsx`, `blogs.js`, `Blogs.jsx`, `HiringDetails.jsx`, `Testimonial.js`, `Testimontial.jsx`, and `TestimonialsPage.jsx` to remove all Lorem ipsum, dental/restaurant placeholders, and fabricated reviews.
- **Forms, Routing & Code Quality**:
  - Updated `App.jsx`, `Button.jsx`, `Contact.jsx`, `DropDown.jsx`, `Form.jsx`, `FormInput.jsx`, `src/index.css`, and `.eslintrc.cjs` (plus unused-import/JSX fixes in legacy icon and project stub files).

### Verification
- `npm run lint` (`eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0`): passed with 0 errors and 0 warnings.
- `npm run build` (`vite build`): succeeded cleanly (126 modules transformed).

---

## [0.1.0] — 2026-12-02 (Documentation Baseline)

### Added
- Created root project documentation suite prior to code modifications:
  - `AGENTS.md`: Permanent AI coding instructions, architecture rules, and workflow standards.
  - `PROJECT.md`: Verified tech stack, routing table, folder structure, and audit of existing technical debt.
  - `CONTENT.md`: Official **FLEXER** rebrand specifications, 10 services, and 5 team profiles (including Shahab Afridi's Sept 2024 – Sept 2026 previous-experience distinction).
  - `PORTFOLIO.md`: Specification for the 10 verified portfolio projects (production apps, engineering websites, and UI prototypes) and category filtering rules.
  - `TASKS.md`: Phased implementation roadmap.
  - `CHANGELOG.md`: Initial changelog baseline.

### Notes
- No application source files (`src/*`, `index.html`, `package.json`) were modified during this documentation phase.
