export const personalInfo = {
  name: "Velmurugan Selvan",
  title: "Senior Software Engineer & Distributed Systems Architect",
  tagline: "16+ Years Engineering Scalable Microservices, Cloud Infrastructure & Enterprise API Governance",
  summary: "Senior Software Engineer with over 16 years of experience specializing in highly scalable backend systems, cloud infrastructure, and enterprise API governance. Proven track record designing and deploying distributed Microservices using Java 21, Spring Boot, and Event Driven Architecture. Expertise in platform observability, container orchestration, and integrating modern AI developer tools into enterprise engineering workflows to accelerate delivery.",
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
      region: "United States (National)",
      details: "Remote-first preferred / Open nationwide (H-1B transfer sponsorship supported)"
    },
    {
      region: "Europe & UK",
      details: "Open to relocation with visa sponsorship across Germany, Ireland, Netherlands, UK, Spain, Sweden, Denmark, Switzerland"
    }
  ]
};

export const metrics = [
  {
    label: "Years of Engineering Experience",
    value: "16+",
    sub: "Enterprise Java & Cloud Architecture"
  },
  {
    label: "Tier-1 Enterprise Systems",
    value: "4+",
    sub: "JPMorgan Chase, Capital One, Home Depot, Ford"
  },
  {
    label: "API Governance & Policy Automation",
    value: "100%",
    sub: "Automated OPA & Spectral Pipelines"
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
    title: "Enterprise API Governance & Automated Compliance Platform",
    category: "Distributed Systems & Governance",
    featured: true,
    overview: "Spearheaded the design, production launch, and enterprise scaling of the CCB API compliance platform and subjective skill integrations, ensuring robust corporate governance standards across hundreds of distributed financial services.",
    challenge: "High audit friction and disparate manual API review processes across enterprise microservices resulted in release bottlenecks and inconsistent policy enforcement for high-throughput banking endpoints.",
    solution: "Engineered automated policy enforcement pipelines using Open Policy Agent (OPA) and Spectral linting within CI/CD. Architected high-throughput, low-latency microservices with Java 21 and Spring Boot inside Kubernetes, decoupling transactions using Apache Kafka and AWS MSK, and established proactive monitoring with Dynatrace, Prometheus, and Splunk.",
    impact: [
      "Reduced compliance audit friction and manual review overhead across distributed engineering groups",
      "Decoupled monolithic banking workflows into resilient, event-driven microservices on AWS MSK",
      "Achieved sub-second automated policy validation directly within enterprise pull request workflows",
      "Integrated AI developer assistants to accelerate JUnit/Testcontainer test authoring and CI/CD pipelines"
    ],
    tech: ["Java 21", "Spring Boot", "OPA (Open Policy Agent)", "Spectral", "Apache Kafka", "AWS MSK", "Kubernetes", "Dynatrace", "Splunk", "Testcontainers"]
  },
  {
    id: "home-depot-coupon-engine",
    company: "The Home Depot (via ATOS)",
    role: "Consultant / Backend Architect",
    period: "Aug 2021 – Oct 2022",
    title: "High-Throughput Retail Coupon & Transactions Engine",
    category: "High-Volume Retail APIs",
    featured: true,
    overview: "Architected high-availability backend API services and integration frameworks processing high-volume retail coupon and promotion transactions for millions of retail customers.",
    challenge: "Handling massive concurrent spikes during promotional campaigns and seasonal peaks without latency degradation or database contention.",
    solution: "Built a distributed multi-tier architecture using Java 11, Spring Boot, PostgreSQL, and Apache Cassandra for ultra-fast, distributed key-value coupon lookups. Deployed containerized microservices on Google Kubernetes Engine (GKE) via automated Jenkins CI/CD pipelines.",
    impact: [
      "Processed high-volume peak transactions with sub-50ms p99 latency",
      "Achieved zero-downtime rolling deployments via automated GKE container orchestration",
      "Eliminated transaction bottlenecks using Cassandra distributed caching and resilient database connection pooling"
    ],
    tech: ["Java 11", "Spring Boot", "Apache Cassandra", "PostgreSQL", "Docker", "GKE", "Jenkins CI/CD", "RESTful APIs"]
  },
  {
    id: "capital-one-data-ingest",
    company: "Capital One (via ERP Smartlabs)",
    role: "Senior Consultant",
    period: "Mar 2020 – Aug 2021",
    title: "Cloud Retail Data Ingestion & Streaming Framework",
    category: "Cloud Data Engineering",
    featured: true,
    overview: "Collaborated with enterprise architects to build cloud-based retail data ingest and processing frameworks on AWS, unifying distributed transactional event streams into unified data lakes.",
    challenge: "Ingesting heterogeneous high-throughput transaction batches and streaming feeds from disparate retail banking touchpoints with rigorous data integrity constraints.",
    solution: "Engineered robust batch and streaming ingest pipelines utilizing Apache NiFi, Kylo data management, Java 11, and Spring Boot, deployed natively on AWS infrastructure with centralized Splunk audit trails.",
    impact: [
      "Streamlined multi-source retail ingest pipelines, eliminating legacy batch delay backlogs",
      "Standardized end-to-end data lineage and enterprise compliance tracking using Kylo and Splunk",
      "Established scalable AWS infrastructure supporting high-volume analytical queries"
    ],
    tech: ["Java 11", "Spring Boot", "AWS", "Apache NiFi", "Kylo", "Splunk Logging", "Microservices"]
  },
  {
    id: "ford-motors-collaboration",
    company: "Ford Motors (via Tech Mahindra)",
    role: "Product Lead",
    period: "Jul 2017 – Feb 2020",
    title: "Enterprise Collaboration Bots & Compliance Tooling",
    category: "Technical Leadership & Automation",
    featured: false,
    overview: "Led multi-functional engineering teams delivering enterprise collaboration bots, operational compliance tools, and automated developer utilities on Pivotal Cloud Foundry (PCF).",
    challenge: "Fragmented cross-departmental operations and manual status handoffs across geographically dispersed automotive engineering teams.",
    solution: "Designed and launched automated collaboration and compliance bots backed by Java 11, Spring Boot microservices, and PCF cloud architecture.",
    impact: [
      "Mentored and guided multi-functional engineering squads across sprint lifecycles",
      "Automated operational compliance verification, saving hundreds of engineering hours annually",
      "Demonstrated reliable zero-downtime platform scaling across PCF enterprise clusters"
    ],
    tech: ["Java 11", "Spring Boot", "Microservices", "Pivotal Cloud Foundry (PCF)", "Agile/Scrum", "Team Leadership"]
  },
  {
    id: "autofinder-pro-ai",
    company: "Open Source / Independent Architecture",
    role: "Creator & Systems Architect",
    period: "2024 – 2026",
    title: "AutoFinder Pro: Unified Multi-Portal Vehicle Aggregator",
    category: "Full-Stack & AI Systems",
    featured: false,
    overview: "Built a full-stack used car search and algorithmic deal evaluation platform aggregating listings across Autotrader, Cars.com, CarGurus, and Craigslist.",
    challenge: "Consolidating heterogeneous marketplace feeds and computing fair-market price deviations with instant faceted filtering without anti-bot latency delays.",
    solution: "Developed an Express REST API backend with full-text fuzzy querying, combined with a high-performance React 18, Vite, and Tailwind CSS frontend. Integrated automated Playwright/Chrome DevTools test audits to guarantee 0 console errors and sub-second rendering.",
    impact: [
      "Aggregates 50+ rich real-world listings across 4 major US marketplaces",
      "Real-time deal rating engine calculating exact dollar savings vs market indices",
      "Passed automated headless Chrome DevTools audit with sub-900ms load time and clean a11y standards"
    ],
    tech: ["React 18", "Node.js / Express", "Tailwind CSS", "Vite", "Playwright", "Chrome DevTools", "REST APIs"]
  }
];

export const skillCategories = [
  {
    category: "Backend & Distributed Systems",
    icon: "Server",
    skills: [
      { name: "Java (8, 11, 17, 21 LTS)", level: "Expert", years: "16+ yrs" },
      { name: "Spring Boot & Spring Cloud", level: "Expert", years: "12+ yrs" },
      { name: "Microservices Architecture", level: "Expert", years: "12+ yrs" },
      { name: "Event-Driven Architecture (EDA)", level: "Advanced", years: "8+ yrs" },
      { name: "Apache Kafka & AWS MSK", level: "Advanced", years: "6+ yrs" },
      { name: "RESTful APIs & GraphQL", level: "Expert", years: "14+ yrs" },
      { name: "Spring Data JPA / Hibernate", level: "Expert", years: "14+ yrs" },
      { name: "Python 3", level: "Proficient", years: "5+ yrs" }
    ]
  },
  {
    category: "Cloud, Containers & DevOps",
    icon: "Cloud",
    skills: [
      { name: "Kubernetes (K8s) & GKE", level: "Advanced", years: "7+ yrs" },
      { name: "Docker & Containerization", level: "Expert", years: "9+ yrs" },
      { name: "Amazon Web Services (AWS)", level: "Advanced", years: "8+ yrs" },
      { name: "Terraform (IaC)", level: "Proficient", years: "4+ yrs" },
      { name: "CI/CD (Jenkins, GitLab, GitHub Actions)", level: "Advanced", years: "10+ yrs" },
      { name: "Pivotal Cloud Foundry (PCF)", level: "Advanced", years: "5+ yrs" }
    ]
  },
  {
    category: "API Governance & Security",
    icon: "ShieldCheck",
    skills: [
      { name: "Open Policy Agent (OPA)", level: "Advanced", years: "4+ yrs" },
      { name: "Spectral API Linting & Rulesets", level: "Expert", years: "4+ yrs" },
      { name: "Enterprise API Compliance & Auditing", level: "Expert", years: "5+ yrs" },
      { name: "OAuth 2.0, OIDC & JWT", level: "Advanced", years: "8+ yrs" },
      { name: "API Security & RBAC", level: "Advanced", years: "10+ yrs" }
    ]
  },
  {
    category: "Observability, Telemetry & Data",
    icon: "Activity",
    skills: [
      { name: "Splunk (Certified Admin & Power User)", level: "Certified Expert", years: "8+ yrs" },
      { name: "Dynatrace APM", level: "Advanced", years: "5+ yrs" },
      { name: "Prometheus & Grafana", level: "Advanced", years: "5+ yrs" },
      { name: "Redis Caching", level: "Advanced", years: "7+ yrs" },
      { name: "PostgreSQL & Cassandra", level: "Advanced", years: "6+ yrs" }
    ]
  },
  {
    category: "AI Developer Tooling & Quality",
    icon: "Cpu",
    skills: [
      { name: "Claude Code Custom Skills", level: "Expert", years: "Cutting-edge" },
      { name: "GitHub Copilot Pro & AI Workflows", level: "Advanced", years: "3+ yrs" },
      { name: "JUnit 5 & Mockito", level: "Expert", years: "14+ yrs" },
      { name: "Testcontainers Integration Testing", level: "Advanced", years: "5+ yrs" },
      { name: "React (Modern Frontend / UI)", level: "Proficient", years: "4+ yrs" }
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
      "Spearheaded design and production launch of the CCB API compliance platform and subjective skill integrations, ensuring enterprise-wide governance standards across distributed services.",
      "Implemented automated API governance and policy enforcement pipelines utilizing OPA and Spectral, reducing compliance audit friction for backend deployments.",
      "Architected robust backend solutions using Java Spring and Spring Boot within a Kubernetes environment, scaling infrastructure to support high-throughput, low-latency financial transactions.",
      "Drove Event-Driven Architecture initiatives utilizing Apache Kafka and AWS MSK to decouple monolithic processes into scalable microservices.",
      "Leveraged AI developer assistants to accelerate code generation, optimize JUnit/Testcontainer test coverage, and streamline complex CI/CD pipeline configurations.",
      "Established comprehensive system monitoring and alerting by integrating Dynatrace, Prometheus, and Splunk, enabling proactive issue resolution."
    ],
    tech: ["Java 21", "Spring Boot", "OPA", "Spectral", "Kafka", "AWS MSK", "Kubernetes", "Splunk", "Dynatrace", "Prometheus"]
  },
  {
    role: "Consultant / Backend Architect",
    company: "ATOS (Client: The Home Depot)",
    location: "Wilmington, DE (Remote)",
    period: "Aug 2021 – Oct 2022",
    type: "Contract",
    highlights: [
      "Architected high-availability backend API services and integration frameworks using Java 11, Spring Boot, PostgreSQL, and Cassandra to process high-volume coupon transactions.",
      "Spearheaded cloud deployment pipelines using Docker and Google Kubernetes Engine (GKE) via automated Jenkins CI/CD workflows, achieving zero-downtime deployments."
    ],
    tech: ["Java 11", "Spring Boot", "Cassandra", "PostgreSQL", "Docker", "GKE", "Jenkins", "REST APIs"]
  },
  {
    role: "Senior Consultant",
    company: "ERP Smartlabs (Client: Capital One)",
    location: "Wilmington, DE",
    period: "Mar 2020 – Aug 2021",
    type: "Contract",
    highlights: [
      "Collaborated with enterprise architects to build cloud-based retail data ingest and processing frameworks using Java 11, Spring Boot, and AWS.",
      "Engineered big data ingest pipelines using Kylo and Apache NiFi to support batch and streaming pipelines with integrated Splunk logging."
    ],
    tech: ["Java 11", "Spring Boot", "AWS", "Kylo", "Apache NiFi", "Splunk", "Data Pipelines"]
  },
  {
    role: "Product Lead",
    company: "Tech Mahindra (Client: Ford Motors)",
    location: "Chennai, India",
    period: "Jul 2017 – Feb 2020",
    type: "Full-Time",
    highlights: [
      "Led multi-functional engineering teams delivering enterprise collaboration bots and compliance tools using Java 11, Spring Boot, Microservices, and Pivotal Cloud Foundry (PCF)."
    ],
    tech: ["Java 11", "Spring Boot", "Microservices", "Pivotal Cloud Foundry (PCF)", "Technical Leadership"]
  },
  {
    role: "Senior Developer / Earlier Engineering Roles",
    company: "Cognizant, Convergent Technology Solutions & Info Dynamics",
    location: "Chennai, India",
    period: "Nov 2011 – May 2017",
    type: "Full-Time",
    highlights: [
      "Built foundational enterprise REST APIs, integrated B2B travel portals using Spring and Hibernate, and developed enterprise data masking and security engines."
    ],
    tech: ["Java", "Spring Framework", "Hibernate", "REST APIs", "SQL", "Data Masking"]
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
