# Hussam Odeh — Data Analyst Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.1-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![Location](https://img.shields.io/badge/Location-Abu_Dhabi%2C_UAE-cyan?style=flat&logo=google-maps)](https://maps.google.com/?q=Abu+Dhabi,+UAE)

Portfolio website for **Hussam Odeh** — **Data Analyst | SQL, Data Modeling & Python Automation**, based in Abu Dhabi, United Arab Emirates.

---

## Profile Overview

- **Name**: Hussam Odeh
- **Headline**: Data Analyst | SQL, Data Modeling & Python Automation
- **Location**: Abu Dhabi, United Arab Emirates
- **Phone**: [+971 50 831 8410](tel:+971508318410)
- **Email**: [hussamfahmi.work@gmail.com](mailto:hussamfahmi.work@gmail.com)
- **LinkedIn**: [linkedin.com/in/hussam-odeh](https://www.linkedin.com/in/hussam-odeh/)
- **GitHub**: [@HussamOdeh12](https://github.com/HussamOdeh12)

> **Summary**: Data Analyst at Abu Dhabi Municipality using SQL Server, SQL, Excel and Python to model, validate and report on municipal service data. Built two dashboards, multiple reports and ADM DataFlow, a Python application for Excel-to-SQL Server processing. Brings 2.5 years of prior TAMM and SmartHub platform support experience.

---

## Resume Content (Single Source of Truth)

All portfolio content is stored in the typed module [`lib/resume-data.ts`](lib/resume-data.ts) and read by every component.

### Core Skills
- **Data & Analytics**: Data Analysis, Data Modeling, Data Management, Data Cleaning, Data Validation, Data Quality, ETL, Reporting, Dashboards, Data Visualization, Workflow Automation
- **Databases & Data Tools**: SQL Server, SQL Server Management Studio (SSMS), MongoDB, Microsoft Excel, Excel Automation, TAMM CRM
- **Programming Languages**: SQL, Python, JavaScript (ES6+), HTML5, CSS3, SCSS
- **Backend & Frameworks**: Streamlit, SQLAlchemy, Alembic, pyodbc, openpyxl, Node.js, Express.js, RESTful APIs
- **Frontend Development**: React.js, Material-UI, Tailwind CSS, Bootstrap, Responsive Layouts, UI Component Design
- **Engineering & AI Tools**: Git, GitHub, Claude Code, OpenAI Codex, OpenCode, Code Review, Debugging

### Professional Experience
- **Data Analyst** — Abu Dhabi Municipality, Abu Dhabi (*Jun 2026 - Present*)
  - Built two dashboards and multiple Excel and HTML reports covering CRM case and contact center performance data.
  - Process multiple reports and operational records every week, including data extracted from TAMM CRM.
  - Query, clean and validate datasets using SSMS, SQL and Excel to check accuracy and completeness before reporting.
  - Apply data modeling to structure municipal case data for SQL Server imports and reporting.
  - Collaborate with other departments as part of a team of about 10.
- **Technical Support - TAMM & SmartHub Platforms** — Abu Dhabi Municipality (*Jan 2024 - Jun 2026*)
  - Supported municipal service submissions across TAMM and SmartHub, helping users complete digital requests accurately.
  - Investigated platform issues and system errors and gave clear, step-by-step troubleshooting guidance.
  - Explained service requirements, procedures and platform workflows to users and stakeholders in a high-volume government digital services environment.

### Data Projects
- **ADM DataFlow** — *Data Processing, Automation & Reporting Application*
  - Stack: Python, Streamlit, SQL Server, SQLAlchemy, Alembic, pyodbc, openpyxl
  - Note: AI-assisted tools were used to support development.
  - Developed an application that imports Excel workbooks into SQL Server with validation, preview and reconciliation.
  - Implemented a 107-column CRM data contract with row-level change detection and duplicate prevention.
  - Modeled SQL Server data with SQLAlchemy and managed schema changes with Alembic migrations.
  - Delivered Excel exports, offline HTML performance reports and Arabic/English data processing.
- **ADM Case Reports** — *Bilingual CRM Dashboard & Excel Reporting Application*
  - Stack: Rust, SQLite, Svelte, TypeScript
  - Note: Built with AI coding assistants.
  - Built a local Arabic/English dashboard showing case trends, SLA status, case types, service areas and recurring cases.
  - Added a pre-save file check that shows new, updated and unchanged cases and flags data quality problems.
  - Generated filtered Excel reports with native charts in Arabic or English.

### Education
- **Bachelor of Internet Technology** — Zarqa University, Jordan (*Sep 2018 - Jul 2022*)
  - Ranked 1st in Cohort | GPA: 84.3 / 100

### Training
- **1 Million Prompters** — Dubai Future Foundation (*Jun 2026 - Jul 2026*) — [Certificate](https://omp.dub.ai/certificate/Y1qsEO1YuEvX?locale=en)
- **Full-Stack JavaScript Upskilling Program** — Aspire EPIC Academy (*Mar 2023 - Jul 2023*)
- **Web Development & Design Course (40 hours)** — EFE Jordan (*Feb 2023 - Mar 2023*)

### Languages
- **Arabic**: Native
- **English**: Intermediate

---

## Project Structure

```text
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AboutSection.tsx
│   ├── ContactSection.tsx
│   ├── DataNetworkScene.tsx
│   ├── EducationCertifications.tsx
│   ├── ExperienceSection.tsx
│   ├── FeaturedCaseStudy.tsx
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   ├── Navbar.tsx
│   ├── ResumeModal.tsx
│   ├── SkillsSection.tsx
│   ├── ThemeProvider.tsx
│   └── ThemeToggle.tsx
├── lib/
│   ├── resume-data.ts
│   └── utils.ts
├── public/
├── metadata.json
├── package.json
└── tsconfig.json
```

---

## Running Locally

```bash
npm install
npm run dev
npm run build
npm run lint
```
