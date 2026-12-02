# TASKS.md — Development Roadmap & Task Tracker

**Status Legend**: `[x]` Completed | `[-]` In Progress | `[ ]` Pending

---

## Phase 1: Project Inspection & Documentation
- [x] Inspect existing codebase (`package.json`, `src/pages/*`, `src/components/*`, `src/assets/data/*`, `index.html`, styles)
- [x] Create `AGENTS.md` with permanent coding rules and architecture standards
- [x] Create `PROJECT.md` documenting tech stack, routes, folder structure, and technical debt
- [x] Create `CONTENT.md` with official FLEXER branding, 10 services, and 5 team profiles
- [x] Create `PORTFOLIO.md` with the 10 verified portfolio projects and categorization rules
- [x] Create `TASKS.md` roadmap
- [x] Create `CHANGELOG.md` initial entry

---

## Phase 2: Rebrand AXONTECH → FLEXER & Core Fixes
- [x] Update `index.html` `<title>`, icon (`public/flexer-icon.svg`), and meta description/SEO tags for **FLEXER**
- [x] Update `package.json` project name (`flexer-agency-website`)
- [x] Replace `AXON.png` usage in `src/components/Atoms/Logo.jsx` with a clean FLEXER SVG + wordmark component
- [x] Replace all `AXONTECH` / `Axon Tech Solution` / `AXON LIMITED` / `Code Ninja` text across `WhyChoose.jsx`, `Aims.jsx`, `AboutUs.jsx`, `FindJob.jsx`, `PrivacyPolicy.jsx`, `Accordion.jsx`
- [x] Fix navigation, CSS & HTML bugs:
  - [x] Remove duplicate mobile `"Contact"` button in `src/components/Molcules/navbar/Navbar.jsx`
  - [x] Fix `<h1>` nested inside `<p>` tags (`WhyChoose.jsx`, `Aims.jsx`, `FindJob.jsx`)
  - [x] Fix typos in `Footer.jsx`, `ProjectsCard.jsx`, `FindJob.jsx`, `Testimontial.jsx`
  - [x] Add clean `/blogs/:slug`, `/events`, and `*` fallback routing in `src/App.jsx`
  - [x] Clean up `src/index.css` `@import` order and remove broken `@font-face` paths

---

## Phase 3: Verified Portfolio Implementation (`/projects` & Home Preview)
- [x] Restructure `src/assets/data/projectsDetails.js` with all **10 verified projects**:
  - Daftari (`https://daftari.pk`)
  - CEERAT (`https://ceerat.com`)
  - Eden Doge Chain (`https://eden-dog.vercel.app`)
  - WService (`https://wservice.vercel.app`)
  - Najeeb Group of Companies (`https://najeebgroupofcompanies.com`)
  - Barq Khyber (`https://barqkhyber.com`)
  - The Box Construction (`https://thebox-frontend-mu.vercel.app`)
  - Kumrat Construction (`https://kumrat-construction.vercel.app`)
  - The Space Press (`https://thespacepress-frontend.vercel.app`)
  - Doctor On Call (`https://doctoroncall-bd.netlify.app`)
- [x] Add clearly labeled **Capability Reference** entries (no fictional clients or fake URLs) for WordPress, Shopify & E-commerce, AI Automation Systems, AI Agents, and AI Translation Agents
- [x] Upgrade `src/components/Atoms/ProjectsCard.jsx` to display thumbnail, category badge, `Live Production` / `UI / Prototype` / `Capability Reference` status badge, description, tags, working external `Live Preview` link, and overview trigger
- [x] Upgrade `src/pages/Projects.jsx` with working category filter tabs and interactive project overview modal
- [x] Update `src/components/Molcules/Home/LatestWK.jsx` to showcase selected verified projects linking to `/projects` and live URLs

---

## Phase 4: Services, Team, & Agency Content Replacement
- [x] Create `src/assets/data/servicesData.js` with all 10 official FLEXER services and update `src/components/Molcules/Home/Services.jsx` & `ServiceCard.jsx`
- [x] Create `src/assets/data/teamData.js` and update `src/pages/AboutUs.jsx` & `src/components/Atoms/TeamCard.jsx`:
  - [x] Replace dental stock images and Lorem ipsum
  - [x] Render Sulaiman Afridi, Mehmood Afridi, M. Naeem, M. Qasim, and Shahab Afridi (clearly labeled **Previous Experience: September 2024 – September 2026**)
  - [x] Fix Mission & Vision list rendering (`missionPoints.map`)
- [x] Update `src/components/Molcules/Home/SummarVibes.jsx` (connect `"Let's Talk"` to `/contact` and `"Explore Portfolio"` to `/projects`)
- [x] Update `src/components/Molcules/Home/FeaturedIn.jsx` to show FLEXER's verified core technologies
- [x] Update `src/components/Molcules/Home/WhyChoose.jsx` & `CustomerCard.jsx` to remove fake `+25K` and `$20/$30` placeholders
- [x] Replace dummy blogs (`blogs.js`, `Blogs.jsx`, `HiringDetails.jsx`), dummy FAQs (`Accordion.jsx` with unique IDs), and fabricated testimonials (`Testimonial.js`, `Testimontial.jsx`, `TestimonialsPage.jsx`)

---

## Phase 5: Interactive Forms, Footer, & Final Verification
- [x] Update `src/pages/Contact.jsx` with structured inquiry workflow and validation
- [x] Fix `src/components/Molcules/Form/Form.jsx` state keys, `DropDown.jsx` React keys/click toggle, and `src/pages/FindJob.jsx` role options
- [x] Update `src/pages/PrivacyPolicy.jsx` and `src/components/Molcules/Footer.jsx`
- [x] Clean up ESLint warnings/errors across `.eslintrc.cjs` and legacy files; verify `npm run lint` (`--max-warnings 0`) and `npm run build` pass
- [ ] Optional follow-up: Add confirmed official FLEXER email, phone number, office address, and verified client testimonials when provided by the agency
