import { BlogArticle, SkillCategory, ExperienceItem, Certification, OpenSourceProject } from "./types";

export const INTRO_HIGHLIGHTS = {
  name: "Rishu Shrivastava",
  title: "Data & AI Architect",
  location: "London, UK",
  experienceYears: "14+",
  bio: "Data & AI Architect with 14+ years of experience taking enterprise data and AI from idea to production. I lead Professional Services for EMEA at Pentaho, advise customers and executives on AI adoption, and build open-source infrastructure for AI agents.",
  currentStatus: "Happy to talk about applied AI and data architecture",
  linkedIn: "https://www.linkedin.com/in/rishushrivastava/",
  github: "https://github.com/rishuatgithub",
  blog: "https://tech-spaghetti.com",
  resume: "/Rishu_Shrivastava_Resume.pdf",
};

// Independent work. Keep every claim checkable in the linked public repository.
export const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
  {
    id: "langbraid",
    name: "LangBraid",
    tagline: "AI agents that pause, resume and explain themselves",
    description: "A Java framework for LLM agents that do real work. An agent can wait for a person to approve a tool call, survive a crash and continue in another process, without silently repeating side effects.",
    highlights: [
      "Every model call, tool call and approval is written to an append-only journal, so a run can be explained from its record.",
      "Tools declare their effect, and the rules for resuming a run follow from it.",
      "Works with Claude, OpenAI, Gemini, Ollama and Hugging Face, plus tools from MCP servers.",
      "Agents can be tested offline with scripted models and record-and-replay."
    ],
    technologies: ["Java 21", "MCP", "PostgreSQL", "OpenTelemetry", "Maven Central"],
    licence: "Apache 2.0",
    productUrl: "https://appsthatmatter.uk/langbraid/",
    codeUrl: "https://github.com/atmenterprise/langbraid"
  },
  {
    id: "koonj",
    name: "Koonj",
    tagline: "File catalog, archive and recall",
    description: "A self-hosted platform that catalogs files, archives cold data to cheaper storage and recalls it on demand from ordinary file managers. An MCP server gives AI assistants project-scoped access.",
    highlights: [],
    technologies: ["Java 21", "Spring Boot", "RabbitMQ", "PostgreSQL", "FUSE", "Keycloak", "React"],
    licence: "GPL 2.0",
    productUrl: "https://appsthatmatter.uk/koonj/",
    codeUrl: "https://github.com/atmenterprise/koonj"
  },
  {
    id: "storage-connectors",
    name: "Storage connectors",
    tagline: "17 connectors behind one small interface",
    description: "Installable Java connectors for S3, Azure, SharePoint, Databricks, HDFS, tape and more. Each ships as a signed bundle, runs in its own class loader and passes the same conformance kit.",
    highlights: [],
    technologies: ["Java 21", "SPI design", "Ed25519 signing", "Maven"],
    licence: "Apache 2.0",
    productUrl: "https://appsthatmatter.uk/storage-connectors/",
    codeUrl: "https://github.com/atmenterprise/storage-connectors"
  },
  {
    id: "openmarkdown",
    name: "OpenMarkdown",
    tagline: "A Markdown editor AI agents can work in",
    description: "A browser-based editor that Claude Code, Codex and Cursor can use through a local MCP server. Agent edits stay unsaved until a person has reviewed them.",
    highlights: [],
    technologies: ["React", "TypeScript", "MCP", "npm"],
    licence: "Apache 2.0",
    productUrl: "https://appsthatmatter.uk/openmarkdown/",
    codeUrl: "https://github.com/atmenterprise/openMarkdown"
  }
];

export const EXPERIENCE_HISTORY: ExperienceItem[] = [
  {
    id: "exp0",
    role: "Senior Solutions Architect",
    company: "Pentaho",
    team: "Product Innovation & Professional Services",
    location: "London, United Kingdom",
    period: "Jun 2026 – Present",
    bulletPoints: [
      "Lead the Professional Services team across EMEA as a senior forward deployed engineer and solutions architect, building custom AI and data solutions around specific customer needs.",
      "Architect complete data and AI landscapes for customers, working daily with sales and pre-sales and advising executives on AI roadmaps."
    ],
    technologies: ["Generative AI", "Agentic AI", "MCP", "Python", "Java", "Pentaho Data Integration", "Pentaho Data Catalog", "AWS"]
  },
  {
    id: "exp1",
    role: "Solutions Architect",
    company: "Hitachi Vantara",
    team: "Product Innovation & Professional Services",
    location: "London, United Kingdom",
    period: "Jul 2022 – Jun 2026",
    bulletPoints: [
      "Directed a $2M GenAI initiative with Hitachi Ltd (Japan). Designed, architected and coded GenAI plugins for Pentaho Data Integration in Java with LangChain4j, now used in sales, pre-sales and customer AI programmes.",
      "Cut migration effort by 60–70% on a customer project by designing and coding an agentic accelerator that converts Informatica mappings to Pentaho, using LangChain, LangGraph, RAG and MCP.",
      "Helped secure a renewal with a leading telecoms operator by designing its data governance framework and reporting layer.",
      "Designed and delivered Pentaho CDC (change data capture), built on Debezium. It is a lighthouse project now in Limited Availability with a services contract.",
      "Led three data stewards delivering GDPR compliance and PII detection for public and private sector clients across EMEA, preparing data for safe use in AI.",
      "Mentored a global team of data architects and set reusable data design and DevOps patterns."
    ],
    technologies: ["Generative AI", "LangChain", "LangChain4j", "LangGraph", "RAG", "MCP", "Python", "Java", "Pentaho Data Integration", "Pentaho Data Catalog", "Debezium", "AWS", "Snowflake", "Terraform", "Docker"]
  },
  {
    id: "exp2",
    role: "Solutions Architect & Project Manager (AI & Analytics)",
    company: "Cognizant",
    location: "United Kingdom & India",
    period: "Jan 2012 – Jul 2022",
    progression: "Programmer Analyst (2012–15), Associate – Projects (2015–18), Solutions Architect (2018–21), Project Manager (2022)",
    bulletPoints: [
      "Led a team of 20 delivering cloud and big data solutions, and ran the data governance and data quality board for a major pharmaceutical company in EMEA.",
      "Architected a serverless, event-driven analytics platform on AWS and Snowflake for a German pharmaceutical company, bringing ERP, sales and API data into live dashboards.",
      "Architected a regulatory trade settlements solution for a leading investment bank, using Spark, Hive, Impala and Confluent Kafka.",
      "Built Kubernetes microservices that parse emails and inter-bank messages with PyTorch transformer models.",
      "Improved dashboard query performance by up to 90% by refactoring data models, and shortened warehouse ingestion cycles by about 30% with reusable metadata components."
    ],
    technologies: ["AWS", "Snowflake", "Cloudera", "Kafka", "Spark", "Hive", "PyTorch", "Kubernetes", "Terraform", "Python", "Java", "SQL", "Pentaho Data Integration", "Tableau"]
  }
];

export const ENTERPRISE_PROJECTS = [
  {
    label: "AGENTIC AI · MIGRATION",
    name: "Agentic Migration Accelerator",
    description: "Agent workflows that convert Informatica mappings to Pentaho Data Integration, built with LangChain, LangGraph, RAG and MCP. Reduced migration effort by 60–70%.",
    company: "Hitachi Vantara"
  },
  {
    label: "CLOUD · ANALYTICS",
    name: "Serverless Analytics Ecosystem",
    description: "An event-driven analytics platform on AWS that brings ERP, sales and API data into real-time commercial dashboards for a pharmaceutical company.",
    company: "Cognizant"
  },
  {
    label: "AI · INNOVATION",
    name: "Language Translation Engine",
    description: "A deep learning prototype that translates code between programming languages. Won first prize in the Cognizant Global Innovation Challenge.",
    company: "Cognizant"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Applied AI & Software Engineering",
    iconName: "Code2",
    skills: [
      { name: "Agentic AI & MCP", featured: true, frequency: "Daily" },
      { name: "RAG & LLM orchestration (LangChain, LangGraph)", featured: true, frequency: "Daily" },
      { name: "Claude, OpenAI & Gemini", featured: true, frequency: "Daily" },
      { name: "Human approval & durable agent runs", featured: true, frequency: "Frequent" },
      { name: "Observability (OpenTelemetry)", featured: false, frequency: "Frequent" },
      { name: "Python (PyTorch / scikit-learn)", level: 95, featured: true, frequency: "Daily" },
      { name: "Java (Core, Spring)", level: 88, featured: true, frequency: "Daily" },
    ]
  },
  {
    title: "Enterprise Data Architecture & Cloud",
    iconName: "Database",
    skills: [
      { name: "AWS & Big Data Platforms", level: 95, featured: true, frequency: "Daily" },
      { name: "Snowflake & Amazon Athena", level: 93, featured: true, frequency: "Daily" },
      { name: "Streaming & CDC (Kafka / Kinesis / Debezium)", featured: true, frequency: "Frequent" },
      { name: "Data Governance (GDPR / PII)", level: 90, featured: true, frequency: "Frequent" },
      { name: "Pentaho Data Integration & Data Catalog", featured: true, frequency: "Daily" },
      { name: "SQL & data modelling", featured: false, frequency: "Daily" },
    ]
  },
  {
    title: "Advisory, Infrastructure & Delivery",
    iconName: "Cpu",
    skills: [
      { name: "Executive & pre-sales advisory", featured: true, frequency: "Daily" },
      { name: "Architecture assessments & AI roadmaps", featured: true, frequency: "Frequent" },
      { name: "Terraform (Infrastructure as Code)", level: 90, featured: true, frequency: "Daily" },
      { name: "Docker & Kubernetes", featured: true, frequency: "Frequent" },
      { name: "CI/CD (GitHub Actions, GitLab, Jenkins)", featured: false, frequency: "Frequent" },
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services (AWS)",
    year: "2021",
    color: "from-amber-500 to-orange-600"
  },
  {
    name: "Oracle Certified Professional, Java SE 6 Programmer",
    issuer: "Oracle Corporation",
    year: "2012",
    color: "from-blue-605 to-cyan-550"
  },
  {
    name: "Cognizant Certified Pentaho Developer",
    issuer: "Cognizant Technology Solutions",
    year: "2015",
    color: "from-sky-700 to-indigo-650"
  },
  {
    name: "Cloud Architecture with Google Cloud Specialisation (course certificate)",
    issuer: "Coursera / Google Cloud",
    year: "2020",
    color: "from-blue-500 to-slate-600"
  },
  {
    name: "Machine Learning (course certificate)",
    issuer: "Stanford University",
    year: "2019",
    color: "from-red-650 to-rose-500"
  },
  {
    name: "Natural Language Processing Specialisation (course certificate)",
    issuer: "DeepLearning.AI / Coursera",
    year: "2020",
    color: "from-teal-500 to-emerald-600"
  },
  {
    name: "PCEP – Certified Entry-Level Python Programmer",
    issuer: "Python Institute",
    year: "2021",
    color: "from-yellow-500 to-blue-500"
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "openmarkdown",
    title: "Introducing OpenMarkdown: the Markdown editor your AI agent can work in",
    url: "https://appsthatmatter.uk/blog/introducing-openmarkdown/",
    publishDate: "2026-12-02",
    readingTime: "",
    category: "AI Agents",
    summary: "How coding agents can edit a document through MCP while a person reviews every change.",
    tags: ["AI agents", "MCP", "Open source"]
  },
  {
    id: "koonj",
    title: "Introducing Koonj: know your data, archive cold files, and bring them back",
    url: "https://appsthatmatter.uk/blog/introducing-koonj/",
    publishDate: "2026-12-08",
    readingTime: "",
    category: "Data Platforms",
    summary: "An open-source data catalog and tiered storage archival platform.",
    tags: ["Open source", "Data management", "Storage"]
  },
  {
    id: "xai",
    title: "Demystifying the black box: a hands-on guide to explainable AI",
    url: "https://tech-spaghetti.com/2026/06/09/demystifying-the-black-box-a-hands-on-guide-to-explainable-ai-xai/",
    publishDate: "2026-06-09",
    readingTime: "",
    category: "Responsible AI",
    summary: "Three ways to explain an XGBoost classifier: permutation importance, partial dependence and SHAP.",
    tags: ["Explainable AI", "Responsible AI", "Python"]
  },
  {
    id: "infra",
    title: "Designing AI infrastructure for the modern enterprise",
    url: "https://tech-spaghetti.com/2025/08/26/designing-ai-infrastructure-for-the-modern-enterprise/",
    publishDate: "2025-08-26",
    readingTime: "",
    category: "AI Architecture",
    summary: "The hardware, data pipelines, networking and processes behind production AI.",
    tags: ["AI infrastructure", "Architecture", "MLOps"]
  },
  {
    id: "blog1",
    title: "GenAI Plugin Suite: Unlocking the Power of Pentaho Data Integration with GenAI",
    url: "https://pentaho.com/insights/blogs/genai-plugin-suite-unlocking-the-power-of-pentaho-data-integration-with-genai/",
    publishDate: "2023-11-14",
    readingTime: "12 min read",
    category: "AI Integration",
    summary: "An introduction to the Pentaho GenAI Plugin Suite and its use in connecting enterprise data integration workflows with large language models.",
    tags: ["Generative AI", "Pentaho", "Data Engineering", "Enterprise AI"],
    coverImage: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "blog2",
    title: "Topic Modelling: Latent Dirichlet Allocation, an Introduction",
    url: "https://anotherreeshu.wordpress.com/2020/06/11/topic-modelling-latent-dirichlet-allocation-an-introduction/",
    publishDate: "2020-06-11",
    readingTime: "8 min read",
    category: "Data Science",
    summary: "Discover abstract thematic patterns in vast unstructured corpora. Features a detailed conceptual breakdown of the Dirichlet distribution, statistical intuition, and Python Scikit-Learn LDA walkthroughs with visualization tools.",
    tags: ["LDA", "Topic Modelling", "Python", "NLP", "Machine Learning"],
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "blog4",
    title: "Cloud Adoption CAN be bad for you … if not done right",
    url: "https://anotherreeshu.wordpress.com/2020/01/19/cloud-adoption-can-be-bad-for-you-if-not-done-right/",
    publishDate: "2020-01-19",
    readingTime: "5 min read",
    category: "Cloud Strategy",
    summary: "A reality check on cloud migrations. Analyzes typical corporate fallacies (lift-and-shift traps, blind vendor lock-in, dynamic bill expansion), and presents architectural frameworks for successful multi-cloud governance.",
    tags: ["Cloud Strategy", "Cloud Adoption", "Enterprise Architecture", "FinOps"],
    coverImage: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=600"
  }
];

export const RECRUITER_ROLES = [
  {
    id: "role_etl",
    name: "Enterprise Data/ETL Architect",
    skillsNeeded: ["Pentaho Data Integration", "Pentaho Data Catalog", "AWS & Big Data Platforms", "Snowflake & Amazon Athena", "Data Governance (GDPR / PII)", "Streaming & Messaging (Kafka / Kinesis / SQS)"],
    experienceMatch: "exp1",
    justification: "Rishu leads Data and AI architecture strategy across EMEA at Pentaho and has designed scalable enterprise data solutions supporting critical business processes for global enterprise clients."
  },
  {
    id: "role_aiml",
    name: "AI & Product Innovation Lead",
    skillsNeeded: ["GenAI & Agentic AI Systems", "Python (PyTorch / scikit-learn)", "RAG & LLM Orchestration Tools", "Java (Core, Spring, PDI Plugins)"],
    experienceMatch: "exp1",
    justification: "Rishu directed Hitachi's $2M GenAI product initiative, published an introduction to topic modelling with LDA, and deployed automated migration accelerators using agentic intelligence."
  },
  {
    id: "role_cloud",
    name: "Cloud & DevOps Architect",
    skillsNeeded: ["AWS & Big Data Platforms", "Terraform (Infrastructure as Code)", "Docker & Kubernetes Orchestration", "CI/CD (GitLab, Jenkins, Actions)"],
    experienceMatch: "exp2",
    justification: "Earned the AWS Solutions Architect credential in 2021 and has designed serverless ETL stacks and DevOps architectures using Athena, Lambda, Glue, DynamoDB, and GitLab CI/CD."
  }
];

export const SANDBOX_NODES = {
  sources: [
    { id: "src_sql", name: "Transactional RDS (SQL)", desc: "Relational client logs, updated hourly." },
    { id: "src_s3", name: "Amazon S3 Data Lake", desc: "Unstructured PDFs, reports, and text logs." }
  ],
  transforms: [
    { id: "tf_clean", name: "Schema Mapping & Transform", desc: "Data Cleansing, Star Schema Mapping, Data Integration." },
    { id: "tf_ai", name: "GenAI NLP Extraction & Cleansing", desc: "Extract metadata, translate, calculate vector embeddings." }
  ],
  destinations: [
    { id: "dest_snowflake", name: "Snowflake Analytic Warehouse", desc: "Highly structured analytics, multi-tenant schemas." },
    { id: "dest_dashboard", name: "Real-time Power BI / Dashboards", desc: "Live business intelligence and reports." }
  ]
};
