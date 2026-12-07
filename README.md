# Pranav Pathania — MBA Business Analytics Portfolio

A modern, responsive portfolio website built for **Pranav Pathania**, an MBA Business Analytics student at **Lovely Professional University** (`2026 – 2028`), showcasing analytical projects, verified certifications, technical & business capabilities, academic background, and direct contact integration.

---

## Features & Sections

- **Hero Home (`#home`)**: Two-column layout featuring distinct typography for **Pranav Pathania**, sequential colored role tags (`MBA STUDENT | BUSINESS ANALYST`), MBA profile summary, direct CTAs (`View Certificates`, `Contact me`), social links (LinkedIn, GitHub, Email), and portrait framing.
- **About Me (`#about`)**: Structured bullet-point overview tailored for an emerging MBA analytics fresher alongside four core analytical pillars (Data-Driven Decision Making, Business Intelligence, Analytical Problem Solving, and Strategic Thinking).
- **Featured Project (`#projects`)**: Interactive showcase of **Global SuperStore - Sales and Business Performance Analysis** built in **Tableau**, complete with a multi-screenshot gallery, regional & category sales-vs-profit insights, and a full case-study modal.
- **Certifications (`#certificates`)**: Filterable credential showcase (`All`, `Data Analytics`, `Power BI & Tableau`, `Python & SQL`, `AI & Data Science`) including LinkedIn Learning and Microsoft Press certificates (including **Advanced Tableau Desktop**), full-resolution certificate viewer, Credential ID copy, and **Download Certificate as PDF** export.
- **Skills & Currently Learning (`#skills`)**: Categorized capability cards (`Data Analytics`, `Business Intelligence & Visualization`, `Business & Strategy`, `Technical & Tools`) plus a structured **Currently Learning** table (`Python`, `SQL`, `Exploratory Data Analysis`, `Jupyter Notebook`, `Pandas`).
- **Education Timeline (`#education`)**: Academic progression from Class X & XII (`Billawar Public School`), through BBA (`JK College of Jammu`), to MBA in Business Analytics (`Lovely Professional University`).
- **Resume Preview & Print**: Built-in modal preview with print-ready PDF styling via browser print.
- **Contact Form (`#contact`)**: Client-side validated contact form powered by **EmailJS** (`@emailjs/browser`) with live delivery status, error handling, and one-click email copying.
- **Light & Dark Theme**: Smooth light/dark mode toggle persisted cleanly across every section using a Teal + Navy design system.

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`Poppins` headings + `Inter` body/tabular numbers)
- **Icons & Motion**: Lucide React & Motion (`motion/react`)
- **PDF Export**: `jspdf` (client-side certificate-to-PDF download)
- **Email Delivery**: `@emailjs/browser`

---

## Project Structure

```text
├── index.html
├── metadata.json
├── package.json
├── public/
│   ├── favicon.ico
│   └── assets/aistudio/          # Portrait, Tableau screenshots, and certificate images
└── src/
    ├── App.tsx                   # Root layout, theme state, and modal state
    ├── index.css                 # Tailwind setup, fonts, and print styles
    ├── main.tsx
    ├── components/               # Modular section, card, modal, and form components
    │   ├── Navbar.tsx
    │   ├── Hero.tsx
    │   ├── About.tsx
    │   ├── Projects.tsx
    │   ├── ProjectCard.tsx
    │   ├── ProjectModal.tsx
    │   ├── Certificates.tsx
    │   ├── CertificateCard.tsx
    │   ├── CertificateModal.tsx
    │   ├── Skills.tsx
    │   ├── SkillCategory.tsx
    │   ├── Education.tsx
    │   ├── Contact.tsx
    │   ├── ContactForm.tsx
    │   ├── ResumeModal.tsx
    │   ├── SectionHeading.tsx
    │   ├── ThemeToggle.tsx
    │   ├── ScrollToTop.tsx
    │   └── Footer.tsx
    ├── data/                     # Typed portfolio content
    │   ├── certificates.ts
    │   ├── education.ts
    │   ├── experience.ts
    │   ├── projects.ts
    │   └── skills.ts
    └── utils/
        └── downloadCertificatePdf.ts
```

---

## Getting Started

### Prerequisites

- Node.js `18+`
- npm (or compatible package manager)

### Installation & Local Development

```bash
# Install dependencies
npm install

# Start the development server on port 3000
npm run dev
```

### Available Scripts

- `npm run dev` — Starts the Vite development server at `http://localhost:3000`
- `npm run build` — Builds the production bundle into `dist/`
- `npm run preview` — Previews the production build locally
- `npm run lint` — Runs TypeScript type-checking (`tsc --noEmit`)

---

## Connect

- **Email**: [pranavpathania144@gmail.com](mailto:pranavpathania144@gmail.com)
- **LinkedIn**: [linkedin.com/in/pranav-pathania-97a40025a](https://www.linkedin.com/in/pranav-pathania-97a40025a)
- **GitHub**: [github.com/Pranavpathania144](https://github.com/Pranavpathania144)
