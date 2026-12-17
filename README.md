# EduPrime Academy — Coaching Institute Website Demo

A production-quality sales demonstration website built for a fictional Indian coaching institute named **EduPrime Academy**. Designed to help agencies and web developers demonstrate a credible, conversion-focused coaching institute web presence to prospective clients.

> **Disclosure:** **EduPrime Academy** is a fictional demonstration brand. All institute highlights, faculty profiles, student results, testimonials, contact numbers, email addresses, and campus locations included in this repository are illustrative placeholder data.

---

## Tech Stack

- **React 18** (`react`, `react-dom`)
- **Vite 6** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (`lucide-react`)
- **Bundled Typography** (`@fontsource/newsreader`, `@fontsource/plus-jakarta-sans`, `@fontsource/jetbrains-mono`) — zero external font CDN latency or offline failures

---

## Key Features Included

- **Brand & Visual System:** Deep navy (`#101B35`), warm white/cream (`#FAF8F4`, `#F4EFE6`), and high-contrast amber-orange (`#F59E0B`) palette with editorial serif + geometric sans pairing.
- **Sticky Navigation + Active Scrollspy:** Desktop navigation (`Home`, `About`, `Courses`, `Faculty`, `Results`, `Contact`), active section indicator, and keyboard-accessible mobile drawer (`Escape` closes menu).
- **Hero & Trust Indicators:** Exact headline *"Build Your Future With The Right Guidance."*, primary and secondary CTAs, bespoke mentorship photography with resilient fallback handling, and practice-focused indicators.
- **Explicitly Labelled Illustrative Metrics & Outcomes:** Highlights strip, Faculty showcase, Results honour roll + cohort table, and Student testimonials are transparently labeled as illustrative sample data.
- **Interactive Course Catalog:** Six coaching programs (`JEE Preparation`, `NEET Preparation`, `Foundation Courses`, `Class 10 Board Preparation`, `Class 12 Board Preparation`, `Competitive Exam Preparation`) with category filters and one-click course pre-selection into the Admission Enquiry form.
- **Validated Frontend Admission Enquiry Form:** Client-side validation for Student Name, 10-digit Indian mobile numbers, Course Selection, and Preferred Contact Time. Because no backend is connected by default, valid submissions clearly display a local demo confirmation summary and provide a one-click pre-filled **WhatsApp Enquiry** link rather than pretending an email was sent.
- **Single-File Client Customization:** Central configuration in `src/config/instituteConfig.js` and separated data files in `src/data/`.

---

## Project Structure

```text
├── public/
│   └── favicon.svg                 # Custom geometric academic SVG emblem
├── src/
│   ├── assets/
│   │   └── images/                 # Local bespoke photography (bundled by Vite)
│   │       ├── hero-student.jpg
│   │       ├── hero-mentorship.jpg
│   │       ├── about-classroom.jpg
│   │       ├── study-material.jpg
│   │       ├── test-series.jpg
│   │       ├── faculty-physics.jpg
│   │       ├── faculty-biology.jpg
│   │       └── faculty-maths.jpg
│   ├── components/
│   │   ├── ui/                     # Reusable UI primitives
│   │   │   ├── BrandLogo.jsx
│   │   │   ├── DemoBadge.jsx
│   │   │   ├── ImageWithFallback.jsx
│   │   │   ├── Reveal.jsx
│   │   │   └── SectionHeader.jsx
│   │   ├── DemoTopBar.jsx
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── HighlightsSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── CoursesSection.jsx
│   │   ├── WhyChooseUsSection.jsx
│   │   ├── FacultySection.jsx
│   │   ├── ResultsSection.jsx
│   │   ├── TestimonialsSection.jsx
│   │   ├── ContactSection.jsx
│   │   └── Footer.jsx
│   ├── config/
│   │   └── instituteConfig.js      # Central brand, contact, WhatsApp & copy config
│   ├── data/
│   │   ├── coursesData.js          # 6 coaching programs & category tabs
│   │   ├── facultyData.js          # 3 illustrative faculty profiles
│   │   ├── highlightsData.js       # Highlight metrics, About pillars & 5 methodology steps
│   │   ├── resultsData.js          # Fictional sample toppers & cohort table
│   │   └── testimonialsData.js     # 3 sample student testimonials
│   ├── hooks/
│   │   └── useScrollSpy.js         # Active section scroll tracking
│   ├── App.jsx
│   ├── index.css                   # Theme tokens, bundled fonts & motion preferences
│   └── main.jsx
├── index.html                      # SEO title, meta description & favicon
├── package.json
└── vite.config.js
```

---

## Local Setup & Commands

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Create a production build:**
   ```bash
   npm run build
   ```
   Output is generated in `dist/`.

4. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

---

## Deployment Instructions

Because this is a static React + Vite single-page application (`dist/`), it deploys in under a minute on any static host:

### GitHub Pages (Included Workflow)
This project is pre-configured with `base: './'` in `vite.config.js` and an automated GitHub Actions workflow in `.github/workflows/deploy.yml`:
1. Push the `main` branch to GitHub (`git push -u origin main`).
2. In your GitHub repository, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. The workflow builds `dist/` and deploys live to `https://<username>.github.io/<repo>/`.

### Vercel
1. Push the repository to GitHub (`git push -u origin main`).
2. Import the repository in Vercel.
3. Framework preset: **Vite**, Build command: `npm run build`, Output directory: `dist`.

### Netlify
1. Connect the repository in Netlify.
2. Build command: `npm run build`, Publish directory: `dist`.

### Cloudflare Pages
1. Connect the repository in Cloudflare Workers & Pages.
2. Build command: `npm run build`, Build output directory: `dist`.

---

## Client Handover Checklist: Placeholders to Replace

Before launching this site for a real coaching institute client, replace **every** item listed below:

### 1. Central Brand, Contact & Demo Mode (`src/config/instituteConfig.js`)
- `demoMode.enabled`: Set to `false` once real client data replaces all sample content (and remove `DemoBadge` disclosures across sections if launching as a live brand).
- `brand.name`, `brand.shortName`, `brand.tagline`, `brand.copyrightHolder`: Replace with the client's registered coaching institute name.
- `contact.phoneDisplay` and `contact.phoneHref`: Replace `+91 98765 00000` / `tel:+919876500000` with the client's real admissions helpline.
- `contact.whatsappNumber`, `contact.whatsappDisplay`, `contact.whatsappDefaultMessage`: Replace `919876500000` with the client's real WhatsApp Business number (country code + 10 digits, no `+`).
- `contact.email`: Replace `admissions@eduprime-demo.example` with the client's real admissions email.
- `contact.address` and `contact.counsellingHours`: Replace the fictional Pune demo address (`42 Knowledge Park Road...`) and sample timings with the client's actual branch address and desk hours.
- `socialLinks`: Replace placeholder `#contact` hrefs and `@eduprime-demo` handles with real YouTube, Instagram, and LinkedIn profile URLs, and set `isPlaceholder: false`.
- `enquiryForm.backendConnected`: Connect `handleSubmit` inside `src/components/ContactSection.jsx` to a real backend endpoint, CRM webhook, Formspree, or email service, then update `backendConnected: true` and confirmation copy accordingly.

### 2. Course Programs (`src/data/coursesData.js`)
- Verify the active programs offered by the client (`JEE`, `NEET`, `Foundation`, `Class 10`, `Class 12`, `Competitive Exams`).
- Replace `(Illustrative)` batch durations, target classes, descriptions, and curriculum bullet points with actual batch schedules and fee/scholarship notes if applicable.

### 3. Metrics, About & Methodology (`src/data/highlightsData.js`)
- `highlightsData`: Replace `2,400+`, `30 Max`, `88%`, and `12 hrs` with verifiable institute facts (or remove metrics the client cannot substantiate).
- `aboutPillars` & `methodologyPillars`: Tailor descriptions to match the client's real batch sizes, DPP workflow, test schedule, and doubt-desk hours.
- Update the static sample diagnostics preview in `src/components/WhyChooseUsSection.jsx` (`sampleProgressRows`) to reflect the client's real parent reporting cadence.

### 4. Faculty Profiles & Portraits (`src/data/facultyData.js` & `src/assets/images/`)
- Replace fictional profiles (`Dr. Arvind Kulkarni`, `Prof. Meenakshi Iyer`, `Raghavendra Joshi`), illustrative credentials, and years of experience with real faculty profiles approved by the client.
- Replace `faculty-physics.jpg`, `faculty-biology.jpg`, and `faculty-maths.jpg` with real photographs of the client's faculty.

### 5. Results & Cohort Outcomes (`src/data/resultsData.js`)
- Replace `featuredSampleResults` (`Aarav Deshmukh`, `Ananya Nair`, `Rohan Chatterjee`, `Diya Malhotra`) and `cohortBreakdownSample` strictly with verified, client-approved student scores and consent-cleared details.

### 6. Student Testimonials (`src/data/testimonialsData.js`)
- Replace `Kabir Sharma`, `Sneha Kulkarni`, and `Aditya Verma` with genuine, verified student/parent reviews.

### 7. Visual Brand Assets & SEO Metadata
- `src/assets/images/hero-student.jpg`, `hero-mentorship.jpg`, `about-classroom.jpg`, `study-material.jpg`, and `test-series.jpg`: Replace with genuine photography of the client's own students, campus, classrooms, study books, and testing rooms.
- `public/favicon.svg` & `src/components/ui/BrandLogo.jsx`: Replace the geometric EduPrime SVG crest with the client's official logo mark.
- `index.html`: Update `<title>`, `<meta name="description">`, `og:title`, `og:description`, and add an `og:image` URL pointing to the client's live domain.
