# PROJECT.md — Project Overview & Technical Architecture

## 1. Project Overview

**Project Name**: FLEXER Agency Website (migrating from legacy AXONTECH template)  
**Type**: Static/Client-Rendered Single-Page Application (SPA)  
**Purpose**: Official software & AI agency website showcasing FLEXER's software engineering, WordPress, e-commerce, and AI automation/agent capabilities, verified client portfolio, leadership/team profiles, and contact/recruitment channels.

### Business Objectives
- Establish a credible, realistic, SEO-friendly digital presence under the **FLEXER** brand.
- Showcase **verified production projects and UI prototypes** with working external links, category filters, and accurate technology tags.
- Present FLEXER's full service catalog spanning web/software engineering, e-commerce (Shopify/WordPress), and AI agents/automation.
- Replace all template dummy content (Lorem ipsum, placeholder dental/restaurant copy, fictional team/testimonials, third-party brand remnants) with accurate, verifiable agency content.
- Maintain an easily editable data-driven structure so new projects, case studies, and services can be added cleanly over time.

---

## 2. Technology Stack

Verified directly from `package.json`, `vite.config.js`, `tailwind.config.js`, `index.html`, and `src/index.css`:

| Layer | Technology | Version | Notes |
| --- | --- | --- | --- |
| UI Library | React | `^18.2.0` | Functional components, `React.StrictMode` |
| Bundler / Dev Server | Vite | `^4.4.5` | `@vitejs/plugin-react` `^4.0.3` |
| Routing | React Router DOM | `^6.19.0` | `BrowserRouter` in `src/main.jsx` |
| Styling | Tailwind CSS | `^3.3.5` | PostCSS `^8.4.31`, Autoprefixer `^10.4.16`, `tailwind-merge` `^2.1.0` |
| Legacy CSS Import | Bootstrap CSS (CDN) | `5.1.3` | Imported via `@import` in `src/index.css` |
| Scroll Animations | AOS | `^3.0.0-beta.6` | Initialized in `FeaturedIn.jsx` (`AOS.init()`) |
| Carousel | Swiper | `^11.0.4` | Used in `Testimontial.jsx` & `TestimonialCards.jsx` |
| Icons | `react-icons` | `^4.12.0` | Used in `Navbar.jsx`, `Contact.jsx`, `WhyChoose.jsx` |
| Pagination | `react-paginate` | `^8.2.0` | Used in `TestimonialsPage.jsx` |
| Unused Installed Deps | `@headlessui/react`, `react-responsive-pagination` | `^1.7.17`, `^2.2.3` | Listed in `package.json`; not imported in `src/` |
| Linting | ESLint | `^8.45.0` | Configured in `.eslintrc.cjs` (`--max-warnings 0`) |
| Typography | `Hubot-Sans` | Local `.woff` | Loaded in `src/index.css` from `src/assets/fonts/` |

---

## 3. Architecture & Routing

### Application Entry & Shell
- `index.html`: Mounts `#root` and loads `/src/main.jsx`. (Currently `<title>AXONTECH</title>` — scheduled for rebrand to `FLEXER`).
- `src/main.jsx`: Wraps `<App />` in `<React.StrictMode>` and `<BrowserRouter>`.
- `src/App.jsx`: Renders persistent `<Navbar />`, `<Routes>`, and `<Footer />` inside a `max-w-[1800px] mx-auto` container.

### Route Map (`src/App.jsx`)
| Path | Page Component | Purpose |
| --- | --- | --- |
| `/` | `Home` (`src/pages/Home.jsx`) | Landing page: Hero (`SummarVibes`), Tech stack (`FeaturedIn`), `Services`, `WhyChoose`, `LatestWK`, `Blogs`, `Testimonial`, `FAQS` |
| `/projects` | `Projects` (`src/pages/Projects.jsx`) | Agency overview banner (`Aims`) + category-filtered portfolio grid |
| `/aboutus` | `AboutUs` (`src/pages/AboutUs.jsx`) | Agency overview, client priority, team cards, mission & vision |
| `/blogs` | `Blogs` (`src/pages/Blogs.jsx`) | Articles/insights grid |
| `/testimonials` | `Testimonials` (`src/pages/TestimonialsPage.jsx`) | Paginated client testimonials view |
| `/contact` | `Contact` (`src/pages/Contact.jsx`) | Contact details + inquiry form |
| `/findjob` | `FindJob` (`src/pages/FindJob.jsx`) | Career application form (`Form`, `DropdownMenu`, `FileUpload`) |
| `/privacy` | `PrivacyPolicy` (`src/pages/PrivacyPolicy.jsx`) | Privacy policy document |
| `/:events` | `HiringDetails` (`src/pages/HiringDetails.jsx`) | Blog/event detail view (dynamic catch-all param at root level) |

---

## 4. Folder Structure

```text
.
├── index.html                  # HTML entry point
├── package.json                # Dependencies & npm scripts (dev, build, lint, preview)
├── tailwind.config.js          # Tailwind content globs
├── postcss.config.js           # PostCSS plugins
├── vite.config.js              # Vite configuration
├── jsconfig.json               # JS/JSX compiler options
├── .eslintrc.cjs               # ESLint rules
├── public/
│   └── vite.svg
└── src/
    ├── main.jsx                # React root + BrowserRouter
    ├── App.jsx                 # Route definitions & persistent shell
    ├── App.css                 # Commented color notes
    ├── index.css               # Tailwind directives, Bootstrap CDN, Hubot-Sans font, pagination styles
    ├── pages/                  # Route-level page components + barrel index.js
    │   ├── Home.jsx
    │   ├── Projects.jsx
    │   ├── AboutUs.jsx
    │   ├── Blogs.jsx
    │   ├── TestimonialsPage.jsx
    │   ├── Contact.jsx
    │   ├── FindJob.jsx
    │   ├── HiringDetails.jsx
    │   ├── PrivacyPolicy.jsx
    │   └── index.js
    ├── components/
    │   ├── Atoms/              # Primitive UI components + barrel index.js
    │   │   ├── Accordion.jsx
    │   │   ├── Avatar.jsx
    │   │   ├── BlogsCardHome.jsx
    │   │   ├── Button.jsx
    │   │   ├── CardBlogs.jsx
    │   │   ├── CustomerCard.jsx
    │   │   ├── DropDown.jsx
    │   │   ├── FormInput.jsx
    │   │   ├── LatestCard.jsx
    │   │   ├── Logo.jsx
    │   │   ├── ProjectsCard.jsx
    │   │   ├── RectSvg.jsx
    │   │   ├── ServiceCard.jsx
    │   │   ├── TeamCard.jsx
    │   │   ├── TestimonialCards.jsx
    │   │   ├── UploadFile.jsx
    │   │   └── index.js
    │   └── Molcules/           # Composite sections + barrel index.js (existing folder spelling)
    │       ├── Footer.jsx
    │       ├── index.js
    │       ├── Form/Form.jsx
    │       ├── navbar/         # Navbar.jsx, data.js, navbar.css
    │       ├── Home/           # SummarVibes, FeaturedIn, Services, WhyChoose, LatestWK, Blogs, Testimontial, AccordionContainer, FAQS, style.css
    │       └── Projects/       # Aims.jsx (+ unused stub files: WebProjects, AndriodProjects, UIUXDesign, Wordpress)
    └── assets/
        ├── data/               # Static data modules (projectsDetails.js, blogs.js, Testimonial.js, Accordion.jsx)
        ├── icons/              # Social & check SVG components + favicons
        ├── fonts/              # Hubot-Sans .woff font files
        ├── Blogs-img/          # Blog card images
        └── Projects/           # Project thumbnails & banner images
```

---

## 5. Current State & Known Technical Debt

Inspection of the current codebase reveals the following items that need cleanup during the upcoming implementation phase:

1. **Legacy Brand References**:
   - `index.html` (`<title>AXONTECH</title>`), `package.json` (`"name": "alright-tech"`), `Logo.jsx` (`AXON.png`), `AboutUs.jsx`, `FindJob.jsx`, `WhyChoose.jsx`, `Aims.jsx` (`AXONTECH`), `PrivacyPolicy.jsx` (`Axon Tech Solution`, `AXON LIMITED`), and `Accordion.jsx` (`"Code Ninja"`).
2. **Placeholder / Dummy Content**:
   - Lorem ipsum copy in `AboutUs.jsx`, `Services.jsx`, `WhyChoose.jsx`, `LatestWK.jsx`, `Footer.jsx`, `HiringDetails.jsx`, and `blogs.js`.
   - Placeholder `"restaurant owner"` copy and fictional reviewers (`Zoe Mantis`, `Don Joe`, `Natalie Colin`) in `Blogs.jsx` (Home), `Testimontial.jsx`, and `Testimonial.js`.
   - Placeholder dental images (`dentist1.png`, `dentalCheck-up1.png`, `dentist3.png`) and repeated dummy team entry (`umar / project Manager`) in `AboutUs.jsx`.
   - Placeholder project titles (`"Hiring Offshore Developers..."`) in `projectsDetails.js`.
   - Placeholder contact details (`642-084-3368`, `508 Bridle Avenue Newnan, GA 30263`) in `Contact.jsx` and `[your email address]` in `PrivacyPolicy.jsx`.
3. **UI & Code Defects**:
   - `ProjectsCard.jsx`: Typo `<sapn>` on line 51; `"Live Preview"` and `"View Study Case"` are non-interactive spans with no URLs or case details.
   - `Navbar.jsx`: Mobile menu renders duplicate `"Contact"` buttons (lines 74–83).
   - `Accordion.jsx` (data): Duplicate `id: "accordion-collapse-1"` across all 7 entries (duplicate React keys) and duplicate Q1/Q7.
   - `AboutUs.jsx`: `list.map` ignores `item` and hardcodes `"Top quality IT team"` for every bullet; typo `constent` on item 2.
   - `Footer.jsx`: Typos (`"Prjects"`, `"Suppport"`, `"Support Carrer"`), empty `to=""` links.
   - `Form.jsx`: State keys `phoneNuber` / `highestQualifcation` do not match input `name` props (`phoneNumber` / `highestQualification`); `FindJob.jsx` has spelling typos (`Qualifcation`, `Experiance`, `Developement`).
   - `DropDown.jsx`: Uses `key={item.id}` when `list` contains plain strings (`undefined` key).
   - `SummarVibes.jsx`: `"Let's Talk"` button does not navigate to `/contact`.
   - `App.jsx`: Route `/:events` acts as a catch-all for any unmatched single-segment route instead of a dedicated `/events` or `/blogs/:slug` + 404 fallback.
