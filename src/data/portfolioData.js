export const personalInfo = {
  name: "Velmurugan Selvan",
  title: "Senior Software Engineer",
  tagline: "High-Throughput Microservices & Event-Driven Systems (15+ Years Experience)",
  summary: "Senior Software Engineer with over 15 years of experience specializing in highly scalable backend systems, cloud infrastructure (AWS, GCP, PCF), and enterprise API governance. Proven track record designing and deploying distributed microservices using Java 21, Spring Boot, and Event-Driven Architecture (Kafka / AWS MSK). Spearheaded major enterprise policy migrations from Spectral to Open Policy Agent (OPA), built widely adopted developer skills at JPMorgan Chase, authored Architectural Decision Records (ADRs) and collaborated on PRDs, executed Blue-Green zero-downtime deployments, and delivered high-throughput streaming and transaction systems across Capital One, The Home Depot, and Ford Motors.",
  location: "Wilmington, DE, USA",
  email: "svelmurugansuresh@gmail.com",
  phone: "+1 (302) 679-4571",
  github: "https://github.com/velmuruganselvan",
  githubUsername: "velmuruganselvan",
  linkedin: "https://linkedin.com/in/velmuruganselvan/",
  linkedinUsername: "velmuruganselvan",
  portfolio: "https://velmuruganselvan.github.io",
  status: "Actively seeking Senior / Staff / Lead Software Engineer & Engineering Management roles",
  geographicTracks: [
    {
      region: "United States Opportunities",
      details: "Open nationwide (remote-first preferred) for Senior, Staff, and Lead engineering roles with standard H-1B transfer sponsorship."
    },
    {
      region: "International Relocation (Europe & UK)",
      details: "Open to international relocation with work visa sponsorship across Germany, Ireland, Netherlands, UK, Switzerland, and Sweden."
    }
  ]
};

export const metrics = [
  {
    label: "Years of Engineering Experience",
    value: "15+",
    sub: "Enterprise Java & Cloud Architecture"
  },
  {
    label: "Tier-1 Enterprise Systems",
    value: "4+",
    sub: "JPMorgan Chase, Capital One, Home Depot, Ford"
  },
  {
    label: "Spectral-to-OPA Policy Migration",
    value: "100%",
    sub: "Full Enterprise Rego Migration"
  },
  {
    label: "Splunk Certified Specialist",
    value: "2x",
    sub: "Certified Admin & Power User"
  }
];

export const caseStudies = [
  {
    id: "jpmc-api-governance",
    company: "JPMorgan Chase & Co. (JPMC)",
    role: "Senior Software Engineer",
    period: "Oct 2022 – Present",
    title: "Enterprise API Governance: Spectral-to-OPA Migration, ADR/PRD & Platform Skills",
    category: "Distributed Systems & Governance",
    featured: true,
    overview: "Spearheaded the major enterprise migration from Spectral linting to Open Policy Agent (OPA), converting 100% of existing compliance policies into declarative OPA/Rego rules, while authoring Architectural Decision Records (ADRs), partnering on PRDs with Product and Principal Engineers, implementing Blue-Green zero-downtime deployments, deploying full-stack observability (Dynatrace, Grafana, Prometheus, Splunk), and creating custom developer skills widely adopted across JPMC engineering squads.",
    challenge: "Legacy Spectral linting rules suffered from fragmentation and performance bottlenecks, while scaling multi-squad microservices required rigorous architectural alignment (ADRs/PRDs), zero-downtime Blue-Green deployments, end-to-end telemetry, and robust contract/E2E testing suites.",
    solution: "Engineered automated policy enforcement pipelines by converting 100% of existing policies into unified OPA Rego policies. Authored ADRs and collaborated on PRDs with Product Managers, Principal Engineers, and Engineering Managers to drive technical priorities. Architected low-latency microservices with Java 21 and Spring Boot inside Kubernetes, decoupled banking transactions using Apache Kafka and AWS MSK, executed automated Blue-Green zero-downtime deployments, established contract and E2E testing pipelines, and deployed enterprise observability across Dynatrace, Grafana, Prometheus, and Splunk for proactive SLI/SLO tracking.",
    impact: [
      "Successfully migrated 100% of legacy Spectral rules into standardized, high-performance OPA Rego policies",
      "Authored Architectural Decision Records (ADRs) and collaborated on PRDs with Product and Principal Engineers",
      "Executed automated Blue-Green zero-downtime deployment strategies across Kubernetes clusters",
      "Instituted comprehensive Contract, End-to-End (E2E), and Acceptance testing pipelines guaranteeing backwards compatibility",
      "Engineered full-stack telemetry and real-time operational alerting using Dynatrace, Grafana, Prometheus, and Splunk",
      "Created custom CCB developer skills widely adopted and utilized across JPMorgan Chase teams",
      "Decoupled monolithic banking workflows into resilient, event-driven microservices on AWS MSK with junior engineer mentorship"
    ],
    tech: ["Java 21", "Spring Boot", "OPA (Rego)", "Spectral Migration", "Blue-Green Deployments", "ADR / PRD Governance", "Contract & E2E Testing", "Apache Kafka", "AWS MSK", "Dynatrace", "Grafana", "Prometheus", "Splunk"]
  },
  {
    id: "home-depot-coupon-engine",
    company: "The Home Depot (via ATOS)",
    role: "Consultant / Backend Architect",
    period: "Aug 2021 – Oct 2022",
    title: "High-Throughput Retail Coupon & Transactions Engine (Java 17)",
    category: "High-Volume Retail APIs",
    featured: true,
    overview: "Architected high-availability backend API services and integration frameworks using Java 17, Spring Boot, PostgreSQL, and Apache Cassandra, processing high-volume retail coupon and promotion transactions for millions of retail customers with zero-downtime Blue-Green deployments across peak seasonal sales.",
    challenge: "Handling massive concurrent traffic spikes during promotional campaigns, Black Friday events, and seasonal sales rushes without latency degradation, database contention, or cart checkout failures across e-commerce and in-store POS integrations.",
    solution: "Engineered a resilient multi-tier microservices platform using Java 17 and Spring Boot on Google Kubernetes Engine (GKE). Decoupled coupon lookup and redemption pathways using Apache Cassandra for sub-millisecond distributed caching, backed by PostgreSQL for transactional integrity. Implemented automated Blue-Green deployment pipelines with Jenkins and Spinnaker to achieve zero-downtime production rollouts. Built comprehensive testing suites encompassing Contract, Component, and Acceptance testing to validate API contracts with upstream cart and POS systems, while embedding circuit breakers and resilient connection pooling.",
    impact: [
      "Processed millions of peak coupon and promotional transactions with sub-50ms p99 response times on Java 17",
      "Achieved 100% zero-downtime Blue-Green deployments on GKE via automated Jenkins and Spinnaker delivery pipelines",
      "Constructed rigorous Contract, Component, and Acceptance testing suites guaranteeing backwards compatibility with cart & POS APIs",
      "Eliminated transaction latency bottlenecks during seasonal promotional rushes utilizing Apache Cassandra distributed caching",
      "Architected resilient circuit breaking (Resilience4j) and connection pooling preventing downstream database starvation",
      "Maintained 99.99% service availability during peak Black Friday retail events with seamless operational scaling",
      "Standardized multi-environment Docker and Kubernetes deployment templates accelerating sprint rollout velocity"
    ],
    tech: ["Java 17", "Spring Boot", "Apache Cassandra", "PostgreSQL", "Google Kubernetes Engine (GKE)", "Docker", "Jenkins", "Spinnaker", "Blue-Green Deployments", "Contract Testing", "Component Testing", "Acceptance Testing"]
  },
  {
    id: "capital-one-data-ingest",
    company: "Capital One (via ERP Smartlabs)",
    role: "Senior Consultant",
    period: "Mar 2020 – Aug 2021",
    title: "Big Data Processing, Spark/Scala & Cloud Ingestion Framework",
    category: "Cloud Data Engineering",
    featured: true,
    overview: "Collaborated with enterprise architects to build cloud-based retail data ingest and processing frameworks on AWS, utilizing Apache Spark and Scala for high-volume analytical workloads alongside AWS Lambda serverless pipelines.",
    challenge: "Ingesting and analyzing heterogeneous high-throughput transaction batches and streaming feeds from disparate retail banking touchpoints with strict data integrity constraints.",
    solution: "Engineered robust batch and streaming ingest pipelines utilizing Apache Spark, Scala, Apache NiFi, Kylo data management, Java 11, and Spring Boot, deploying AWS Lambda functions for event-driven serverless tasks and centralized Splunk audit logging.",
    impact: [
      "Streamlined multi-source retail ingest pipelines with Apache Spark and Scala, eliminating legacy batch delay backlogs",
      "Deployed event-driven AWS Lambda serverless functions to process asynchronous transactional triggers",
      "Standardized end-to-end data lineage and enterprise compliance tracking using Kylo and Splunk",
      "Established scalable AWS infrastructure supporting high-volume analytical queries"
    ],
    tech: ["Java 11", "Scala", "Apache Spark", "Spring Boot", "AWS", "AWS Lambda", "Apache NiFi", "Kylo", "Splunk Logging"]
  },
  {
    id: "ford-motors-collaboration",
    company: "Ford Motors (via Tech Mahindra)",
    role: "Product Lead",
    period: "Jul 2017 – Feb 2020",
    title: "Enterprise Collaboration Chat Bots & Automation Platform",
    category: "Technical Leadership & Automation",
    featured: false,
    overview: "Led multi-functional engineering teams creating multiple enterprise chat bots and operational automation tools tailored to specific business needs on Pivotal Cloud Foundry (PCF).",
    challenge: "Fragmented cross-departmental operations and manual status handoffs across geographically dispersed automotive engineering teams.",
    solution: "Designed and launched multiple business-tailored enterprise chat bots and compliance utilities backed by Java 11, Spring Boot microservices, and PCF cloud architecture.",
    impact: [
      "Delivered multiple business-specific chat bots that automated status lookups and operational compliance",
      "Mentored and guided multi-functional engineering squads across sprint lifecycles",
      "Automated operational compliance verification, saving hundreds of engineering hours annually",
      "Demonstrated reliable zero-downtime platform scaling across PCF enterprise clusters"
    ],
    tech: ["Java 11", "Spring Boot", "Microservices", "Pivotal Cloud Foundry (PCF)", "Enterprise Chatbots", "Agile/Scrum", "Team Leadership"]
  }
];

export const skillCategories = [
  {
    category: "Java & Distributed Backend",
    icon: "Server",
    skills: [
      { name: "Java (8, 11, 17, 21 LTS)", level: "Expert", years: "15+ yrs" },
      { name: "Spring Boot & Spring Cloud", level: "Expert", years: "12+ yrs" },
      { name: "Microservices Architecture", level: "Expert", years: "12+ yrs" },
      { name: "Event-Driven Architecture (EDA)", level: "Advanced", years: "8+ yrs" },
      { name: "Apache Kafka & AWS MSK", level: "Advanced", years: "6+ yrs" },
      { name: "RESTful APIs & GraphQL", level: "Expert", years: "14+ yrs" },
      { name: "Spring Data JPA / Hibernate", level: "Expert", years: "14+ yrs" },
      { name: "Scala & Python 3", level: "Proficient", years: "5+ yrs" }
    ]
  },
  {
    category: "Multi-Cloud, Serverless & Infrastructure",
    icon: "Cloud",
    skills: [
      { name: "Amazon Web Services (AWS)", level: "Advanced", years: "8+ yrs" },
      { name: "AWS Lambda (Serverless)", level: "Advanced", years: "5+ yrs" },
      { name: "Google Cloud Platform (GCP / GKE)", level: "Advanced", years: "5+ yrs" },
      { name: "Pivotal Cloud Foundry (PCF)", level: "Advanced", years: "5+ yrs" },
      { name: "Kubernetes (K8s) & Docker", level: "Advanced", years: "8+ yrs" },
      { name: "Terraform (IaC)", level: "Proficient", years: "5+ yrs" }
    ]
  },
  {
    category: "CI/CD & Deployment Strategies",
    icon: "GitBranch",
    skills: [
      { name: "Jenkins CI/CD Automation", level: "Expert", years: "10+ yrs" },
      { name: "Spinnaker Continuous Delivery", level: "Advanced", years: "4+ yrs" },
      { name: "Blue-Green Deployment Strategy", level: "Expert", years: "6+ yrs" },
      { name: "Zero-Downtime Rollouts", level: "Expert", years: "7+ yrs" },
      { name: "GitLab CI & GitHub Actions", level: "Advanced", years: "6+ yrs" }
    ]
  },
  {
    category: "Databases & Big Data Processing",
    icon: "Database",
    skills: [
      { name: "PostgreSQL & MySQL", level: "Expert", years: "12+ yrs" },
      { name: "MongoDB (NoSQL)", level: "Advanced", years: "5+ yrs" },
      { name: "Apache Cassandra (Distributed)", level: "Advanced", years: "6+ yrs" },
      { name: "Redis (In-Memory Caching)", level: "Advanced", years: "7+ yrs" },
      { name: "Apache Spark & Big Data", level: "Advanced", years: "4+ yrs" },
      { name: "Apache NiFi & Kylo Streaming", level: "Advanced", years: "5+ yrs" }
    ]
  },
  {
    category: "Testing & Quality Engineering",
    icon: "CheckCircle",
    skills: [
      { name: "Contract Testing", level: "Advanced", years: "6+ yrs" },
      { name: "Component Testing", level: "Expert", years: "8+ yrs" },
      { name: "End-to-End (E2E) Testing", level: "Advanced", years: "7+ yrs" },
      { name: "Acceptance Testing", level: "Advanced", years: "8+ yrs" },
      { name: "JUnit 5 & Mockito", level: "Expert", years: "14+ yrs" },
      { name: "Testcontainers Integration", level: "Advanced", years: "5+ yrs" }
    ]
  },
  {
    category: "Frontend Engineering (React)",
    icon: "Code2",
    skills: [
      { name: "React (Functional & Hooks)", level: "Proficient", years: "4+ yrs" },
      { name: "JavaScript (ES6+) & TypeScript", level: "Proficient", years: "6+ yrs" },
      { name: "Tailwind CSS & Modern UI", level: "Proficient", years: "4+ yrs" },
      { name: "Vite Build Tooling", level: "Proficient", years: "3+ yrs" },
      { name: "Single Page Apps (SPA)", level: "Proficient", years: "4+ yrs" }
    ]
  },
  {
    category: "API Governance & Architecture",
    icon: "ShieldCheck",
    skills: [
      { name: "Open Policy Agent (OPA / Rego)", level: "Expert", years: "4+ yrs" },
      { name: "Spectral-to-OPA Policy Migration", level: "Expert", years: "4+ yrs" },
      { name: "ADR (Architectural Decision Records)", level: "Expert", years: "8+ yrs" },
      { name: "PRD & Engineering Roadmaps", level: "Expert", years: "8+ yrs" },
      { name: "Enterprise API Compliance & Standards", level: "Expert", years: "6+ yrs" },
      { name: "OAuth 2.0, OIDC & JWT", level: "Advanced", years: "8+ yrs" },
      { name: "API Security & RBAC Policies", level: "Advanced", years: "10+ yrs" }
    ]
  },
  {
    category: "Observability, Telemetry & Leadership",
    icon: "Activity",
    skills: [
      { name: "Splunk (Certified Admin & Power User)", level: "Certified Expert", years: "8+ yrs" },
      { name: "Dynatrace APM (Full-Stack Tracing)", level: "Expert", years: "6+ yrs" },
      { name: "Grafana (Dashboards & Visualization)", level: "Expert", years: "6+ yrs" },
      { name: "Prometheus (Metrics & Alerting)", level: "Expert", years: "6+ yrs" },
      { name: "Custom CCB Developer Skills (JPMC)", level: "Expert", years: "4+ yrs" },
      { name: "Enterprise Chatbots (Ford Motors)", level: "Advanced", years: "5+ yrs" },
      { name: "Mentoring Junior Engineers", level: "Expert", years: "8+ yrs" }
    ]
  }
];

export const experience = [
  {
    role: "Senior Software Engineer",
    company: "JPMorgan Chase & Co. (JPMC)",
    location: "Wilmington, DE",
    period: "Oct 2022 – Present",
    type: "Full-Time",
    highlights: [
      "Accomplished enterprise-wide migration from Spectral to Open Policy Agent (OPA), converting 100% of legacy API compliance rules into unified declarative OPA/Rego policies.",
      "Spearheaded design and production launch of custom CCB developer skills that became widely adopted across JPMorgan Chase engineering squads.",
      "Architected robust backend solutions using Java Spring and Spring Boot within a Kubernetes environment, scaling infrastructure for high-throughput, low-latency financial transactions.",
      "Authored Architectural Decision Records (ADRs) and collaborated on Product Requirement Documents (PRDs) alongside Product Managers and Principal Engineers to steer strategic system designs.",
      "Implemented automated Blue-Green deployment strategies and established multi-tier Contract, End-to-End (E2E), and Acceptance testing suites to ensure continuous, zero-downtime releases.",
      "Established comprehensive enterprise observability across distributed banking microservices by implementing Dynatrace APM, Prometheus metrics collection, custom Grafana operational dashboards, and Splunk, accelerating incident resolution and tracking SLIs/SLOs.",
      "Drove Event-Driven Architecture initiatives utilizing Apache Kafka and AWS MSK to decouple monolithic processes into scalable microservices.",
      "Mentored junior engineers on microservices architecture, OPA policy authoring, contract testing, and CI/CD best practices.",
      "Collaborated closely with Product Managers, Principal Engineers, and Engineering Managers to prioritize technical roadmaps and architectural standards."
    ],
    tech: ["Java 21", "Spring Boot", "OPA (Rego)", "Spectral Migration", "Blue-Green Deployments", "ADR / PRD", "Contract & E2E Testing", "Kafka", "AWS MSK", "Kubernetes", "Dynatrace", "Grafana", "Prometheus", "Splunk"]
  },
  {
    role: "Consultant / Backend Architect",
    company: "ATOS (Client: The Home Depot)",
    location: "Wilmington, DE (Remote)",
    period: "Aug 2021 – Oct 2022",
    type: "Contract",
    highlights: [
      "Architected high-availability backend API services using Java 17, Spring Boot, PostgreSQL, and Cassandra to process high-volume retail coupon and promotion transactions.",
      "Spearheaded cloud deployment pipelines on Google Kubernetes Engine (GKE) utilizing Jenkins and Spinnaker with automated Blue-Green deployment strategies achieving zero downtime.",
      "Implemented comprehensive Contract, Component, and Acceptance testing suites to guarantee backward compatibility and continuous delivery across retail checkout and cart APIs.",
      "Engineered resilient connection pooling and circuit breakers preventing database starvation during peak seasonal retail sales."
    ],
    tech: ["Java 17", "Spring Boot", "Cassandra", "PostgreSQL", "Docker", "GKE", "Spinnaker", "Jenkins", "Blue-Green Deployments", "Contract & Component Testing"]
  },
  {
    role: "Senior Consultant",
    company: "ERP Smartlabs (Client: Capital One)",
    location: "Wilmington, DE",
    period: "Mar 2020 – Aug 2021",
    type: "Contract",
    highlights: [
      "Engineered big data processing and streaming frameworks using Apache Spark, Scala, Java 11, and Spring Boot on AWS.",
      "Developed event-driven AWS Lambda serverless functions to automate transaction processing and data transformations.",
      "Built resilient data ingest pipelines using Kylo and Apache NiFi with integrated Splunk logging and real-time audit trails."
    ],
    tech: ["Apache Spark", "Scala", "Java 11", "Spring Boot", "AWS", "AWS Lambda", "Kylo", "Apache NiFi", "Splunk"]
  },
  {
    role: "Product Lead",
    company: "Tech Mahindra (Client: Ford Motors)",
    location: "Chennai, India",
    period: "Jul 2017 – Feb 2020",
    type: "Full-Time",
    highlights: [
      "Led multi-functional engineering teams creating multiple enterprise chat bots tailored to operational and business requirements.",
      "Architected microservices platforms on Pivotal Cloud Foundry (PCF) using Java 11 and Spring Boot, establishing automated compliance tools."
    ],
    tech: ["Java 11", "Spring Boot", "Microservices", "Pivotal Cloud Foundry (PCF)", "Enterprise Chatbots", "Technical Leadership"]
  },
  {
    role: "Senior Developer / Earlier Engineering Roles",
    company: "Cognizant, Convergent Technology Solutions & Info Dynamics",
    location: "Chennai, India",
    period: "Nov 2011 – May 2017",
    type: "Full-Time",
    highlights: [
      "Built enterprise REST APIs, worked extensively with PostgreSQL, MySQL, and MongoDB, and developed enterprise data masking and security engines using Spring and Hibernate."
    ],
    tech: ["Java", "Spring Framework", "Hibernate", "PostgreSQL", "MySQL", "MongoDB", "REST APIs", "Data Masking"]
  }
];

export const certifications = [
  {
    title: "Certified Splunk Admin",
    issuer: "Splunk Inc.",
    date: "Sept 2026",
    badge: "Enterprise Observability",
    description: "Certified proficiency in configuring, managing, clustering, and administering enterprise Splunk indexers, forwarders, and search heads."
  },
  {
    title: "Certified Splunk Power User",
    issuer: "Splunk Inc.",
    date: "Sept 2026",
    badge: "Data & Telemetry Analytics",
    description: "Advanced competency in SPL (Search Processing Language), creating complex analytical dashboards, real-time alerting, and automated incident correlation."
  }
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Institute of Road and Transport Technology",
    location: "Erode, India",
    year: "2010"
  },
  {
    degree: "Bachelor of Science in Computer Science (B.Sc.)",
    institution: "Sri Vasavi College",
    location: "Erode, India",
    year: "2007"
  }
];
