export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  bulletPoints: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  honors: string;
  gpa: string;
}

export interface TrainingCertification {
  title: string;
  issuer: string;
  period: string;
  details: string;
  hasCredential: boolean;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: string[];
}

export const RESUME_DATA = {
  name: 'Hussam Odeh',
  primaryTitle: 'Data Analyst | Data Management Consultant | BI & Automation Specialist',
  shortTitle: 'Data Analyst & BI Specialist',
  location: 'Abu Dhabi, United Arab Emirates',
  phone: '+971 508318410',
  email: 'hussamfahmi.work@gmail.com',
  linkedin: 'https://linkedin.com/in/hussam-odeh',
  linkedinHandle: 'hussam-odeh',
  github: 'https://github.com/HussamOdeh12',
  githubHandle: 'HussamOdeh12',

  summary:
    'Data Analyst with experience supporting operational analysis, reporting, and data-quality workflows within Abu Dhabi Municipality. Skilled in Power BI, SQL Server Management Studio (SSMS), TAMM CRM, Microsoft Excel, SQL, and Python-based automation. Experienced in preparing, validating, analyzing, and reconciling operational datasets to support reliable reporting and clearer business visibility.',

  skillsCategories: [
    {
      category: 'Data & Analytics',
      description: 'Operational analysis, data quality checks, validation routines, and executive reporting',
      skills: [
        'Data Analysis',
        'Data Management',
        'Data Preparation',
        'Data Cleaning',
        'Data Validation',
        'Data Quality',
        'Reporting',
        'Data Visualization',
        'Workflow Automation',
      ],
    },
    {
      category: 'BI & Data Tools',
      description: 'Enterprise reporting platforms, relational databases, and municipal service records',
      skills: [
        'Power BI',
        'SQL Server',
        'SQL Server Management Studio (SSMS)',
        'Microsoft Excel',
        'TAMM CRM',
      ],
    },
    {
      category: 'Programming & Automation',
      description: 'Data processing pipelines, database integration, and automated workflow scripts',
      skills: [
        'Python',
        'SQL',
        'Streamlit',
        'SQLAlchemy',
        'pyodbc',
        'openpyxl',
      ],
    },
  ] as SkillCategory[],

  experiences: [
    {
      company: 'Abu Dhabi Municipality',
      role: 'Data Analyst',
      period: 'Jun 2026 - Present',
      location: 'Abu Dhabi, United Arab Emirates',
      summary:
        'Perform operational data analysis, quality validation, and reporting across municipal services, utilizing Power BI, SSMS, and Python automation to support reliable reporting and clearer business visibility.',
      bulletPoints: [
        'Perform operational data analysis and reporting across municipal services, using Power BI to develop interactive dashboards and visualize key service indicators.',
        'Query, inspect, filter, and validate operational datasets in SQL Server Management Studio (SSMS) to support data accuracy, completeness, and reporting reliability.',
        'Extract and analyze operational records from TAMM CRM to support recurring reporting requirements and operational visibility.',
        'Prepare, clean, and validate structured datasets using Microsoft Excel and SQL, applying consistent checks before reporting and analysis.',
        'Support data-quality checks and reconciliation workflows to improve consistency across operational data outputs and reporting deliverables.',
      ],
      technologies: [
        'Power BI',
        'SQL Server',
        'SSMS',
        'TAMM CRM',
        'Microsoft Excel',
        'SQL',
        'Python',
      ],
    },
    {
      company: 'Abu Dhabi Municipality',
      role: 'Technical Support - TAMM & SmartHub Platforms',
      period: 'Jan 2024 - Jun 2026',
      location: 'Abu Dhabi, United Arab Emirates',
      summary:
        'Supported municipal digital submissions, investigated system error codes, and explained platform workflows to users and stakeholders in a high-volume government digital-services environment.',
      bulletPoints: [
        'Supported municipal service submissions across TAMM and SmartHub, helping users complete digital requests accurately and successfully.',
        'Investigated platform issues and system errors, providing structured troubleshooting and clear step-by-step guidance.',
        'Explained service requirements, procedures, and platform workflows to users and stakeholders in a high-volume government digital-services environment.',
      ],
      technologies: [
        'TAMM CRM',
        'SmartHub Platform',
        'Platform Diagnostics',
        'Government Digital Services',
        'Stakeholder Guidance',
      ],
    },
  ] as Experience[],

  featuredProject: {
    id: 'adm-dataflow',
    title: 'ADM DataFlow',
    subtitle: 'Data Processing, Automation & Reporting Application',
    stack: [
      'Python',
      'Streamlit',
      'SQL Server',
      'SQLAlchemy',
      'pyodbc',
      'openpyxl',
    ],
    description:
      'An internal data application built with Python and Streamlit to support structured Excel processing, data validation, SQL Server workflows, reporting, and recurring data automation tasks.',
    bulletPoints: [
      'Developed an internal data application using Python and Streamlit to streamline structured Excel processing, data validation, SQL Server workflows, and reporting.',
      'Implemented bilingual Arabic/English header normalization, schema checks, duplicate prevention, and data-reconciliation logic to support reliable processing.',
      'Integrated SQL Server operations through SQLAlchemy and pyodbc to support CRM-related data workflows, workbook imports, and operational analysis.',
      'Built reusable processing and report-export components to reduce repetitive manual work and improve consistency across recurring data tasks.',
    ],
  },

  education: [
    {
      degree: 'Bachelor of Internet Technology',
      institution: 'Zarqa University',
      location: 'Zarqa, Jordan',
      period: 'Sep 2018 - Jul 2022',
      honors: 'Ranked 1st in Cohort',
      gpa: '84.3 / 100',
    },
  ] as EducationItem[],

  certifications: [
    {
      title: '1 Million Prompters',
      issuer: 'Dubai Future Foundation',
      period: 'Jun 2026 - Jul 2026',
      details:
        'Prompt engineering, AI-assisted productivity, automation, and applied AI workflows for data analysis.',
      hasCredential: true,
    },
  ] as TrainingCertification[],

  languages: [
    { language: 'Arabic', proficiency: 'Native / Mother tongue', level: 'Native' },
    { language: 'English', proficiency: 'Intermediate Level', level: 'Professional Working' },
  ],
};
