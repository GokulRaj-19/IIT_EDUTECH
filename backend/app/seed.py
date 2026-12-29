from . import create_app
from .extensions import db
from .models import Track, TrackLevel, Module


CURRICULUM_DATA = [
    {
        "slug": "full-stack",
        "short_label": "Full Stack",
        "title": "Full Stack Web Development",
        "hero_highlight": "Full Stack Web Development",
        "summary": "Build production-grade web applications with React, Python Flask, Java/Spring Boot, and PostgreSQL.",
        "display_order": 1,
        "levels": {
            "Beginner": {
                "duration_weeks": 16,
                "format_label": "16 Weeks • Live Labs",
                "capstone_title": "Production LMS & Role-Based Admin Portal",
                "capstone_description": "Multi-role learning portal with cohort scheduling, assignment submissions, and PostgreSQL audit logs.",
                "tech_tags": ["React", "Python Flask", "PostgreSQL", "Tailwind CSS"],
                "modules": [
                    {
                        "phase_number": 1,
                        "title": "Web Foundations & Modern JavaScript",
                        "module_type": "Core",
                        "hours": 28,
                        "topics": ["Semantic HTML5 & Accessibility", "Tailwind CSS Design Systems", "ES6+ Async/Await & Fetch"],
                        "assignment": "Build an accessible responsive course catalog with keyboard navigation.",
                    },
                    {
                        "phase_number": 2,
                        "title": "React Component Architecture & State",
                        "module_type": "Core",
                        "hours": 36,
                        "topics": ["Hooks & Context Patterns", "Client Routing & Form Validation", "API Integration & Error Boundaries"],
                        "assignment": "Implement a dynamic Curriculum Studio with synchronized URL state.",
                    },
                    {
                        "phase_number": 3,
                        "title": "Flask REST APIs & PostgreSQL Modeling",
                        "module_type": "Core",
                        "hours": 36,
                        "topics": ["Flask App Factory & Blueprints", "SQLAlchemy ORM & Migrations", "Indexing, Joins & Transactions"],
                        "assignment": "Design normalized PostgreSQL tables and build validated CRUD endpoints.",
                    },
                    {
                        "phase_number": 4,
                        "title": "Capstone: Production LMS & Deployment",
                        "module_type": "Capstone",
                        "hours": 28,
                        "topics": ["JWT Auth & RBAC", "Dockerized Compose Setup", "Code Review & Live Demo"],
                        "assignment": "Ship the end-to-end LMS portal with automated API smoke tests.",
                    },
                ],
            },
            "Intermediate": {
                "duration_weeks": 12,
                "format_label": "12 Weeks • Code-Reviewed",
                "capstone_title": "Multi-Tenant Campus Evaluation Platform",
                "capstone_description": "Timed assessment engine with anti-tab-switch telemetry, rubrics, and instant analytics.",
                "tech_tags": ["React", "TypeScript", "Python Flask", "PostgreSQL"],
                "modules": [
                    {
                        "phase_number": 1,
                        "title": "Type-Safe React & Performance Optimization",
                        "module_type": "Core",
                        "hours": 24,
                        "topics": ["TypeScript Interfaces & Generics", "Memoization & Code Splitting", "Accessible Modal & Table Patterns"],
                        "assignment": "Refactor a multi-step evaluation dashboard to strict TypeScript.",
                    },
                    {
                        "phase_number": 2,
                        "title": "API Security, Caching & Background Jobs",
                        "module_type": "Core",
                        "hours": 30,
                        "topics": ["Rate Limiting & CORS Hardening", "Redis Caching Patterns", "Async Worker Queues"],
                        "assignment": "Build a background PDF report generator with status polling.",
                    },
                    {
                        "phase_number": 3,
                        "title": "PostgreSQL Query Tuning & Testing",
                        "module_type": "Core",
                        "hours": 24,
                        "topics": ["EXPLAIN ANALYZE & Composite Indexes", "Pytest Integration Suites", "CI Pipeline Checks"],
                        "assignment": "Optimize reporting queries below 25ms on 100k synthetic records.",
                    },
                    {
                        "phase_number": 4,
                        "title": "Capstone: Campus Evaluation Engine",
                        "module_type": "Capstone",
                        "hours": 24,
                        "topics": ["Role-Based Grading Workflows", "Audit Trail Logging", "Production Release"],
                        "assignment": "Deliver a code-reviewed multi-tenant evaluation platform.",
                    },
                ],
            },
            "Advanced": {
                "duration_weeks": 10,
                "format_label": "10 Weeks • Architecture",
                "capstone_title": "Distributed Enterprise ERP & Telemetry Suite",
                "capstone_description": "Event-driven microservices bridging Java/Spring Boot, Flask analytics, and PostgreSQL read replicas.",
                "tech_tags": ["React", "Java / Spring Boot", "Python Flask", "PostgreSQL"],
                "modules": [
                    {
                        "phase_number": 1,
                        "title": "Polyglot Service Architecture",
                        "module_type": "Core",
                        "hours": 24,
                        "topics": ["Spring Boot & Flask Service Boundaries", "OpenAPI Contracts", "Idempotent Webhooks"],
                        "assignment": "Implement an idempotent billing/enrollment webhook processor.",
                    },
                    {
                        "phase_number": 2,
                        "title": "High-Throughput PostgreSQL & Observability",
                        "module_type": "Core",
                        "hours": 24,
                        "topics": ["Partitioning & Connection Pooling", "Structured JSON Logging", "OpenTelemetry Tracing"],
                        "assignment": "Instrument API latency histograms and trace bottlenecks.",
                    },
                    {
                        "phase_number": 3,
                        "title": "Capstone: Enterprise ERP & Deployment",
                        "module_type": "Capstone",
                        "hours": 32,
                        "topics": ["Zero-Downtime Migrations", "Load Testing with k6", "Principal Architecture Review"],
                        "assignment": "Present system architecture and pass 500 RPS load benchmarks.",
                    },
                ],
            },
        },
    },
    {
        "slug": "data-ai",
        "short_label": "Data & AI",
        "title": "Data Engineering & Applied AI",
        "hero_highlight": "Data Engineering & Applied AI",
        "summary": "Master SQL analytics, Python data pipelines, RAG workflows, and production ML APIs.",
        "display_order": 2,
        "levels": {
            "Beginner": {
                "duration_weeks": 14,
                "format_label": "14 Weeks • Live Labs",
                "capstone_title": "Student Placement & Skill-Gap Analytics Engine",
                "capstone_description": "Automated ETL pipeline ingesting assessment data into PostgreSQL with interactive React dashboards.",
                "tech_tags": ["Python", "PostgreSQL", "Pandas", "Scikit-Learn"],
                "modules": [
                    {
                        "phase_number": 1,
                        "title": "Python & Analytical SQL Mastery",
                        "module_type": "Core",
                        "hours": 30,
                        "topics": ["Window Functions & CTEs", "Data Cleaning with Pandas", "Exploratory Data Analysis"],
                        "assignment": "Write analytical SQL reports over a 50k-row academic dataset.",
                    },
                    {
                        "phase_number": 2,
                        "title": "Predictive Modeling Foundations",
                        "module_type": "Core",
                        "hours": 32,
                        "topics": ["Feature Engineering", "Regression & Classification", "Cross-Validation & Metrics"],
                        "assignment": "Train and benchmark a placement readiness classifier.",
                    },
                    {
                        "phase_number": 3,
                        "title": "Serving Models via Flask & PostgreSQL",
                        "module_type": "Core",
                        "hours": 24,
                        "topics": ["Model Serialization", "Prediction Logging", "REST Inference Endpoints"],
                        "assignment": "Expose batch and real-time scoring endpoints in Flask.",
                    },
                    {
                        "phase_number": 4,
                        "title": "Capstone: Placement Analytics Suite",
                        "module_type": "Capstone",
                        "hours": 24,
                        "topics": ["Automated Data Quality Checks", "Dashboard Integration", "Code Review"],
                        "assignment": "Ship an end-to-end analytics dashboard backed by PostgreSQL.",
                    },
                ],
            },
            "Intermediate": {
                "duration_weeks": 12,
                "format_label": "12 Weeks • Production AI",
                "capstone_title": "Enterprise Document RAG & Semantic Search",
                "capstone_description": "Retrieval-augmented assistant using pgvector, chunking pipelines, and citation verification.",
                "tech_tags": ["Python Flask", "PostgreSQL / pgvector", "LangChain", "React"],
                "modules": [
                    {
                        "phase_number": 1,
                        "title": "Vector Databases & pgvector Indexing",
                        "module_type": "Core",
                        "hours": 26,
                        "topics": ["Document Parsing & Chunking", "Embeddings & HNSW Indexes", "Hybrid Keyword + Vector Search"],
                        "assignment": "Build a hybrid search index over technical PDFs in PostgreSQL.",
                    },
                    {
                        "phase_number": 2,
                        "title": "RAG Pipelines & Evaluation",
                        "module_type": "Core",
                        "hours": 30,
                        "topics": ["Prompt Grounding & Citations", "Hallucination Guardrails", "Eval Datasets & Latency"],
                        "assignment": "Implement an automated RAG faithfulness evaluation harness.",
                    },
                    {
                        "phase_number": 3,
                        "title": "Capstone: Enterprise Knowledge Assistant",
                        "module_type": "Capstone",
                        "hours": 28,
                        "topics": ["Streaming Flask SSE Responses", "Access-Controlled Retrieval", "Production Review"],
                        "assignment": "Deploy a cited internal knowledge assistant with audit logs.",
                    },
                ],
            },
            "Advanced": {
                "duration_weeks": 10,
                "format_label": "10 Weeks • MLOps",
                "capstone_title": "Real-Time Telemetry & Drift-Aware ML Platform",
                "capstone_description": "Automated retraining pipeline, feature store, and canary model rollout system.",
                "tech_tags": ["Python", "PostgreSQL", "Docker", "FastAPI / Flask"],
                "modules": [
                    {
                        "phase_number": 1,
                        "title": "Data Orchestration & Feature Pipelines",
                        "module_type": "Core",
                        "hours": 26,
                        "topics": ["DAG Scheduling", "Schema Evolution", "Idempotent Backfills"],
                        "assignment": "Build a reproducible daily feature pipeline with lineage tracking.",
                    },
                    {
                        "phase_number": 2,
                        "title": "Model Monitoring & Drift Detection",
                        "module_type": "Core",
                        "hours": 24,
                        "topics": ["PSI & KS Drift Metrics", "Shadow Deployments", "Automated Rollbacks"],
                        "assignment": "Implement drift alerts wired to PostgreSQL metric snapshots.",
                    },
                    {
                        "phase_number": 3,
                        "title": "Capstone: Production MLOps Platform",
                        "module_type": "Capstone",
                        "hours": 30,
                        "topics": ["Containerized Serving", "Latency & Cost Profiling", "Architecture Defense"],
                        "assignment": "Deliver a fault-tolerant inference service with CI/CD.",
                    },
                ],
            },
        },
    },
    {
        "slug": "cloud-devops",
        "short_label": "Cloud & DevOps",
        "title": "Cloud Infrastructure & DevOps",
        "hero_highlight": "Cloud Infrastructure & DevOps",
        "summary": "Automate Linux servers, Docker containers, CI/CD pipelines, and cloud-native deployments.",
        "display_order": 3,
        "levels": {
            "Beginner": {
                "duration_weeks": 12,
                "format_label": "12 Weeks • Live Labs",
                "capstone_title": "Automated Multi-Container Web Stack",
                "capstone_description": "Containerized React + Flask + PostgreSQL stack with Nginx reverse proxy and SSL.",
                "tech_tags": ["Linux", "Docker", "Nginx", "GitHub Actions"],
                "modules": [
                    {
                        "phase_number": 1,
                        "title": "Linux Administration & Networking",
                        "module_type": "Core",
                        "hours": 26,
                        "topics": ["systemd, Permissions & SSH", "DNS, TLS & Reverse Proxies", "Bash Scripting"],
                        "assignment": "Harden a Linux VM and configure Nginx with automated TLS.",
                    },
                    {
                        "phase_number": 2,
                        "title": "Docker & Multi-Service Orchestration",
                        "module_type": "Core",
                        "hours": 28,
                        "topics": ["Multi-Stage Dockerfiles", "Docker Compose Networks & Volumes", "PostgreSQL Backup Automation"],
                        "assignment": "Containerize a full-stack app with persistent Postgres volumes.",
                    },
                    {
                        "phase_number": 3,
                        "title": "CI/CD Pipelines with GitHub Actions",
                        "module_type": "Core",
                        "hours": 22,
                        "topics": ["Automated Linting & Tests", "Image Registry Publishing", "Zero-Downtime Restarts"],
                        "assignment": "Create a push-to-deploy pipeline with rollback support.",
                    },
                    {
                        "phase_number": 4,
                        "title": "Capstone: Production Cloud Stack",
                        "module_type": "Capstone",
                        "hours": 24,
                        "topics": ["Health Checks & Log Rotation", "Secrets Management", "Live Incident Drill"],
                        "assignment": "Deploy and recover a simulated production outage live.",
                    },
                ],
            },
            "Intermediate": {
                "duration_weeks": 10,
                "format_label": "10 Weeks • IaC & K8s",
                "capstone_title": "Terraform-Provisioned Kubernetes Cluster",
                "capstone_description": "Infrastructure-as-Code deployment running autoscaled services and managed PostgreSQL.",
                "tech_tags": ["Terraform", "Kubernetes", "Docker", "Prometheus"],
                "modules": [
                    {
                        "phase_number": 1,
                        "title": "Infrastructure as Code with Terraform",
                        "module_type": "Core",
                        "hours": 26,
                        "topics": ["Modules & Remote State", "VPC & Security Groups", "Managed RDS / Postgres"],
                        "assignment": "Provision a reproducible staging environment via Terraform.",
                    },
                    {
                        "phase_number": 2,
                        "title": "Kubernetes Workloads & Observability",
                        "module_type": "Core",
                        "hours": 30,
                        "topics": ["Deployments, Ingress & HPA", "Prometheus & Grafana", "Liveness & Readiness Probes"],
                        "assignment": "Configure autoscaling and alert rules for API latency spikes.",
                    },
                    {
                        "phase_number": 3,
                        "title": "Capstone: Resilient K8s Platform",
                        "module_type": "Capstone",
                        "hours": 24,
                        "topics": ["Blue/Green Rollouts", "Secrets & RBAC", "Reliability Review"],
                        "assignment": "Ship a Terraform + K8s blueprint with full monitoring.",
                    },
                ],
            },
            "Advanced": {
                "duration_weeks": 8,
                "format_label": "8 Weeks • SRE",
                "capstone_title": "Multi-Region SRE & Disaster Recovery Mesh",
                "capstone_description": "Automated failover, chaos testing, and SLO error-budget alerting for enterprise workloads.",
                "tech_tags": ["Kubernetes", "Terraform", "OpenTelemetry", "PostgreSQL"],
                "modules": [
                    {
                        "phase_number": 1,
                        "title": "SLOs, Error Budgets & Chaos Engineering",
                        "module_type": "Core",
                        "hours": 24,
                        "topics": ["Latency Percentiles & Burn Alerts", "Fault Injection", "Postmortem Culture"],
                        "assignment": "Define SLO dashboards and run a controlled database failover.",
                    },
                    {
                        "phase_number": 2,
                        "title": "Security & Supply-Chain Hardening",
                        "module_type": "Core",
                        "hours": 22,
                        "topics": ["Image Signing & SBOMs", "Network Policies", "Least-Privilege IAM"],
                        "assignment": "Audit and remediate container vulnerabilities in CI.",
                    },
                    {
                        "phase_number": 3,
                        "title": "Capstone: Enterprise SRE Readiness",
                        "module_type": "Capstone",
                        "hours": 24,
                        "topics": ["Disaster Recovery Runbooks", "Load & Failover Verification", "Principal Review"],
                        "assignment": "Demonstrate RPO < 60s and RTO < 5m in a live drill.",
                    },
                ],
            },
        },
    },
    {
        "slug": "mobile-flutter",
        "short_label": "Mobile (Flutter)",
        "title": "Cross-Platform Mobile Engineering (Flutter)",
        "hero_highlight": "Cross-Platform Mobile (Flutter)",
        "summary": "Ship native-speed Android & iOS apps using Dart 3, Flutter, and Flask/PostgreSQL backends.",
        "display_order": 4,
        "levels": {
            "Beginner": {
                "duration_weeks": 14,
                "format_label": "14 Weeks • Live Labs",
                "capstone_title": "Campus Attendance & Student Companion App",
                "capstone_description": "Offline-capable Flutter app synced with a Flask + PostgreSQL attendance API.",
                "tech_tags": ["Flutter", "Dart 3", "Python Flask", "PostgreSQL"],
                "modules": [
                    {
                        "phase_number": 1,
                        "title": "Dart 3 & Flutter UI Foundations",
                        "module_type": "Core",
                        "hours": 28,
                        "topics": ["Dart 3 Sound Null Safety", "Responsive Layouts & Material 3", "Navigation & Forms"],
                        "assignment": "Build a multi-screen student schedule and profile UI.",
                    },
                    {
                        "phase_number": 2,
                        "title": "State Management & REST Integration",
                        "module_type": "Core",
                        "hours": 32,
                        "topics": ["Riverpod / Provider Patterns", "HTTP Client & Token Refresh", "Local Caching"],
                        "assignment": "Connect the Flutter client to live Flask REST endpoints.",
                    },
                    {
                        "phase_number": 3,
                        "title": "Device Features & Testing",
                        "module_type": "Core",
                        "hours": 24,
                        "topics": ["QR Check-In & Push Notifications", "Widget & Unit Testing", "Play Store Build Config"],
                        "assignment": "Write widget tests covering login and attendance check-in.",
                    },
                    {
                        "phase_number": 4,
                        "title": "Capstone: Student Companion App",
                        "module_type": "Capstone",
                        "hours": 26,
                        "topics": ["Offline Queue Sync", "Release APK Signing", "Code Review"],
                        "assignment": "Deliver a tested APK integrated with PostgreSQL.",
                    },
                ],
            },
            "Intermediate": {
                "duration_weeks": 10,
                "format_label": "10 Weeks • Production Mobile",
                "capstone_title": "Field Service & Live Dispatch Mobile Suite",
                "capstone_description": "Real-time location/status updates, background sync, and role-based admin dashboard.",
                "tech_tags": ["Flutter", "Dart 3", "WebSockets", "PostgreSQL"],
                "modules": [
                    {
                        "phase_number": 1,
                        "title": "Clean Architecture & Offline-First Sync",
                        "module_type": "Core",
                        "hours": 26,
                        "topics": ["Repository Pattern", "SQLite / Drift Local Store", "Conflict Resolution"],
                        "assignment": "Implement offline-first task updates with automatic retry.",
                    },
                    {
                        "phase_number": 2,
                        "title": "Animations, Accessibility & Profiling",
                        "module_type": "Core",
                        "hours": 24,
                        "topics": ["60fps Impeller Profiling", "Semantics & Screen Readers", "Deep Linking"],
                        "assignment": "Eliminate frame jank and pass Flutter accessibility checks.",
                    },
                    {
                        "phase_number": 3,
                        "title": "Capstone: Live Dispatch Suite",
                        "module_type": "Capstone",
                        "hours": 28,
                        "topics": ["CI/CD with Fastlane", "Crash Telemetry", "Production Review"],
                        "assignment": "Ship an offline-resilient mobile app with live telemetry.",
                    },
                ],
            },
            "Advanced": {
                "duration_weeks": 8,
                "format_label": "8 Weeks • Native & Scale",
                "capstone_title": "Enterprise Fintech / EdTech Super-App SDK",
                "capstone_description": "Modular micro-app architecture with custom platform channels, biometrics, and CI release trains.",
                "tech_tags": ["Flutter", "Dart 3", "Kotlin / Swift", "PostgreSQL"],
                "modules": [
                    {
                        "phase_number": 1,
                        "title": "Platform Channels & Native Bridges",
                        "module_type": "Core",
                        "hours": 22,
                        "topics": ["MethodChannel & Pigeon", "Biometric Auth & Keystore", "Background Services"],
                        "assignment": "Build a typed native biometric verification bridge.",
                    },
                    {
                        "phase_number": 2,
                        "title": "Modular Monorepos & Release Automation",
                        "module_type": "Core",
                        "hours": 20,
                        "topics": ["Melos Package Workspaces", "Golden Visual Tests", "Staged Rollouts"],
                        "assignment": "Set up a Melos monorepo with automated golden tests.",
                    },
                    {
                        "phase_number": 3,
                        "title": "Capstone: Modular Enterprise App",
                        "module_type": "Capstone",
                        "hours": 26,
                        "topics": ["Security Audit", "Memory & Startup Optimization", "Architecture Defense"],
                        "assignment": "Achieve <1.2s cold start and pass security checklist.",
                    },
                ],
            },
        },
    },
]


def seed_database():
    """Idempotently create tables and seed curriculum tracks, levels, and modules."""
    db.create_all()

    if Track.query.first() is not None:
        print("Database already seeded. Skipping.")
        return

    for track_item in CURRICULUM_DATA:
        track = Track(
            slug=track_item["slug"],
            short_label=track_item["short_label"],
            title=track_item["title"],
            hero_highlight=track_item["hero_highlight"],
            summary=track_item["summary"],
            display_order=track_item["display_order"],
        )
        db.session.add(track)
        db.session.flush()

        for level_name, level_data in track_item["levels"].items():
            track_level = TrackLevel(
                track_id=track.id,
                level=level_name,
                duration_weeks=level_data["duration_weeks"],
                format_label=level_data["format_label"],
                capstone_title=level_data["capstone_title"],
                capstone_description=level_data["capstone_description"],
                tech_tags=level_data["tech_tags"],
            )
            db.session.add(track_level)
            db.session.flush()

            for mod_data in level_data["modules"]:
                module = Module(
                    track_level_id=track_level.id,
                    phase_number=mod_data["phase_number"],
                    title=mod_data["title"],
                    module_type=mod_data["module_type"],
                    hours=mod_data["hours"],
                    topics=mod_data["topics"],
                    assignment=mod_data["assignment"],
                )
                db.session.add(module)

    db.session.commit()
    print("Seeded IIT Academy curriculum data.")


if __name__ == "__main__":
    app = create_app()
    with app.app_context():
        seed_database()
