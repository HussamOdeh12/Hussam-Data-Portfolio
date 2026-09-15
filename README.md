# Hussam Odeh — Data Analyst & BI Specialist Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.1-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-emerald?style=flat)](#license)
[![Location](https://img.shields.io/badge/Location-Abu_Dhabi%2C_UAE-cyan?style=flat&logo=google-maps)](https://maps.google.com/?q=Abu+Dhabi,+UAE)

A modern, high-performance portfolio and case study presentation for **Hussam Odeh**, a **Data Analyst | Data Management Consultant | BI & Automation Specialist** based in Abu Dhabi, United Arab Emirates.

---

## 📌 Profile Overview

- **Name**: Hussam Odeh
- **Specialization**: Data Analysis, Data Governance, BI Dashboarding, Relational Database Querying & Data Pipeline Automation
- **Primary Domain**: Municipal Digital Services, Operational Analytics & CRM Reporting (Abu Dhabi Municipality)
- **LinkedIn**: [linkedin.com/in/hussam-odeh](https://linkedin.com/in/hussam-odeh)
- **GitHub**: [@HussamOdeh12](https://github.com/HussamOdeh12)
- **Email**: [hussamfahmi.work@gmail.com](mailto:hussamfahmi.work@gmail.com)
- **Location**: Abu Dhabi, United Arab Emirates

> **Professional Summary**: Data Analyst with experience supporting operational analysis, reporting, and data-quality workflows within Abu Dhabi Municipality. Skilled in Power BI, SQL Server Management Studio (SSMS), TAMM CRM, Microsoft Excel, SQL, and Python-based automation. Experienced in preparing, validating, analyzing, and reconciling operational datasets to support reliable reporting and clearer business visibility.

---

## 🚀 Key Sections & Architecture

The application is structured into a streamlined, high-contrast single-page layout designed for executive clarity and recruiters:

1. **Hero Section**:
   - Executive positioning, primary technical tags, availability status, and direct call-to-action buttons.
   - Interactive modal launch for reviewing or printing the official Curriculum Vitae.
   - Subtle background data-mesh network visualizer implemented using Three.js.

2. **About & Operating Philosophy**:
   - Detailed overview of municipal data handling, reconciliation rigor, and operational governance.
   - Three key pillars: **Operational Rigor**, **Data Integrity**, and **Actionable BI**.

3. **Data Analyst Experience**:
   - **Abu Dhabi Municipality — Data Analyst** (*Jun 2026 – Present*):
     - Interactive Power BI dashboard development for municipal key service indicators.
     - Operational dataset querying, inspection, and schema validation in SQL Server Management Studio (SSMS).
     - Extraction and analysis of service records from TAMM CRM for executive visibility.
     - Data hygiene, reconciliation, and automated quality checks using Excel and SQL.
   - **Abu Dhabi Municipality — Technical Support (TAMM & SmartHub Platforms)** (*Jan 2024 – Jun 2026*):
     - Troubleshooting platform submissions, diagnosing transaction error codes, and guiding municipal digital workflows in a high-volume government environment.

4. **Core Data Skills & Competencies**:
   - **Data & Analytics**: Data Analysis, Data Management, Data Preparation, Data Cleaning, Data Validation, Data Quality, Reporting, Data Visualization, Workflow Automation.
   - **BI & Data Tools**: Microsoft Power BI, SQL Server, SQL Server Management Studio (SSMS), Microsoft Excel, TAMM CRM.
   - **Programming & Automation**: Python, SQL, Streamlit, SQLAlchemy, pyodbc, openpyxl (applied specifically for data processing, database ingestion, and automated report exports).

5. **Featured Case Study — ADM DataFlow**:
   - Comprehensive breakdown of an internal data application built with **Python**, **Streamlit**, and **SQL Server**.
   - **3-Stage Pipeline**:
     1. *Stage 01: Sourcing & Ingestion* — Structured multi-sheet Excel files & CRM operational records.
     2. *Stage 02: Validation & Quality Checks* — Automated bilingual (Arabic / English) header normalization, schema verification, and duplicate prevention.
     3. *Stage 03: SQL Server & Reporting* — Direct database integration via SQLAlchemy and pyodbc with standardized executive export summaries.

6. **Education & Verified Credentials**:
   - **Bachelor of Internet Technology** — Zarqa University (*Graduated 1st in Cohort, GPA: 84.3 / 100*).
   - **1 Million Prompters Certification** — Dubai Future Foundation (*Applied AI, prompt engineering & productivity automation*).
   - **Language Proficiencies**: Arabic (Native / Mother tongue), English (Professional Working).

7. **Interactive Contact & CV Drawer**:
   - Contact form with instant copy-to-clipboard actions for email and telephone.
   - Responsive CV modal featuring a printable view formatted for A4 export and clean PDF generation.

---

## 🛠️ Technology Stack

### Frontend & Application Framework
- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, React 19)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict type checking)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with custom dark/light theme palette
- **Theming**: [`next-themes`](https://github.com/pacocoursey/next-themes) (Light / Dark mode toggle with persistent local storage)
- **Icons**: [`lucide-react`](https://lucide.dev/)
- **Visual Effects**: [Three.js](https://threejs.org/) for ambient node constellation rendering

### Data & Analytical Stack Represented
- **Business Intelligence**: Microsoft Power BI, Microsoft Excel (Advanced formulas, pivot tables, workbook auditing)
- **Databases & RDBMS**: Microsoft SQL Server, SQL Server Management Studio (SSMS)
- **Government CRM**: TAMM CRM, Abu Dhabi SmartHub
- **Data Automation & Scripting**: Python 3, Streamlit, SQLAlchemy, pyodbc, openpyxl

---

## 📂 Project Structure

```text
├── app/
│   ├── globals.css          # Tailwind CSS configuration & root variables
│   ├── layout.tsx           # Root Next.js layout with ThemeProvider & metadata
│   └── page.tsx             # Main entry assembling all portfolio sections
├── components/
│   ├── AboutSection.tsx     # Municipal data operations & methodology
│   ├── ContactSection.tsx   # Contact form, direct details & copy utilities
│   ├── DataNetworkScene.tsx # Three.js canvas for subtle data node background
│   ├── EducationCertifications.tsx # Degree honors & Dubai Future Foundation credentials
│   ├── ExperienceSection.tsx# Timeline of roles at Abu Dhabi Municipality
│   ├── FeaturedCaseStudy.tsx# ADM DataFlow 3-stage data automation breakdown
│   ├── Footer.tsx           # Footer with links, status, and copyright
│   ├── HeroSection.tsx      # Top banner with metrics, bio, and CTAs
│   ├── Navbar.tsx           # Sticky navigation with theme toggle & mobile menu
│   ├── ResumeModal.tsx      # Comprehensive printable CV modal (A4 print-ready)
│   ├── SkillsSection.tsx    # Categorized technical competencies & applied purpose
│   ├── ThemeProvider.tsx    # next-themes integration provider
│   └── ThemeToggle.tsx      # Accessible light/dark theme switch button
├── lib/
│   ├── resume-data.ts       # Centralized single-source-of-truth data structure
│   └── utils.ts             # Styling helpers (clsx & twMerge)
├── public/                  # Static assets
├── metadata.json            # Application metadata & permissions
├── package.json             # NPM package scripts and dependencies
└── tsconfig.json            # TypeScript configuration
```

---

## 💻 Getting Started Locally

To run this project locally on your machine:

### 1. Clone the Repository
```bash
git clone https://github.com/HussamOdeh12/portfolio.git
cd portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 4. Build for Production
```bash
npm run build
npm run start
```

### 5. Linting & Validation
```bash
npm run lint
```

---

## 📄 CV / Resume Quick View

The portfolio includes an integrated **Print / PDF-Ready Curriculum Vitae Modal**:
- Accessible from the navigation bar (*"Resume"*) and Hero CTA.
- Optimized for printing (`@media print`) directly to PDF with clean black & white typography and structured page breaks.

---

## 📬 Contact & Inquiries

For professional opportunities, consulting, or data collaboration:

- **Location**: Abu Dhabi, United Arab Emirates
- **Phone**: [+971 508318410](tel:+971508318410)
- **Email**: [hussamfahmi.work@gmail.com](mailto:hussamfahmi.work@gmail.com)
- **LinkedIn**: [linkedin.com/in/hussam-odeh](https://linkedin.com/in/hussam-odeh)
- **GitHub**: [github.com/HussamOdeh12](https://github.com/HussamOdeh12)

---

## ⚖️ License

This project is open source and available under the [MIT License](LICENSE).
