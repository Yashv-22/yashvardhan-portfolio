# Yashvardhan Mishra — Portfolio

> *"I don't start with AI. I start with the workflow."*

Welcome to the official repository for **Yashvardhan Mishra's** engineering portfolio. This repository contains the source code, design assets, and architectural documentation showcasing production systems built across backend engineering, AI automation, high-throughput APIs, and cloud infrastructure.

---

## 1. Overview

I am an **AI Automation & Software Engineer**, **Backend Systems Engineer**, and **Full-Stack Developer** based in India. I specialize in replacing repetitive manual operations with deterministic production systems, grounded AI pipelines, and measurable business telemetry.

My work spans B2B operating platforms, real-time analytics telemetry, vector-grounded RAG assistants, and high-performance cloud backends.

---

## 2. What I Build

- **Production Backend Systems**: High-throughput REST & WebSocket APIs engineered for reliability and sub-second latency.
- **Custom B2B Operating Platforms**: End-to-end CRMs, visitor intelligence platforms, proposal generators, and invoicing modules.
- **Grounded AI Automation**: PGVector-backed RAG engines, prompt-injection firewalls, structured data extraction, and human-in-the-loop decision workflows.
- **Cloud Infrastructure & FinOps**: Containerized microservices, zero-trust IAM policies, and cloud cost optimization architectures.

---

## 3. Core Capabilities

| Pillar | Focus & Implementation |
| :--- | :--- |
| **Deterministic Backend Core** | Django, Django REST Framework, FastAPI, PostgreSQL, Redis caching, Celery task queues. |
| **Grounded AI & RAG** | PGVector similarity retrieval, Gemini / Claude LLM integration, prompt sanitization, JSON schema enforcement. |
| **Real-Time Telemetry** | WebSockets over Django Channels, live visitor event streams, analytics dashboards. |
| **Cloud & DevOps** | Docker containerization, AWS (EC2, S3, RDS), Nginx reverse proxying, SSL, CI/CD pipeline automation. |
| **Performance Engineering** | Database indexing, query tuning, sub-300ms P99 latency SLA maintenance, 99.8%+ uptime. |

---

## 4. Technology Stack

- **Languages**: Python, JavaScript (ES6+), SQL, HTML5, CSS3
- **Frameworks & Libraries**: Django 5, Django REST Framework, FastAPI, Django Channels, Next.js, Node.js
- **Databases & Caching**: PostgreSQL 15 (PGVector), Redis 7, MongoDB
- **AI & Data Pipelines**: OpenPyXL, RAG Pipelines, Vector Embeddings, Prompt Guardrails, Canonical Taxonomies
- **Infra & Tooling**: Docker, AWS, Nginx, Gunicorn, Celery, Git, Linux/Bash

---

## 5. Featured Work

### 1. BlueShore Technologies Platform
- **Type**: Live Enterprise Operating System (2026)
- **Architecture**: Django 5, DRF, Channels, PostgreSQL, Redis, Gemini RAG, WebSockets
- **Highlights**: Unified CRM, Kanban deal flow, real-time visitor telemetry, and grounded AI assistant for lead qualification.
- **Link**: [blueshoretech.com](https://blueshoretech.com)

### 2. Operational Intelligence & Decision Mapping (HELIOS)
- **Type**: AI Decision Pipeline Engine
- **Architecture**: FastAPI, PGVector RAG, OpenPyXL, Signed Webhooks, Canonical Taxonomy Normalization
- **Highlights**: Extracts atomic claims from qualitative evidence, resolves multi-source terminology onto a unified taxonomy, and detects contradictions for human analyst review.

### 3. CloudPulse FinOps & Cloud Governance
- **Type**: Infrastructure Governance Platform
- **Architecture**: FastAPI, Next.js, Docker, AWS IAM, Terraform
- **Highlights**: Automated zero-trust IAM policy generation and cloud asset utilization tracking cutting infrastructure costs by ~30%.

### 4. London Berry Clothing
- **Type**: Headless Brand & E-Commerce Storefront
- **Architecture**: Next.js, Django REST Framework, PostgreSQL, ISR
- **Highlights**: Optimized digital storefront serving 200+ exclusive retail outlets across India with sub-second page loads and 98/100 Core Web Vitals.

---

## 6. Engineering Approach

I approach every system with a strict diagnostic sequence:

```
Problem / Bottleneck
   │
   ├── 01. Workflow Redesign (Map deterministic vs probabilistic tasks)
   ├── 02. Deterministic Core (Build APIs, database models & queues)
   ├── 03. AI Automation (Apply RAG & LLMs only where intelligence is required)
   ├── 04. Human Oversight (Enforce review boundaries on critical outputs)
   └── 05. Telemetry & Measurement (Track Latency, Cost, Deflection & SLA)
```

- **Deterministic First**: If a task can be solved with rules, database queries, or regex, do not reach for an LLM.
- **Grounded AI**: Every AI output must trace back to immutable source evidence with zero hallucination.
- **Human in the Loop**: The model proposes, the evidence supports, but a human governs.
- **Quantified Outcomes**: Benchmark every release against P99 latency, infra cost, and deflection metrics.

---

## 7. Portfolio Website Features

The portfolio website (`index.html`) is built as a self-contained, ultra-performant single-page Web Application featuring:

- **Dark & Light Mode**: Theme toggling with system/localStorage memory and smooth transition physics.
- **Interactive Workflow Triage Widget**: 4-step interactive terminal quiz triaging workloads into automation vs AI sprints.
- **Continuous Tech Marquee**: 60fps infinite scrolling ticker showcasing core tech stack tools.
- **Interactive Architecture Diagram Viewer**: Tabbed viewer for Request Flow, AI Workflow, and Data Model diagrams.
- **Visual Benchmark Metric Charts**: Graphical before-and-after progress bar grids detailing performance gains.
- **Fullscreen Screenshot Lightbox Modal**: High-res screenshot viewer with keyboard navigation (`Esc`, `ArrowLeft`, `ArrowRight`) and zoom.
- **Responsive Navigation**: Glassmorphic header with scroll progress bar and side-curtain mobile menu drawer.

---

## 8. Local Development

To run the portfolio website locally on your machine:

### Option A: Using any Static HTTP Server
```bash
# Using Node.js npx serve
npx serve .

# OR using Python built-in HTTP server
python -m http.server 8000
```
Then open `http://localhost:8000` in your web browser.

### Option B: Direct File Viewing
Simply double-click `index.html` or open it directly in Google Chrome, Microsoft Edge, Safari, or Firefox.

---

## 9. Deployment

This repository is optimized for instant deployment to any static web hosting platform:

- **GitHub Pages**: Set source branch to `main` and root `/` directory.
- **Vercel / Netlify / Cloudflare Pages**: Connect this GitHub repository (`Yashv-22/yashvardhan-portfolio`) with zero build command required.
- **Nginx / Apache / S3**: Copy `index.html` and `assets/` to your server's www root.

---

## 10. Project Structure

```
yashvardhan-portfolio/
├── index.html            # Main single-page portfolio application
├── assets/               # Screenshots, architecture diagrams, and images
│   ├── ai-workflow.webp
│   ├── chatbot.webp
│   ├── crm.webp
│   ├── dashboard.webp
│   ├── data-model.webp
│   ├── hero-portrait.webp
│   ├── homepage.webp
│   └── request-flow.webp
├── leads_db.json         # Sample lead pipeline dataset
├── .gitignore            # Git ignore rules
└── README.md             # Repository documentation
```

---

## 11. License & Copyright

© 2026 **Yashvardhan Mishra**. All rights reserved.

*The codebase, design elements, content, and personal assets contained in this repository are for personal portfolio presentation and review. Unauthorized cloning or distribution of personal media assets is prohibited.*
