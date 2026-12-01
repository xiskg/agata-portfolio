export type SkillGroup = {
  category: string;
  items: string[];
};

export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  bullets: string[];
};

export type EducationEntry = {
  degree: string;
  school: string;
  period: string;
};

export type LanguageEntry = {
  name: string;
  level: string;
};

export type ResumeData = {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  summary: string[];
  summaryShort: string[];
  skills: SkillGroup[];
  experience: ExperienceEntry[];
  education: EducationEntry[];
  certifications: string[];
  languages: LanguageEntry[];
};

export const resume: ResumeData = {
  name: "Agata Domingues",
  title: "Backend Software Engineer",
  location: "Brazil",
  email: "agatadominguestech@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/agatadominguesfarias/",
  githubUrl: "https://github.com/htadmg",
  summary: [
    "Backend Software Engineer with 3+ years of experience building backend applications and API integrations for marketplace and B2B platforms.",
    "At Mercado Libre, develops Go services, REST APIs, SDKs, and event-driven data pipelines using message queues and Google BigQuery.",
    "Experienced in production operations, observability, and SQL performance tuning, including a ~25% reduction in average endpoint response times.",
    "Uses Claude for technical specifications, implementation, code review, and CI/CD workflows.",
  ],
  summaryShort: [
    "Backend Software Engineer, 3+ years building backend applications and API integrations for marketplace and B2B platforms.",
    "At Mercado Libre — Go services, REST APIs, SDKs, and event-driven data pipelines.",
  ],
  skills: [
    {
      category: "Languages & Frameworks",
      items: ["Go (Golang)", "Python", "Flask", "C# / .NET", "JavaScript", "SQL"],
    },
    {
      category: "Backend & Architecture",
      items: [
        "REST APIs",
        "SDK Development",
        "Microservices",
        "Distributed Systems",
        "Event-Driven Architecture & Message Queues",
        "Authentication & Authorization",
      ],
    },
    {
      category: "AI-Assisted Engineering",
      items: [
        "Claude-assisted development",
        "AI-augmented code review & CI/CD",
        "AI-assisted technical specifications (RFCs, PRDs)",
      ],
    },
    {
      category: "Cloud & Data",
      items: ["Google BigQuery", "Fury (internal PaaS)", "CI/CD", "Docker", "Observability & Monitoring"],
    },
    {
      category: "Databases",
      items: ["MySQL", "PostgreSQL", "SQL Server"],
    },
    {
      category: "Practices & Collaboration",
      items: [
        "Git & GitHub",
        "Unit & Integration Testing",
        "Code Review",
        "Agile / Scrum",
        "Bootstrap",
        "jQuery",
      ],
    },
  ],
  experience: [
    {
      company: "Mercado Libre",
      role: "Backend Software Developer",
      period: "11/2024 – Present",
      bullets: [
        "Develop and maintain Go backend services supporting high-throughput B2B marketplace operations.",
        "Design and integrate REST APIs and SDKs for internal teams and external partners, standardizing API contracts and improving developer experience.",
        "Build event-driven pipelines with message queues and Google BigQuery to process and analyze large-scale transactional data.",
        "Deploy and operate services on Fury, ensuring scalability, observability, and reliability in production.",
        "Optimize MySQL queries and data-access layers, reducing average endpoint response times by ~25%.",
        "Use Claude for technical specifications, implementation, code review, and CI/CD workflows; contribute to Agile planning and continuous delivery.",
      ],
    },
    {
      company: "Conecta Marketplaces",
      role: "Systems Analyst & Backend Developer",
      period: "05/2024 – 10/2024",
      bullets: [
        "Built a Python and Flask integration with the Mercado Libre API for billing, order search and tracking, and listing price consultation and updates.",
        "Implemented user login and authentication to strengthen platform security and usability.",
        "Automated listing maintenance and pricing workflows, contributing to a 10% increase in clients' daily revenue.",
      ],
    },
    {
      company: "Techmillen Consultoria e Projetos",
      role: "Systems Analyst & Developer",
      period: "06/2023 – 05/2024",
      bullets: [
        "Developed a salon management application in C# and .NET, with Bootstrap and jQuery, covering scheduling, clients, employees, and service catalogs.",
        "Reduced data-processing time by 15% through database improvements and SQL query optimization.",
      ],
    },
  ],
  education: [
    {
      degree: "Postgraduate Specialization in Computer Engineering",
      school: "UNINTER",
      period: "04/2026 – 12/2026 (in progress)",
    },
    {
      degree: "Associate Degree (CST) in Systems Analysis and Development",
      school: "UNINTER",
      period: "03/2023 – 10/2025 (completed)",
    },
  ],
  certifications: [
    "Mercado Libre API Integration",
    "C# (OOP, MVC, Windows Forms)",
    "Microsoft SQL Server 2022 (SQL Fundamentals, CRUD)",
    "Git & GitHub",
    "HTML & CSS (Accessibility, Mobile-First Development)",
  ],
  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "Professional Working Proficiency" },
    { name: "Spanish", level: "Intermediate" },
  ],
};
