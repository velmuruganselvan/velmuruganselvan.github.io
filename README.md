# Velmurugan Selvan — Personal Portfolio & Executive Career Showcase 🚀

An executive, high-performance personal portfolio website specifically designed for senior-level career searches (Senior / Staff / Lead Backend Software Engineer & Engineering Management).

---

## 🌟 What This Portfolio Highlights

1. **Executive Positioning**:
   - Focus: **"Enterprise Distributed Systems Architect + AI Developer Workflow Builder"**
   - 16+ years scaling distributed systems, Java 21 LTS microservices, Apache Kafka / AWS MSK, and automated OPA/Spectral API governance across **JPMorgan Chase**, **The Home Depot**, **Capital One**, and **Ford Motors**.

2. **Geographic Tracks & Sponsorship Framing**:
   - **USA Track:** Highlights H-1B transfer sponsorship support for remote-first / nationwide roles.
   - **Europe Track:** Highlights visa sponsorship & relocation readiness across Germany, Ireland, Netherlands, UK, Switzerland, and Sweden.

3. **Enterprise Architecture Case Studies**:
   - *JPMorgan Chase & Co.* — Automated API Compliance & Policy Governance Platform (OPA, Spectral, Kafka, Spring Boot).
   - *The Home Depot* — High-Throughput Retail Coupon & Transactions Engine (GKE, Cassandra, PostgreSQL, zero-downtime).
   - *Capital One* — Cloud Data Streaming & Retail Analytics Ingest (Kylo, NiFi, AWS, Splunk).
   - *Ford Motors* — Enterprise Collaboration Bots & Automation Platform (PCF, Spring Boot).
   - *AutoFinder Pro* — Full-Stack Automotive Aggregator with AI Agent Integration.

4. **Comprehensive Technical Skill Matrix**:
   - Categorized by domain: Distributed Systems & Backend, Cloud & Containers, API Governance & Security, Observability & Telemetry (Splunk Certified Admin & Power User), and AI Developer Tooling.

5. **Recruiter-Friendly Interactive Resume**:
   - In-app interactive CV viewer with one-click plaintext copy and browser print/PDF export.

---

## 🚀 Running Locally

```bash
cd /Users/velmuruganselvan/.gemini/antigravity/scratch/portfolio

# Start the preview server (Port 3005)
npm run serve
```
Open **[http://localhost:3005](http://localhost:3005)** in your browser.

To run with hot-reload in development:
```bash
npm run dev
```

---

## 🌐 Deploying to GitHub Pages (`velmuruganselvan.github.io`)

Because `vite.config.js` uses relative base assets (`base: './'`), the built `dist/` directory is 100% static and ready to host anywhere.

### Option 1: Using your `velmuruganselvan.github.io` repository

1. Create a repository on GitHub named `velmuruganselvan.github.io`.
2. Initialize git inside `/Users/velmuruganselvan/.gemini/antigravity/scratch/portfolio` and push:
```bash
cd /Users/velmuruganselvan/.gemini/antigravity/scratch/portfolio
git init
git add .
git commit -m "Initial portfolio release"
git remote add origin https://github.com/velmuruganselvan/velmuruganselvan.github.io.git
git branch -M main
git push -u origin main
```
3. In GitHub Repository Settings -> **Pages**:
   - Source: Deploy from branch -> Select `/dist` folder (or push contents of `dist/` directly to `main`).

---

## 📄 Resume Integration

Your primary resume file [cv.md](file:///Users/velmuruganselvan/.gemini/antigravity/scratch/career-ops/cv.md) and [config/profile.yml](file:///Users/velmuruganselvan/.gemini/antigravity/scratch/career-ops/config/profile.yml) have been updated to cite your portfolio:

```markdown
**GitHub:** github.com/velmuruganselvan
**LinkedIn:** linkedin.com/in/velmuruganselvan/
**Portfolio:** https://velmuruganselvan.github.io
```
