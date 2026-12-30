<div align="center">

# ![Sriram G G — engineering portfolio](assets/readme/sriram-wordmark-sg.svg)

### Cloud Infrastructure · DevOps · Applied AI

Azure Fundamentals certified | Infrastructure automation | CI/CD | Containerized applications

[![Explore portfolio](assets/readme/portfolio.svg)](https://sriramgg.github.io/Sriram-Portfolio/) [![LinkedIn](assets/readme/linkedin.svg)](https://www.linkedin.com/in/sriiram) [![Email](assets/readme/email.svg)](mailto:sriramgg.cloud@gmail.com)

</div>

---

## Engineering profile

Azure Fundamentals-certified engineering graduate with hands-on experience in infrastructure automation, containerized delivery, CI/CD and Python API development. Internship exposure includes Docker-based ML workflows, ETL, Azure Log Analytics, REST API testing and experiment tracking.

Focused on entry-level Cloud Engineering, DevOps, Cloud Support and Technical Support roles that value repeatable deployments, operational visibility and disciplined troubleshooting. Available to join immediately; based in Salem, open to Bengaluru and remote India.

## Role-specific resumes

| Resume | Focus | PDF |
|---|---|---|
| Cloud & DevOps | Azure infrastructure, CI/CD, containers, Terraform, Kubernetes configuration | [View / download](Sriram-GG-Cloud-DevOps-Trainee.pdf) |
| Cloud Technical Support | Linux, networking, monitoring, REST API testing, SQL and troubleshooting | [View / download](Sriram-GG-Cloud-Technical-Support.pdf) |

[Choose a resume on the portfolio](https://sriramgg.github.io/Sriram-Portfolio/#resumes).

## Engineering workflow

```mermaid
flowchart LR
    A[Infrastructure as code] --> B[Azure network & security]
    C[Source control] --> D[CI: build, test, scan]
    D --> E[Container packaging]
    E --> F[Application delivery]
    B --> F
    F --> G[Monitoring & logs]
    G --> H[Feedback & improvement]
```

*Illustrative reference workflow. Individual project implementations are described on the portfolio.*

## Selected project evidence

| Project | Engineering focus | Source / walkthrough |
|---|---|---|
| Azure Infrastructure Automation | Terraform, Azure VNets, subnets and NSGs | [Repository](https://github.com/sriramgg/Azure-3tier-infra) |
| Cloud-Native GitOps Engine | GitHub Actions, Docker, AKS deployment resources | [Repository](https://github.com/sriramgg/Azure-Gitops-Engine) |
| Azure DevOps CI Pipeline | YAML, automated tests, dependency and security scans | [Portfolio](https://sriramgg.github.io/Sriram-Portfolio/#work) |
| JobGuard AI | Python, FastAPI, ML classification and domain checks | [Repository](https://github.com/sriramgg/JobGuardAI) |
| AURA-HITL | Uncertainty detection and human-review workflow design | [Portfolio](https://sriramgg.github.io/Sriram-Portfolio/#work) |

## Verified execution evidence

| Evidence | Observed result | Source |
|---|---|---|
| Cloud-Native GitOps Engine CI | Successful run #12 in 20 seconds; test-build passed, Azure deployment skipped | [Open run](https://github.com/sriramgg/Azure-Gitops-Engine/actions/runs/46134232627) |
| Release Tracker API tests | 5 passed, 1 warning; Docker build passed | [Open test job](https://github.com/sriramgg/ai-assisted-delivery-pipeline/actions/runs/45791052079/job/139809870963) |
| Terraform infrastructure | 3 subnets and 3 associated NSGs defined in code | [Open configuration](https://github.com/sriramgg/Azure-3tier-infra/blob/958a3645b5458d3dd5462a7ad40e0f3aff1a4937/main.tf) |

[![Actual GitHub Actions summary: CI succeeded; Azure deployment skipped](assets/evidence/gitops-ci-run.png)](https://github.com/sriramgg/Azure-Gitops-Engine/actions/runs/46134232627)

**Troubleshooting case:** A container smoke test failed with a connection reset. The readiness check was changed to poll the health endpoint and report startup failures; the next run passed. [Failed job](https://github.com/sriramgg/Azure-Gitops-Engine/actions/runs/46133780725/job/140944482458) · [Fix](https://github.com/sriramgg/Azure-Gitops-Engine/commit/6e8fc0809591b3e5a0d02e47a77990196355c828) · [Successful job](https://github.com/sriramgg/Azure-Gitops-Engine/actions/runs/46134232627/job/140945856709).

AKS deployment configuration is published, but an executed cluster rollout has not been verified in these records.

**[Explore architecture and evidence in the portfolio](https://sriramgg.github.io/Sriram-Portfolio/#evidence)**

## Technical toolkit

![Azure](https://img.shields.io/badge/Azure-0078D4?style=flat-square&logo=microsoftazure&logoColor=white)
![Terraform](https://img.shields.io/badge/Terraform-844FBA?style=flat-square&logo=terraform&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=flat-square&logo=linux&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=flat-square&logo=kubernetes&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)

## Behind the portfolio

![From repository to recruiter: source, delivery and browser experience](assets/readme/portfolio-system.svg)

Built as a lightweight static experience with interactive cloud visualizations, project architecture walkthroughs and a recruiter-focused summary. Delivered directly from the `main` branch with GitHub Pages and HTTPS.

**[Explore the live experience →](https://sriramgg.github.io/Sriram-Portfolio/)**

<details>
<summary><strong>Developer quickstart — run locally &amp; explore the source</strong></summary>

### Launch the site

Requires Git and Python 3.

```bash
git clone https://github.com/sriramgg/Sriram-Portfolio.git
cd Sriram-Portfolio
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000).

### Source guide

| File | Responsibility |
|---|---|
| `index.html` | Portfolio layout, sections and recruiter brief |
| `style.css` | Visual identity, responsive styles and animations |
| `app.js` | Canvas rendering, interactive capabilities and project details |
| `assets/readme/` | Original SVG wordmark, badges and architecture graphic |
| `assets/evidence/` | Actual screenshots of public CI runs |
| `Sriram-GG-Cloud-DevOps-Trainee.pdf` | Cloud / DevOps resume |
| `Sriram-GG-Cloud-Technical-Support.pdf` | Cloud / technical support resume |
| `Sriram-GG-Resume.pdf` | Backward-compatible copy of the primary DevOps resume |
| `.nojekyll` | Enables direct static-file publishing |

</details>

---

<div align="center">

## Let's build reliable systems.

Open to Cloud Engineering, DevOps and Cloud / Technical Support opportunities.

[![Explore portfolio](assets/readme/portfolio.svg)](https://sriramgg.github.io/Sriram-Portfolio/) [![LinkedIn](assets/readme/linkedin.svg)](https://www.linkedin.com/in/sriiram) [![Email](assets/readme/email.svg)](mailto:sriramgg.cloud@gmail.com)

**[Cloud / DevOps resume](Sriram-GG-Cloud-DevOps-Trainee.pdf) · [Technical Support resume](Sriram-GG-Cloud-Technical-Support.pdf)**

`Sriram G G · Build. Automate. Operate.`

</div>
