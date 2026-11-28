import React, { useState } from 'react';
import { X, Copy, Check, Printer, Download, ExternalLink, Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import { personalInfo, experience, certifications, education } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [copied, setCopied] = useState(false);

  const handleCopyText = () => {
    const resumeText = `VELMURUGAN SELVAN
Location: ${personalInfo.location} | Phone: ${personalInfo.phone} | Email: ${personalInfo.email}
LinkedIn: ${personalInfo.linkedin} | GitHub: ${personalInfo.github} | Portfolio: ${personalInfo.portfolio}

PROFESSIONAL SUMMARY
${personalInfo.summary}

SKILLS
- Languages: Java (8–21 LTS), Scala, Python 3
- Frontend: React (Hooks, Components, SPA), JavaScript (ES6+), TypeScript, Tailwind CSS
- Frameworks & APIs: Spring Boot, Spring Cloud, Spring Data JPA, Java Spring, GraphQL, RESTful APIs
- Cloud & Serverless: AWS, AWS Lambda, GCP (GKE), PCF (Pivotal Cloud Foundry), Kubernetes, Docker, Terraform
- CI/CD & Deployments: Jenkins, Spinnaker, Blue-Green Deployment Strategy, Zero-Downtime Releases
- Databases & Big Data: PostgreSQL, MongoDB, MySQL, Cassandra, Redis, Apache Spark, Apache NiFi, Kylo
- Testing & Quality: Component Testing, Contract Testing, End-to-End (E2E), Acceptance Testing, JUnit 5, Mockito, Testcontainers
- Security & Governance: OPA (Rego), Spectral-to-OPA Policy Migration, API Compliance, OAuth2/OIDC
- Observability: Splunk (Certified Admin & Power User), Dynatrace APM, Grafana Dashboards, Prometheus
- Leadership & AI: Mentoring Junior Engineers, Cross-Functional Alignment (Product, Principal Engineers, EMs), Claude Code custom skills

EXPERIENCE
${experience.map(e => `
${e.company} — ${e.location}
${e.role} (${e.period})
${e.highlights.map(h => `- ${h}`).join('\n')}
Technologies: ${e.tech.join(', ')}
`).join('\n')}

CERTIFICATIONS
- Certified Splunk Admin (Sept 2026)
- Certified Splunk Power User (Sept 2026)

EDUCATION
- Master of Computer Applications (MCA) – Institute of Road and Transport Technology (2010)
- Bachelor of Science (Computer Science) – Sri Vasavi College (2007)
`;

    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-navy-950/80 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-4xl bg-slate-900 border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-slate-900/95 backdrop-blur-md border-b border-white/10">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Curriculum Vitae • Velmurugan Selvan
            </h3>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition"
              title="Copy Plaintext CV to Clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-md shadow-brand-500/20 transition"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable CV Document View */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-8 bg-slate-950 font-sans text-slate-200 text-xs sm:text-sm">
          
          {/* Header */}
          <div className="border-b border-white/10 pb-6 text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {personalInfo.name}
            </h1>
            <p className="text-xs sm:text-sm font-bold text-brand-400 mt-1">
              Senior Software Engineer & Distributed Systems Architect
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-y-1 gap-x-4 mt-3 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {personalInfo.location}
              </span>
              <span>•</span>
              <a href={`mailto:${personalInfo.email}`} className="text-slate-300 hover:text-white underline">
                {personalInfo.email}
              </a>
              <span>•</span>
              <a href={`tel:${personalInfo.phone}`} className="text-slate-300 hover:text-white">
                {personalInfo.phone}
              </a>
              <span>•</span>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-brand-400 hover:underline">
                LinkedIn
              </a>
              <span>•</span>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-brand-400 hover:underline">
                GitHub
              </a>
              <span>•</span>
              <a href={personalInfo.portfolio} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">
                Portfolio
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-400 border-b border-white/10 pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {personalInfo.summary}
            </p>
          </div>

          {/* Skills Breakdown */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-400 border-b border-white/10 pb-1 mb-2">
              Core Technical Competencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div><strong className="text-white">Languages:</strong> Java (8–21 LTS), Scala, Python 3</div>
              <div><strong className="text-white">Frontend:</strong> React (Hooks, Components, SPA), JavaScript (ES6+), TypeScript, Tailwind</div>
              <div><strong className="text-white">Frameworks & APIs:</strong> Spring Boot, Spring Cloud, Spring Data JPA, GraphQL, REST</div>
              <div><strong className="text-white">Cloud & Serverless:</strong> AWS, AWS Lambda, GCP (GKE), PCF, Kubernetes, Docker, Terraform</div>
              <div><strong className="text-white">CI/CD & Deployments:</strong> Jenkins, Spinnaker, Blue-Green Deployments, Zero-Downtime Rollouts</div>
              <div><strong className="text-white">Databases & Big Data:</strong> PostgreSQL, MongoDB, MySQL, Cassandra, Redis, Apache Spark, NiFi</div>
              <div><strong className="text-white">Testing & Quality:</strong> Component, Contract, E2E, Acceptance Testing, JUnit 5, Mockito, Testcontainers</div>
              <div><strong className="text-white">Security & Governance:</strong> OPA (Rego), Spectral-to-OPA Migration, Enterprise API Compliance</div>
              <div><strong className="text-white">Observability & Tools:</strong> Splunk (Certified Admin & Power User), Dynatrace, Prometheus</div>
              <div><strong className="text-white">Leadership:</strong> Junior Mentorship, Cross-Functional Alignment (Product, Principal, EM)</div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-400 border-b border-white/10 pb-1 mb-4">
              Professional Experience
            </h2>
            <div className="space-y-6">
              {experience.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs sm:text-sm">
                    <span className="font-bold text-white">
                      {item.company} — <span className="font-normal text-slate-400">{item.location}</span>
                    </span>
                    <span className="font-mono text-xs text-slate-400">{item.period}</span>
                  </div>
                  <div className="font-semibold text-xs text-brand-400">
                    {item.role}
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 pl-1 leading-relaxed">
                    {item.highlights.map((h, hIdx) => (
                      <li key={hIdx}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Education */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-white/10">
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-400 mb-2">
                Certifications
              </h2>
              <ul className="space-y-1 text-xs text-slate-300">
                {certifications.map((c, idx) => (
                  <li key={idx}>• <strong className="text-white">{c.title}</strong> — {c.issuer} ({c.date})</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-400 mb-2">
                Education
              </h2>
              <ul className="space-y-1 text-xs text-slate-300">
                {education.map((e, idx) => (
                  <li key={idx}>• <strong className="text-white">{e.degree}</strong>, {e.institution} ({e.year})</li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
