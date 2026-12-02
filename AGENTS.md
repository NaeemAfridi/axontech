# AGENTS.md — AI Coding Instructions & Engineering Standards

This is the primary instruction file for AI coding assistants and contributors working on the **FLEXER** agency website (formerly AXONTECH). Read this file alongside `PROJECT.md`, `CONTENT.md`, `PORTFOLIO.md`, and `TASKS.md` before making any changes.

---

## 1. Core Operating Rules

1. **Inspect before modifying**: Always read the target files and their dependencies before editing. Never assume component props, file paths, or state structure without checking the code.
2. **Preserve existing architecture**: Do not rebuild the site from scratch or introduce breaking structural rewrites. Modify the existing React + Vite + Tailwind codebase incrementally while preserving its design language, responsiveness, and layout structure.
3. **Avoid overengineering**: Do not add unnecessary npm packages, state management libraries, or duplicated components when existing utilities (`tailwind-merge`, React state, existing Atoms/Molcules) suffice.
4. **Keep documentation synchronized**:
   - Read `TASKS.md` and relevant `.md` files before starting each major task.
   - Update `TASKS.md` when starting, progressing, or completing work.
   - Update `CHANGELOG.md` after every significant code or content change.
   - Update `CONTENT.md` and `PORTFOLIO.md` whenever agency copy, team data, services, or project entries change.
5. **Truthfulness & Content Integrity**:
   - **Never fabricate** client names, testimonials, reviews, partnerships, case-study metrics, project statistics, or unverified technologies.
   - Clearly distinguish **production applications**, **UI/prototype projects**, and **reference/capability examples** (if any are added later).
   - Keep agency data centralized and structured so new real projects and content can be added cleanly.

---

## 2. Technology Stack & Constraints

- **Framework**: React `18.2.0` (functional components + hooks only; JSX `.jsx` files).
- **Build Tool**: Vite `4.4.5` (`npm run dev`, `npm run build`, `npm run preview`).
- **Routing**: `react-router-dom` `6.19.0` (`BrowserRouter` in `src/main.jsx`, `Routes` in `src/App.jsx`).
- **Styling**:
  - Tailwind CSS `3.3.5` (`tailwind.config.js`, `src/index.css`) with `tailwind-merge` (`2.1.0`) for conditional class merging.
  - Primary custom font: `"Hubot-Sans"` declared in `src/index.css`.
  - Custom gradient button utility `.bg-custom-gradient` defined in `src/components/Molcules/navbar/navbar.css` (brand accent `#00a7e1`).
  - Note: `src/index.css` currently imports Bootstrap 5.1.3 CSS from CDN; avoid introducing new Bootstrap dependencies and prefer Tailwind utility classes for new/updated UI.
- **Animations & UI Libraries**:
  - `aos` (`3.0.0-beta.6`) for scroll animations (`data-aos`, `data-aos-duration`).
  - `swiper` (`11.0.4`) for carousels (used in Testimonials).
  - `react-icons` (`4.12.0`) for standard UI icons.
  - `react-paginate` (`8.2.0`) for pagination on `TestimonialsPage.jsx`.
- **Linting**: ESLint (`npm run lint`) with `eslint-plugin-react`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh`. **Note**: `--max-warnings 0` is configured in `package.json`, so keep code free of ESLint errors and warnings.

---

## 3. Architecture & Naming Rules

### 3.1 Existing Directory Structure
Follow the existing Atomic Design-inspired layout:
- `src/pages/` — Top-level route views exported via `src/pages/index.js`.
- `src/components/Atoms/` — Reusable primitive UI components (`Button`, `Logo`, `ProjectsCard`, `ServiceCard`, `TeamCard`, etc.), exported via `src/components/Atoms/index.js`.
- `src/components/Molcules/` — Composite sections and layouts (`Navbar`, `Footer`, `Home/*`, `Projects/*`, `Form/*`), exported via `src/components/Molcules/index.js`.
  - **Important**: Keep the existing folder name `Molcules` unless a coordinated refactor across all imports is explicitly planned and verified.
- `src/assets/data/` — Structured static/editable data modules (`projectsDetails.js`, `blogs.js`, `Testimonial.js`, `Accordion.jsx`, plus new data modules such as services and team data).
- `src/assets/` — Static images, SVGs, icons, and fonts.

### 3.2 Coding Standards
- **Data-driven components**: Keep all agency content (projects, services, team members, FAQs, contact details) in structured data files under `src/assets/data/` (or dedicated `src/data/` if migrated cleanly) rather than hardcoding copy inside JSX.
- **Unique React keys**: Every `.map()` must provide a stable, unique `key` prop (never rely on duplicate IDs or missing keys).
- **Accessible & semantic HTML**:
  - Use `<button type="button">` for interactive controls and `<a href="..." target="_blank" rel="noopener noreferrer">` for external project links.
  - Never use `<h1 >` inside `<p>` tags (invalid HTML nesting present in legacy files like `WhyChoose.jsx`, `Aims.jsx`, `FindJob.jsx`). Use `<span>` or block-level headings properly.
  - Always include meaningful `alt` text on `<img>` elements (avoid `"loading..."` placeholders).
- **Responsive design**: Preserve mobile-first Tailwind breakpoints (`sm:`, `md:`, `lg:`, `xl:`) and verify layouts do not overflow horizontally (`overflow-x-hidden` is on `html`).
- **Clean code**:
  - Remove `console.log` debug statements when touching components.
  - Fix typos in visible UI strings and JSX tags (e.g., `<sapn>` in `ProjectsCard.jsx`, `"Prjects"`, `"Suppport"`, `"Testimontials"`).
  - Do not leave dead/commented-out duplicate blocks when refactoring a file.

---

## 4. Development Workflow

1. **Before coding**:
   - Read `AGENTS.md`, `TASKS.md`, and the specific documentation (`CONTENT.md` or `PORTFOLIO.md`) relevant to the task.
   - Inspect all files you plan to edit and their callers/exports.
2. **During implementation**:
   - Make focused, minimal diffs aligned with the task scope.
   - Keep branding consistent: use **FLEXER** (never AXONTECH, Axon Tech, Alright Tech, or Code Ninja).
   - Keep external URLs exact as specified in `PORTFOLIO.md`.
3. **Verification**:
   - Run `npm run build` to ensure Vite bundles cleanly with zero import or syntax errors.
   - Run `npm run lint` (or verify modified files with ESLint) and check the rendered app via `npm run dev` when UI changes are made.
4. **After implementation**:
   - Update `TASKS.md` statuses (`done` / `in_progress` / `pending`).
   - Add an entry to `CHANGELOG.md` summarizing files changed and verification performed.
