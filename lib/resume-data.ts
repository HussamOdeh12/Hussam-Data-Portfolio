export interface SkillCategory {
  category: string;
  badge: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bulletPoints: string[];
  technologies: string[];
}

export interface PipelineStage {
  stageLabel: string;
  title: string;
  tag: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  stack: string[];
  note: string;
  bulletPoints: string[];
  pipelineLabel: string;
  pipelineStages: PipelineStage[];
  pipelineFooter: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  honors: string;
  gpa: string;
}

export interface TrainingItem {
  title: string;
  issuer: string;
  period: string;
  certificateUrl?: string;
  certificateLabel?: string;
}

export interface LanguageItem {
  language: string;
  level: string;
}

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface AboutPillar {
  title: string;
  context: string;
  description: string;
}

export interface WorkflowStep {
  title: string;
  description: string;
}

export interface ResumeData {
  name: string;
  initials: string;
  headline: string;
  brandSubtitle: string;
  currentOrganization: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  linkedinHandle: string;
  github: string;
  githubHandle: string;
  resumePdfUrl: string;
  summary: string;
  metadata: {
    title: string;
    description: string;
    keywords: string[];
  };
  navItems: NavItem[];
  hero: {
    ctaExperience: string;
    ctaProjects: string;
    ctaResume: string;
    ctaContact: string;
    visualHeader: string;
    visualBadge: string;
    visualSubtitle: string;
    visualHint: string;
    fallbackTitle: string;
    fallbackDescription: string;
  };
  about: {
    badge: string;
    title: string;
    subtitle: string;
    narrativeTitle: string;
    narrativeExtra: string;
    focusTitle: string;
    focusParagraphs: string[];
    pillarsHeading: string;
    pillars: AboutPillar[];
    highlights: Array<{ value: string; label: string }>;
  };
  sections: {
    experience: {
      badge: string;
      title: string;
      subtitle: string;
      currentBadge: string;
      deliverablesLabel: string;
      toolsLabel: string;
    };
    skills: {
      badge: string;
      title: string;
      subtitle: string;
      workflowTitle: string;
      workflowContext: string;
      workflowSteps: WorkflowStep[];
    };
    projects: {
      badge: string;
      title: string;
      subtitle: string;
      capabilitiesLabel: string;
      stackLabel: string;
    };
    education: {
      badge: string;
      title: string;
      subtitle: string;
      universityHeading: string;
      gpaLabel: string;
      languagesHeading: string;
      trainingHeading: string;
    };
    contact: {
      badge: string;
      title: string;
      subtitle: string;
      detailsHeading: string;
      resumeButton: string;
      formHeading: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      defaultMailSubject: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      submittedMessage: string;
    };
    footer: {
      label: string;
      backToTop: string;
    };
  };
  skillsCategories: SkillCategory[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  training: TrainingItem[];
  languages: LanguageItem[];
}

export const RESUME_DATA: ResumeData = {
  name: 'Hussam Odeh',
  initials: 'HO',
  headline: 'Data Analyst | SQL, Data Modeling & Python Automation',
  brandSubtitle: 'Data Analyst',
  currentOrganization: 'Abu Dhabi Municipality',
  location: 'Abu Dhabi, United Arab Emirates',
  phone: '+971 50 831 8410',
  email: 'hussamfahmi.work@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hussam-odeh/',
  linkedinHandle: 'hussam-odeh',
  github: 'https://github.com/HussamOdeh12',
  githubHandle: 'HussamOdeh12',
  resumePdfUrl: '/Hussam_Odeh_Data_Analyst_Resume_2026.pdf',

  summary:
    'Data Analyst at Abu Dhabi Municipality using SQL Server, SQL, Excel and Python to model, validate and report on municipal service data. Built two dashboards, multiple reports and ADM DataFlow, a Python application for Excel-to-SQL Server processing. Brings 2.5 years of prior TAMM and SmartHub platform support experience.',

  metadata: {
    title: 'Hussam Odeh | Data Analyst',
    description:
      'Data Analyst in Abu Dhabi working with SQL Server, data modeling, ETL and Python automation.',
    keywords: [
      'Hussam Odeh',
      'Data Analyst',
      'SQL',
      'SQL Server',
      'Data Modeling',
      'Python Automation',
      'Excel',
      'TAMM CRM',
      'Abu Dhabi',
      'ADM DataFlow',
      'ADM Case Reports',
    ],
  },

  navItems: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#featured-project', id: 'featured-project' },
    { label: 'Education', href: '#education', id: 'education' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],

  hero: {
    ctaExperience: 'View Experience',
    ctaProjects: 'View Data Projects',
    ctaResume: 'Download Resume',
    ctaContact: 'Contact Me',
    visualHeader: 'SQL, Data Modeling & Automation',
    visualBadge: 'Interactive',
    visualSubtitle: 'Interactive Data Mesh',
    visualHint: 'Drag to rotate',
    fallbackTitle: 'SQL, Data Modeling & Automation',
    fallbackDescription:
      'SQL Server, SQL, Excel, Python and municipal service data workflows.',
  },

  about: {
    badge: 'ABOUT ME',
    title: 'Data Analysis, Modeling & Automation',
    subtitle:
      'Modeling, validating and reporting on municipal service data at Abu Dhabi Municipality.',
    narrativeTitle: 'Data Analyst at Abu Dhabi Municipality',
    narrativeExtra:
      'Prior to moving into the Data Analyst role, I spent 2.5 years supporting municipal service submissions across TAMM and SmartHub platforms, investigating platform issues and system errors, and explaining workflows to users and stakeholders in a high-volume government digital services environment.',
    focusTitle: 'Data Projects & Workflow Automation',
    focusParagraphs: [
      'In my current role, I collaborate with other departments as part of a team of about 10, processing multiple reports and operational records every week including data extracted from TAMM CRM.',
      'I also built ADM DataFlow (Python, Streamlit, SQL Server, SQLAlchemy, Alembic, pyodbc, openpyxl) and ADM Case Reports (Rust, SQLite, Svelte, TypeScript) with AI-assisted tools to support Excel-to-SQL Server processing, validation and bilingual Arabic/English reporting.',
    ],
    pillarsHeading: 'Core Work Areas',
    pillars: [
      {
        context: 'Dashboards & Reporting',
        title: 'CRM Case & Contact Center Reporting',
        description:
          'Built two dashboards and multiple Excel and HTML reports covering CRM case and contact center performance data.',
      },
      {
        context: 'SQL Server & SSMS',
        title: 'Querying, Cleaning & Validation',
        description:
          'Query, clean and validate datasets using SSMS, SQL and Excel to check accuracy and completeness before reporting.',
      },
      {
        context: 'Data Modeling',
        title: 'Structured Municipal Case Data',
        description:
          'Apply data modeling to structure municipal case data for SQL Server imports and reporting.',
      },
      {
        context: 'Python Automation',
        title: 'Excel-to-SQL Server Processing',
        description:
          'Developed ADM DataFlow with validation, preview, reconciliation, row-level change detection and duplicate prevention.',
      },
    ],
    highlights: [
      {
        value: '2.5 Years',
        label: 'Prior TAMM & SmartHub Platform Support',
      },
      {
        value: 'Ranked 1st',
        label: 'In Cohort — Zarqa University (GPA: 84.3 / 100)',
      },
    ],
  },

  sections: {
    experience: {
      badge: 'PROFESSIONAL EXPERIENCE',
      title: 'Abu Dhabi Municipality',
      subtitle:
        'Data analysis, reporting and prior TAMM and SmartHub platform support.',
      currentBadge: 'Current Role',
      deliverablesLabel: 'Responsibilities & Work',
      toolsLabel: 'Tools & Platforms:',
    },
    skills: {
      badge: 'CORE SKILLS',
      title: 'Technical & Data Skills',
      subtitle:
        'Data analysis, databases, programming languages, frameworks, frontend development and engineering tools.',
      workflowTitle: 'Data Workflow',
      workflowContext: 'Abu Dhabi Municipality',
      workflowSteps: [
        {
          title: '01. Extract & Process',
          description:
            'Process multiple reports and operational records every week, including data extracted from TAMM CRM.',
        },
        {
          title: '02. Validate & Model',
          description:
            'Query, clean and validate datasets using SSMS, SQL and Excel, and apply data modeling for SQL Server imports.',
        },
        {
          title: '03. Dashboards & Reports',
          description:
            'Deliver dashboards and Excel and HTML reports covering CRM case and contact center performance data.',
        },
      ],
    },
    projects: {
      badge: 'DATA PROJECTS',
      title: 'Data Processing & Reporting Applications',
      subtitle:
        'ADM DataFlow and ADM Case Reports.',
      capabilitiesLabel: 'Key Features',
      stackLabel: 'Stack:',
    },
    education: {
      badge: 'EDUCATION & TRAINING',
      title: 'Education, Training & Languages',
      subtitle:
        'Bachelor of Internet Technology, completed training programs and language proficiency.',
      universityHeading: 'Education',
      gpaLabel: 'GPA:',
      languagesHeading: 'Languages',
      trainingHeading: 'Training',
    },
    contact: {
      badge: 'GET IN TOUCH',
      title: 'Contact',
      subtitle:
        'Reach out directly using the details below or send a message.',
      detailsHeading: 'Contact Details',
      resumeButton: 'View & Download Resume',
      formHeading: 'Send Direct Message',
      nameLabel: 'Your Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Your Email',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Data Analyst Opportunity',
      defaultMailSubject: 'Data Analyst Inquiry',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message here...',
      submitButton: 'Send Message',
      submittedMessage: 'Email client opened with pre-filled message.',
    },
    footer: {
      label: 'Hussam Odeh • Data Analyst',
      backToTop: 'Back to top',
    },
  },

  skillsCategories: [
    {
      category: 'Data & Analytics',
      badge: 'Core Skills',
      skills: [
        'Data Analysis',
        'Data Modeling',
        'Data Management',
        'Data Cleaning',
        'Data Validation',
        'Data Quality',
        'ETL',
        'Reporting',
        'Dashboards',
        'Data Visualization',
        'Workflow Automation',
      ],
    },
    {
      category: 'Databases & Data Tools',
      badge: 'Databases & Tools',
      skills: [
        'SQL Server',
        'SQL Server Management Studio (SSMS)',
        'MongoDB',
        'Microsoft Excel',
        'Excel Automation',
        'TAMM CRM',
      ],
    },
    {
      category: 'Programming Languages',
      badge: 'Languages',
      skills: ['SQL', 'Python', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SCSS'],
    },
    {
      category: 'Backend & Frameworks',
      badge: 'Frameworks & Libraries',
      skills: [
        'Streamlit',
        'SQLAlchemy',
        'Alembic',
        'pyodbc',
        'openpyxl',
        'Node.js',
        'Express.js',
        'RESTful APIs',
      ],
    },
    {
      category: 'Frontend Development',
      badge: 'UI & Styling',
      skills: [
        'React.js',
        'Material-UI',
        'Tailwind CSS',
        'Bootstrap',
        'Responsive Layouts',
        'UI Component Design',
      ],
    },
    {
      category: 'Engineering & AI Tools',
      badge: 'Tooling',
      skills: [
        'Git',
        'GitHub',
        'Claude Code',
        'OpenAI Codex',
        'OpenCode',
        'Code Review',
        'Debugging',
      ],
    },
  ],

  experiences: [
    {
      company: 'Abu Dhabi Municipality',
      role: 'Data Analyst',
      period: 'Jun 2026 - Present',
      location: 'Abu Dhabi',
      bulletPoints: [
        'Built two dashboards and multiple Excel and HTML reports covering CRM case and contact center performance data.',
        'Process multiple reports and operational records every week, including data extracted from TAMM CRM.',
        'Query, clean and validate datasets using SSMS, SQL and Excel to check accuracy and completeness before reporting.',
        'Apply data modeling to structure municipal case data for SQL Server imports and reporting.',
        'Collaborate with other departments as part of a team of about 10.',
      ],
      technologies: [
        'SQL Server',
        'SSMS',
        'SQL',
        'Microsoft Excel',
        'TAMM CRM',
      ],
    },
    {
      company: 'Abu Dhabi Municipality',
      role: 'Technical Support - TAMM & SmartHub Platforms',
      period: 'Jan 2024 - Jun 2026',
      location: 'Abu Dhabi',
      bulletPoints: [
        'Supported municipal service submissions across TAMM and SmartHub, helping users complete digital requests accurately.',
        'Investigated platform issues and system errors and gave clear, step-by-step troubleshooting guidance.',
        'Explained service requirements, procedures and platform workflows to users and stakeholders in a high-volume government digital services environment.',
      ],
      technologies: ['TAMM', 'SmartHub'],
    },
  ],

  projects: [
    {
      id: 'adm-dataflow',
      title: 'ADM DataFlow',
      subtitle: 'Data Processing, Automation & Reporting Application',
      stack: [
        'Python',
        'Streamlit',
        'SQL Server',
        'SQLAlchemy',
        'Alembic',
        'pyodbc',
        'openpyxl',
      ],
      note: 'AI-assisted tools were used to support development.',
      bulletPoints: [
        'Developed an application that imports Excel workbooks into SQL Server with validation, preview and reconciliation.',
        'Implemented a 107-column CRM data contract with row-level change detection and duplicate prevention.',
        'Modeled SQL Server data with SQLAlchemy and managed schema changes with Alembic migrations.',
        'Delivered Excel exports, offline HTML performance reports and Arabic/English data processing.',
      ],
      pipelineLabel: 'Excel-to-SQL Server Workflow',
      pipelineStages: [
        {
          stageLabel: 'Stage 01',
          title: 'Excel Workbooks',
          tag: 'Validation & Preview',
        },
        {
          stageLabel: 'Stage 02',
          title: '107-Column CRM Contract',
          tag: 'Change Detection',
        },
        {
          stageLabel: 'Stage 03',
          title: 'SQL Server & Reports',
          tag: 'Excel & HTML',
        },
      ],
      pipelineFooter: 'SQLAlchemy models, Alembic migrations and Arabic/English processing',
    },
    {
      id: 'adm-case-reports',
      title: 'ADM Case Reports',
      subtitle: 'Bilingual CRM Dashboard & Excel Reporting Application',
      stack: ['Rust', 'SQLite', 'Svelte', 'TypeScript'],
      note: 'Built with AI coding assistants.',
      bulletPoints: [
        'Built a local Arabic/English dashboard showing case trends, SLA status, case types, service areas and recurring cases.',
        'Added a pre-save file check that shows new, updated and unchanged cases and flags data quality problems.',
        'Generated filtered Excel reports with native charts in Arabic or English.',
      ],
      pipelineLabel: 'Local Reporting Workflow',
      pipelineStages: [
        {
          stageLabel: 'Stage 01',
          title: 'Pre-Save File Check',
          tag: 'Quality Flags',
        },
        {
          stageLabel: 'Stage 02',
          title: 'Local Dashboard',
          tag: 'Arabic / English',
        },
        {
          stageLabel: 'Stage 03',
          title: 'Filtered Excel Reports',
          tag: 'Native Charts',
        },
      ],
      pipelineFooter: 'Case trends, SLA status, case types, service areas and recurring cases',
    },
  ],

  education: [
    {
      degree: 'Bachelor of Internet Technology',
      institution: 'Zarqa University',
      location: 'Jordan',
      period: 'Sep 2018 - Jul 2022',
      honors: 'Ranked 1st in Cohort',
      gpa: '84.3 / 100',
    },
  ],

  training: [
    {
      title: '1 Million Prompters',
      issuer: 'Dubai Future Foundation',
      period: 'Jun 2026 - Jul 2026',
      certificateUrl: 'https://omp.dub.ai/certificate/Y1qsEO1YuEvX?locale=en',
      certificateLabel: 'Certificate',
    },
    {
      title: 'Full-Stack JavaScript Upskilling Program',
      issuer: 'Aspire EPIC Academy',
      period: 'Mar 2023 - Jul 2023',
      certificateUrl: '/assets/aistudio/Hussam_Aspire_ae408375.pdf',
      certificateLabel: 'Certificate',
    },
    {
      title: 'Web Development & Design Course (40 hours)',
      issuer: 'EFE Jordan',
      period: 'Feb 2023 - Mar 2023',
      certificateUrl: '/assets/aistudio/EFE_Jordan_4e7a9ddc.pdf',
      certificateLabel: 'Certificate',
    },
  ],

  languages: [
    { language: 'Arabic', level: 'Native' },
    { language: 'English', level: 'Intermediate' },
  ],
};
