export const PROJECT_CATEGORIES = [
  { id: 'full-stack', label: 'Full Stack', icon: 'code', subtitle: 'End-to-end web systems combining responsive frontends, REST APIs, and relational databases.' },
  { id: 'ui-ux-design', label: 'UI/UX Design', icon: 'palette', subtitle: 'Research-backed interfaces, design systems, and accessible prototypes ready for handoff.' },
  { id: 'mobile-app', label: 'Mobile App', icon: 'smartphone', subtitle: 'Phone apps with a React screen, a Flask API and a build for Android and iPhone.' },
  { id: 'cloud-computing', label: 'Cloud Computing', icon: 'cloud', subtitle: 'Production infrastructure, CI/CD automation, container orchestration, and observability.' },
  { id: 'digital-marketing', label: 'Digital Marketing', icon: 'megaphone', subtitle: 'Full-funnel growth campaigns, SEO audits, paid acquisition, and analytics reporting.' },
  { id: 'data-analytics', label: 'Data Analytics', icon: 'bar-chart', subtitle: 'Actionable dashboards, SQL pipelines, and business intelligence stories from raw data.' },
  { id: 'software-testing', label: 'Software Testing', icon: 'bug', subtitle: 'Manual QA plans, automated UI/API suites, and performance checks for reliable releases.' },
  { id: 'ai-ml', label: 'AI and ML', icon: 'brain', subtitle: 'Practical machine learning, NLP, computer vision, and RAG applications deployed end to end.' },
  { id: 'graphic-design', label: 'Graphic Design', icon: 'pen-tool', subtitle: 'Brand identities, campaign creatives, print collateral, and visual storytelling kits.' },
];

export const ROLE_FILTERS_BY_CATEGORY = {
  'full-stack': ['Frontend Developer', 'Backend Developer', 'Full Stack Engineer', 'API Developer', 'Database Engineer', 'System Architect'],
  'ui-ux-design': ['UX Researcher', 'UI Designer', 'Product Designer', 'Interaction Designer', 'Design System Lead', 'Accessibility Specialist'],
  'mobile-app': ['Android Developer', 'Flutter Developer', 'React Native Developer', 'iOS Developer', 'Mobile UI Developer', 'Mobile Backend Developer'],
  'cloud-computing': ['AWS Engineer', 'DevOps Engineer', 'Kubernetes Admin', 'Terraform Engineer', 'SRE Specialist', 'Security Engineer'],
  'digital-marketing': ['SEO Specialist', 'Paid Ads Strategist', 'Social Media Manager', 'Email Marketer', 'Analytics Lead', 'Content Strategist'],
  'data-analytics': ['BI Developer', 'SQL Analyst', 'Python Analyst', 'Data Storyteller', 'Reporting Specialist', 'ETL Developer'],
  'software-testing': ['Manual QA', 'Selenium Automation', 'API Tester', 'Playwright Engineer', 'Performance Tester', 'Mobile QA'],
  'ai-ml': ['ML Engineer', 'NLP Developer', 'Computer Vision', 'GenAI / RAG Engineer', 'Data Scientist', 'MLOps Engineer'],
  'graphic-design': ['Brand Designer', 'Social Media Designer', 'Print Designer', 'Packaging Designer', 'Illustrator', 'Presentation Designer'],
};

export const PROJECTS_BY_CATEGORY = {
  'full-stack': [
    {
      title: 'Learning Management System (LMS)',
      summary: 'Role-based course authoring, batch scheduling, lessons, assignments, and learner progress tracking.',
      stack: ['React', 'Python', 'Flask', 'PostgreSQL'],
    },
    {
      title: 'Hospital Management System',
      summary: 'End-to-end clinical administration for patient intake, appointments, wards, and billing records.',
      stack: ['Java', 'Spring Boot', 'Hibernate', 'MySQL'],
    },
    {
      title: 'Billing & POS System',
      summary: 'Transactional sales desk software linking GST invoicing, catalog pricing, and live inventory updates.',
      stack: ['Java', 'Spring Boot', 'PostgreSQL', 'JWT'],
    },
    {
      title: 'Event & Ticketing Platform',
      summary: 'Online registration portal with seat allocation, digital passes, and QR check-in verification.',
      stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    },
    {
      title: 'PDF Studio Web Utility',
      summary: 'Browser-based document pipeline to merge, split, compress, and download PDFs safely.',
      stack: ['Python', 'Flask', 'PyPDF', 'REST API'],
    },
    {
      title: 'E-Commerce Storefront & Admin',
      summary: 'Multi-category online store featuring cart logic, order lifecycle, coupons, and stock control.',
      stack: ['React', 'Spring Boot', 'PostgreSQL', 'Stripe'],
    },
    {
      title: 'Employee Payroll & HR Portal',
      summary: 'Attendance logs, leave approvals, salary slip generation, and department role hierarchies.',
      stack: ['Python', 'Django', 'PostgreSQL', 'Bootstrap'],
    },
    {
      title: 'Real-Time Chat & Team Workspace',
      summary: 'Instant messaging channels, file sharing, online presence, and notification alerts.',
      stack: ['React', 'Node.js', 'Socket.IO', 'Redis'],
    },
    {
      title: 'Job Board & Applicant Tracker',
      summary: 'Employer postings, resume uploads, interview stages, and candidate screening workflows.',
      stack: ['React', 'Flask', 'SQLAlchemy', 'PostgreSQL'],
    },
    {
      title: 'Property Listing & Booking Portal',
      summary: 'Map-ready rental listings, availability calendars, inquiry routing, and host dashboards.',
      stack: ['Next.js', 'Node.js', 'Prisma', 'PostgreSQL'],
    },
    {
      title: 'Restaurant Ordering & Kitchen Display',
      summary: 'QR table menu, order routing to kitchen screens, billing splits, and daily sales reports.',
      stack: ['React', 'Express', 'MySQL', 'REST API'],
    },
    {
      title: 'Helpdesk & Support Ticketing System',
      summary: 'SLA tracking, ticket assignment queues, canned replies, and customer satisfaction logs.',
      stack: ['React', 'Spring Boot', 'MySQL', 'JWT'],
    },
    {
      title: 'Inventory & Warehouse Tracker',
      summary: 'SKU barcode lookup, supplier purchase orders, stock movement audits, and reorder alerts.',
      stack: ['Python', 'Django', 'PostgreSQL', 'Celery'],
    },
    {
      title: 'Online Exam & Assessment Portal',
      summary: 'Timed quizzes, auto-grading engine, question banks, and downloadable score reports.',
      stack: ['React', 'Flask', 'SQLAlchemy', 'MySQL'],
    },
    {
      title: 'Personal Finance & Expense App',
      summary: 'Income and expense ledgers, monthly budget caps, category charts, and CSV export.',
      stack: ['React', 'Node.js', 'PostgreSQL', 'Chart.js'],
    },
  ],
  'ui-ux-design': [
    {
      title: 'Interactive Flip Book Reader',
      summary: 'Accessible digital publication viewer with page spreads, zoom controls, and keyboard navigation.',
      stack: ['Figma', 'Prototyping', 'Motion UI', 'WCAG'],
    },
    {
      title: 'SaaS Design System & Tokens',
      summary: 'Scalable Figma component kit with color, spacing, typography tokens, and interaction states.',
      stack: ['Figma', 'Auto Layout', 'Variables', 'Handoff'],
    },
    {
      title: 'E-Commerce Checkout Redesign',
      summary: 'Frictionless multi-step checkout focused on cart clarity, trust signals, and mobile ergonomics.',
      stack: ['Figma', 'User Flows', 'Wireframing', 'A/B Test'],
    },
    {
      title: 'EdTech Student Dashboard UI',
      summary: 'Clean learning workspace displaying progress rings, upcoming classes, and quiz deadlines.',
      stack: ['Figma', 'Info Arch', 'Components', 'Prototype'],
    },
    {
      title: 'Healthcare Appointment Booking Flow',
      summary: 'Empathetic patient journey covering symptom triage, doctor selection, and slot confirmation.',
      stack: ['Figma', 'Research', 'Personas', 'Usability'],
    },
    {
      title: 'FinTech Mobile Banking Concept',
      summary: 'Trust-first account overview, instant transfer UX, spending insights, and card controls.',
      stack: ['Figma', 'Micro-UI', 'Dark Mode', 'Prototype'],
    },
    {
      title: 'Travel & Hotel Discovery App',
      summary: 'Search filters, map-card switching, amenity comparison, and transparent price breakdown.',
      stack: ['Figma', 'Wireframes', 'Card UI', 'Responsive'],
    },
    {
      title: 'Food Delivery Live Order Tracking',
      summary: 'Effortless menu browsing, customization sheets, and real-time rider progress timeline.',
      stack: ['Figma', 'Interaction', 'Mobile UX', 'Prototype'],
    },
    {
      title: 'Job Portal Candidate Experience',
      summary: 'Guided profile onboarding, saved searches, one-click apply, and status tracker screens.',
      stack: ['Figma', 'User Journey', 'Forms UX', 'Testing'],
    },
    {
      title: 'Fitness & Habit Tracker Interface',
      summary: 'Motivational daily streaks, workout logging controls, and clear weekly progress charts.',
      stack: ['Figma', 'Color Theory', 'Data Viz', 'Prototype'],
    },
    {
      title: 'Smart Home Control Panel',
      summary: 'Quick-toggle room scenes, energy usage cards, and accessible night-time dimming controls.',
      stack: ['Figma', 'IoT UX', 'Accessibility', 'States'],
    },
    {
      title: 'CRM Sales Pipeline Workspace',
      summary: 'Kanban deal board, lead detail drawers, quick notes, and keyboard-first navigation UX.',
      stack: ['Figma', 'B2B UX', 'Tables', 'Components'],
    },
    {
      title: 'Event Booking & Seat Map UI',
      summary: 'Interactive venue seat picker with tier legends, hold timers, and mobile pass wallet.',
      stack: ['Figma', 'Spatial UI', 'Prototype', 'Usability'],
    },
    {
      title: 'Podcast & Audio Streaming Player',
      summary: 'Mini-player persistence, queue management, sleep timer, and transcript sync layout.',
      stack: ['Figma', 'Media UX', 'Auto Layout', 'Handoff'],
    },
    {
      title: 'Accessibility Audit & Redesign Case Study',
      summary: 'Before/after contrast, focus order, and screen-reader hierarchy fixes for a live web app.',
      stack: ['WCAG 2.2', 'Contrast', 'ARIA Specs', 'Figma'],
    },
  ],
  'mobile-app': [
    {
      role: 'Android Developer',
      title: 'Live College Bus Tracker App',
      summary: 'Students wait without knowing where the bus is',
      stack: ['React', 'Flask API', 'Android', 'Google Maps'],
    },
    {
      role: 'Flutter Developer',
      title: 'Doctor Appointment and Reminder App',
      summary: 'Patients forget their visit date',
      stack: ['Flutter', 'Dart', 'Flask API', 'Notifications'],
    },
    {
      role: 'React Native Developer',
      title: 'Nearby Grocery Delivery App',
      summary: 'Working families have no time to shop',
      stack: ['React Native', 'Flask API', 'Maps', 'Cart'],
    },
    {
      role: 'Android Developer',
      title: 'Location-based Staff Attendance App',
      summary: 'Fake attendance when staff work outside',
      stack: ['React', 'Flask API', 'Android', 'GPS'],
    },
    {
      role: 'Mobile UI Developer',
      title: 'Daily Spending Control App',
      summary: 'Small daily expenses are not noticed',
      stack: ['React', 'Flask API', 'Charts', 'Mobile UI'],
    },
    {
      role: 'React Native Developer',
      title: 'Canteen Pre-order App',
      summary: 'Break time is lost standing in the queue',
      stack: ['React Native', 'Flask API', 'Order Queue', 'Payments'],
    },
    {
      role: 'Flutter Developer',
      title: 'QR Event Entry App',
      summary: 'Manual ticket checking is slow',
      stack: ['Flutter', 'Flask API', 'QR Scanner', 'Auth'],
    },
    {
      role: 'iOS Developer',
      title: 'Spoken English Practice App',
      summary: 'Students are shy to practise in class',
      stack: ['React', 'Flask API', 'iOS', 'Audio'],
    },
    {
      role: 'Mobile Backend Developer',
      title: 'Delivery Route and Proof App',
      summary: 'Customers say the parcel did not come',
      stack: ['Flask API', 'PostgreSQL', 'Maps', 'Photo Proof'],
    },
    {
      role: 'Android Developer',
      title: 'Public Complaint Photo App',
      summary: 'Road and water problems are not reported properly',
      stack: ['React', 'Flask API', 'Android', 'Camera'],
    },
    {
      role: 'iOS Developer',
      title: 'Medicine Reminder App for Elders',
      summary: 'Elders forget tablets on time',
      stack: ['React', 'Flask API', 'iOS', 'Reminders'],
    },
    {
      role: 'Mobile Backend Developer',
      title: 'Trusted Home Service Booking App',
      summary: 'It is hard to find a good electrician or plumber',
      stack: ['Flask API', 'PostgreSQL', 'Booking', 'Ratings'],
    },
    {
      role: 'Mobile Backend Developer',
      title: 'Emergency Blood Donor Finder App',
      summary: 'Families search for donors at the last minute',
      stack: ['Flask API', 'PostgreSQL', 'Location', 'Alerts'],
    },
    {
      role: 'Flutter Developer',
      title: 'School to Parent Update App',
      summary: 'Parents miss homework and notices',
      stack: ['Flutter', 'Flask API', 'Push Alerts', 'Feeds'],
    },
    {
      role: 'Mobile UI Developer',
      title: 'Turf Slot Booking App',
      summary: 'Two teams get the same slot by phone booking',
      stack: ['React', 'Flask API', 'Calendar', 'Mobile UI'],
    },
  ],
  'cloud-computing': [
    {
      title: 'Auto-Scaled Web App on AWS',
      summary: 'Load-balanced EC2 cluster inside a custom VPC with Auto Scaling Groups and RDS.',
      stack: ['AWS EC2', 'ALB', 'VPC', 'RDS'],
    },
    {
      title: 'CI/CD Pipeline with GitHub Actions',
      summary: 'Automated lint, test, Docker build, and zero-downtime deployment workflow on every push.',
      stack: ['GitHub Actions', 'Docker', 'AWS', 'Nginx'],
    },
    {
      title: 'Serverless Image Processing Pipeline',
      summary: 'Event-driven S3 upload trigger invoking Lambda to resize, compress, and archive media.',
      stack: ['AWS S3', 'Lambda', 'IAM', 'CloudWatch'],
    },
    {
      title: 'Infrastructure as Code with Terraform',
      summary: 'Version-controlled VPC, subnets, security groups, and compute provisioned via Terraform.',
      stack: ['Terraform', 'AWS', 'HCL', 'Git'],
    },
    {
      title: 'Kubernetes Microservices Cluster',
      summary: 'Deploy multi-service APIs with rolling updates, ingress routing, and horizontal pod scaling.',
      stack: ['Kubernetes', 'Docker', 'Helm', 'Nginx'],
    },
    {
      title: 'Static Site Hosting with CDN & SSL',
      summary: 'Global S3 + CloudFront distribution with custom DNS routing and automated HTTPS certs.',
      stack: ['S3', 'CloudFront', 'Route 53', 'ACM'],
    },
    {
      title: 'Centralized Logging & Monitoring Stack',
      summary: 'Real-time metrics dashboards, uptime checks, and threshold alerts for production APIs.',
      stack: ['Prometheus', 'Grafana', 'CloudWatch', 'Linux'],
    },
    {
      title: 'Containerized Flask + Postgres Stack',
      summary: 'Multi-container local and cloud deployment using Docker Compose and persistent volumes.',
      stack: ['Docker', 'Compose', 'Flask', 'PostgreSQL'],
    },
    {
      title: 'Serverless REST API with API Gateway',
      summary: 'Scalable CRUD backend built on Lambda and DynamoDB with IAM least-privilege policies.',
      stack: ['API Gateway', 'Lambda', 'DynamoDB', 'IAM'],
    },
    {
      title: 'Automated Database Backup & Recovery',
      summary: 'Scheduled snapshots, cross-region replication checks, and tested restore procedures.',
      stack: ['AWS RDS', 'S3', 'Cron', 'Bash'],
    },
    {
      title: 'Cloud Cost Optimization Audit',
      summary: 'Rightsizing unused instances, storage lifecycle rules, and budget alert automation.',
      stack: ['AWS Budgets', 'S3 Lifecycle', 'EC2', 'IAM'],
    },
    {
      title: 'Reverse Proxy & Rate-Limited Gateway',
      summary: 'Production Nginx gateway handling SSL termination, caching, gzip, and request throttling.',
      stack: ['Nginx', 'Linux', 'Certbot', 'Firewall'],
    },
    {
      title: 'Secrets Management Integration',
      summary: 'Remove hardcoded credentials using cloud parameter stores and runtime injection.',
      stack: ['Secrets Manager', 'IAM', 'Docker', 'CI/CD'],
    },
    {
      title: 'Blue-Green Zero-Downtime Deployment',
      summary: 'Traffic shifting strategy allowing instant rollbacks with automated health checks.',
      stack: ['Docker', 'ALB', 'GitHub Actions', 'AWS'],
    },
    {
      title: 'Multi-Environment Staging Setup',
      summary: 'Isolated dev, staging, and production stacks with automated promotion gates.',
      stack: ['Terraform', 'GitHub', 'AWS', 'Docker'],
    },
  ],
  'digital-marketing': [
    {
      title: 'Local SEO Audit & Ranking Plan',
      summary: 'Complete Google Business optimization, keyword mapping, and on-page fixes for a local brand.',
      stack: ['SEO', 'GSC', 'Keywords', 'GMB'],
    },
    {
      title: 'Meta Ads Lead Generation Funnel',
      summary: 'Full-funnel Facebook and Instagram ad creatives, targeting cohorts, and lead form setup.',
      stack: ['Meta Ads', 'Pixel', 'Copywriting', 'CRM'],
    },
    {
      title: 'Google Search Ads Campaign',
      summary: 'High-intent keyword groups, negative keyword hygiene, extensions, and conversion tracking.',
      stack: ['Google Ads', 'GA4', 'GTM', 'SEM'],
    },
    {
      title: '30-Day Social Media Content Calendar',
      summary: 'Structured Reels, carousel, and story plan aligned to brand pillars and engagement goals.',
      stack: ['Instagram', 'LinkedIn', 'Canva', 'Strategy'],
    },
    {
      title: 'Email Drip Automation Sequence',
      summary: 'Welcome, nurture, and re-engagement flows with segmented lists and open-rate testing.',
      stack: ['Mailchimp', 'Automation', 'A/B Test', 'Copy'],
    },
    {
      title: 'Landing Page Conversion Audit',
      summary: 'CRO wireframe recommendations covering headline hierarchy, proof placement, and CTA flow.',
      stack: ['CRO', 'Heatmaps', 'GA4', 'UX Copy'],
    },
    {
      title: 'E-Commerce Retargeting Strategy',
      summary: 'Dynamic abandoned-cart and browse-abandonment audiences across search and social.',
      stack: ['Meta Pixel', 'Google Ads', 'ROAS', 'Funnels'],
    },
    {
      title: 'YouTube Channel Growth Blueprint',
      summary: 'Search-friendly titles, thumbnail testing, retention hooks, and playlist structuring.',
      stack: ['YouTube SEO', 'Analytics', 'Scripting', 'Thumbnails'],
    },
    {
      title: 'Competitor Digital Benchmarking',
      summary: 'Side-by-side audit of organic traffic, ad library creatives, backlinks, and positioning.',
      stack: ['SEMrush', 'Ad Library', 'Excel', 'Strategy'],
    },
    {
      title: 'GA4 & Tag Manager Tracking Setup',
      summary: 'Custom event tags for button clicks, form submits, scroll depth, and funnel attribution.',
      stack: ['GA4', 'GTM', 'UTM Tags', 'Events'],
    },
    {
      title: 'Influencer Outreach Campaign Plan',
      summary: 'Creator shortlisting, brief templates, promo codes, and ROI tracking spreadsheet.',
      stack: ['Outreach', 'Tracking', 'Budgeting', 'KPIs'],
    },
    {
      title: 'Technical SEO Crawl & Fix Report',
      summary: 'Resolve broken links, schema markup, Core Web Vitals, sitemap, and mobile usability gaps.',
      stack: ['Screaming Frog', 'Schema', 'CWV', 'SEO'],
    },
    {
      title: 'B2B LinkedIn Thought-Leadership Plan',
      summary: 'Founder positioning, carousel frameworks, outbound messaging, and lead magnet hooks.',
      stack: ['LinkedIn', 'B2B Copy', 'Funnels', 'Analytics'],
    },
    {
      title: 'WhatsApp Broadcast Campaign Flow',
      summary: 'Opt-in messaging sequences for webinar reminders, offers, and post-enquiry follow-ups.',
      stack: ['WhatsApp API', 'Copy', 'Retention', 'KPIs'],
    },
    {
      title: 'Monthly Marketing Performance Deck',
      summary: 'Executive Looker Studio dashboard blending spend, CPL, CAC, and organic growth trends.',
      stack: ['Looker Studio', 'GA4', 'Sheets', 'Reporting'],
    },
  ],
  'data-analytics': [
    {
      title: 'Sales Performance Power BI Dashboard',
      summary: 'Interactive regional revenue, margin, and target-vs-actual dashboard with drill-throughs.',
      stack: ['Power BI', 'DAX', 'SQL', 'Excel'],
    },
    {
      title: 'Customer Churn Analysis Report',
      summary: 'Cohort retention tracking, churn risk drivers, and actionable renewal recommendations.',
      stack: ['Python', 'Pandas', 'SQL', 'Power BI'],
    },
    {
      title: 'E-Commerce Funnel Conversion Analysis',
      summary: 'Drop-off breakdown from product view to checkout with device and channel segmentation.',
      stack: ['SQL', 'GA4', 'Excel', 'Looker Studio'],
    },
    {
      title: 'HR Attrition & Workforce Analytics',
      summary: 'Department turnover metrics, tenure patterns, and satisfaction survey visualizations.',
      stack: ['Power BI', 'DAX', 'Excel', 'Storytelling'],
    },
    {
      title: 'Healthcare Patient Flow Dashboard',
      summary: 'Wait times, bed occupancy rates, department load, and monthly appointment trends.',
      stack: ['Tableau', 'SQL', 'Excel', 'KPI Design'],
    },
    {
      title: 'Supply Chain & Inventory Analytics',
      summary: 'Lead-time variance, stockout frequency, supplier reliability, and reorder forecasting.',
      stack: ['SQL', 'Python', 'Power BI', 'DAX'],
    },
    {
      title: 'Financial P&L Executive Report',
      summary: 'Automated monthly income statement, expense variance, and cashflow waterfall visuals.',
      stack: ['Excel', 'Power Query', 'Power BI', 'Finance'],
    },
    {
      title: 'Marketing Campaign ROI Dashboard',
      summary: 'Multi-channel attribution comparing CPC, CPL, conversion rate, and revenue per campaign.',
      stack: ['Power BI', 'SQL', 'Sheets', 'Analytics'],
    },
    {
      title: 'Retail Basket & Cross-Sell Analysis',
      summary: 'Identify high-frequency product pairings and seasonal bundle opportunities using SQL.',
      stack: ['SQL', 'Python', 'Pandas', 'Excel'],
    },
    {
      title: 'IPL / Sports Statistics Explorer',
      summary: 'Player efficiency metrics, venue scoring trends, and season comparison visuals.',
      stack: ['Python', 'Matplotlib', 'Power BI', 'SQL'],
    },
    {
      title: 'Student Performance Analytics Portal',
      summary: 'Attendance vs grade correlation, module completion rates, and early intervention flags.',
      stack: ['Power BI', 'Excel', 'SQL', 'DAX'],
    },
    {
      title: 'Social Media Engagement Tracker',
      summary: 'Reach, save rate, posting-time performance, and follower growth trends across platforms.',
      stack: ['Looker Studio', 'Sheets', 'Analytics', 'KPIs'],
    },
    {
      title: 'Loan Default Risk Analysis',
      summary: 'Descriptive risk profiling across credit bands, income brackets, and repayment history.',
      stack: ['SQL', 'Python', 'Seaborn', 'Power BI'],
    },
    {
      title: 'Automated Data Cleaning Pipeline',
      summary: 'Power Query and Pandas workflow removing duplicates, fixing types, and logging anomalies.',
      stack: ['Python', 'Pandas', 'Power Query', 'CSV'],
    },
    {
      title: 'Executive KPI Scorecard Suite',
      summary: 'Single-page leadership report combining north-star metrics, alerts, and YoY benchmarks.',
      stack: ['Power BI', 'Tableau', 'DAX', 'SQL'],
    },
  ],
  'software-testing': [
    {
      title: 'E-Commerce Checkout Test Suite',
      summary: 'End-to-end automated Selenium flows covering cart, coupons, payments, and order confirmation.',
      stack: ['Selenium', 'Java', 'TestNG', 'Maven'],
    },
    {
      title: 'REST API Automation Framework',
      summary: 'Reusable Postman and Rest Assured suite verifying status codes, schemas, and auth tokens.',
      stack: ['Postman', 'Rest Assured', 'JSON', 'CI/CD'],
    },
    {
      title: 'LMS Manual Test Plan & Cases',
      summary: 'Structured test scenarios, boundary checks, defect logs, and traceability matrix.',
      stack: ['Test Plan', 'Jira', 'Excel', 'RTM'],
    },
    {
      title: 'Playwright Cross-Browser Testing',
      summary: 'Fast parallel UI checks across Chromium, Firefox, and WebKit with trace recordings.',
      stack: ['Playwright', 'TypeScript', 'HTML Report', 'CI'],
    },
    {
      title: 'API Load & Stress Testing',
      summary: 'JMeter test plans simulating peak traffic to measure latency, throughput, and error rates.',
      stack: ['JMeter', 'HTTP', 'Reporting', 'Perf'],
    },
    {
      title: 'Mobile App Testing on Android',
      summary: 'Device compatibility, gesture flows, network loss handling, and crash log triage.',
      stack: ['Appium', 'Android', 'Jira', 'ADB'],
    },
    {
      title: 'BDD Cucumber Automation Suite',
      summary: 'Readable Gherkin feature files mapped to modular step definitions and HTML reports.',
      stack: ['Cucumber', 'Java', 'Selenium', 'BDD'],
    },
    {
      title: 'SQL Database Validation Checks',
      summary: 'Verify data integrity, constraints, joins, and backend sync after UI form submissions.',
      stack: ['SQL', 'PostgreSQL', 'ETL Test', 'Excel'],
    },
    {
      title: 'Accessibility Testing Audit',
      summary: 'Automated and keyboard-manual checks for contrast, ARIA labels, and focus traps.',
      stack: ['Lighthouse', 'axe', 'NVDA', 'WCAG'],
    },
    {
      title: 'Regression Suite in Jenkins CI',
      summary: 'Scheduled nightly builds triggering smoke and regression tests with email summaries.',
      stack: ['Jenkins', 'Git', 'TestNG', 'Selenium'],
    },
    {
      title: 'Form Validation & Security Smoke Test',
      summary: 'Negative inputs, XSS sanitization checks, auth bypass probes, and session expiry tests.',
      stack: ['OWASP', 'Postman', 'Manual QA', 'Jira'],
    },
    {
      title: 'Bug Life Cycle & Jira Triage Board',
      summary: 'Severity/priority matrices, reproducible video steps, and sprint verification workflows.',
      stack: ['Jira', 'Agile QA', 'Scrum', 'Docs'],
    },
    {
      title: 'Visual Regression Testing Setup',
      summary: 'Detect unintended CSS shifts across responsive breakpoints using screenshot diffs.',
      stack: ['Playwright', 'Snapshots', 'CI/CD', 'CSS'],
    },
    {
      title: 'Payment Gateway Sandbox QA',
      summary: 'Validate success, failure, timeout, duplicate callback, and refund edge cases.',
      stack: ['Postman', 'Webhooks', 'Manual QA', 'Logs'],
    },
    {
      title: 'Production Smoke Test Checklist',
      summary: 'Concise release-gate checklist verifying login, core flows, SSL, and error monitoring.',
      stack: ['Checklist', 'QA Ops', 'Release', 'Monitoring'],
    },
  ],
  'ai-ml': [
    {
      title: 'Customer Churn Prediction Model',
      summary: 'Supervised classification pipeline predicting at-risk users with feature importance plots.',
      stack: ['Python', 'Scikit-Learn', 'Pandas', 'SHAP'],
    },
    {
      title: 'RAG Document Q&A Assistant',
      summary: 'Upload PDFs and query grounded answers using embeddings, chunking, and vector search.',
      stack: ['Python', 'Embeddings', 'Vector DB', 'LLM API'],
    },
    {
      title: 'House Price Regression App',
      summary: 'End-to-end feature engineering, model tuning, and web deployment for real estate estimates.',
      stack: ['Python', 'XGBoost', 'Flask', 'Pandas'],
    },
    {
      title: 'Spam & Phishing Email Classifier',
      summary: 'NLP preprocessing, TF-IDF vectorization, and evaluation across precision/recall metrics.',
      stack: ['Python', 'NLP', 'Scikit-Learn', 'NLTK'],
    },
    {
      title: 'Product Sentiment Analyzer',
      summary: 'Classify customer reviews as positive, neutral, or negative with trend dashboards.',
      stack: ['Python', 'Transformers', 'Pandas', 'Flask'],
    },
    {
      title: 'Movie Recommendation Engine',
      summary: 'Content-based and collaborative filtering recommending personalized watchlists.',
      stack: ['Python', 'Cosine Sim', 'Pandas', 'Streamlit'],
    },
    {
      title: 'Image Defect Classification CNN',
      summary: 'Transfer learning computer vision model sorting quality-pass vs defective items.',
      stack: ['Python', 'PyTorch', 'OpenCV', 'CNN'],
    },
    {
      title: 'Credit Card Fraud Detection',
      summary: 'Handle imbalanced datasets with SMOTE, anomaly scoring, and ROC-AUC tuning.',
      stack: ['Python', 'Scikit-Learn', 'Imblearn', 'Pandas'],
    },
    {
      title: 'Resume Screening & Skill Matcher',
      summary: 'Parse candidate resumes and rank relevance against job descriptions automatically.',
      stack: ['Python', 'NLP', 'Flask', 'spaCy'],
    },
    {
      title: 'Retail Sales Time-Series Forecast',
      summary: 'Predict upcoming weekly demand using seasonality decomposition and regression baselines.',
      stack: ['Python', 'Prophet', 'Pandas', 'Matplotlib'],
    },
    {
      title: 'Customer Segmentation Clustering',
      summary: 'RFM analysis combined with K-Means clustering to uncover high-value buyer personas.',
      stack: ['Python', 'K-Means', 'Seaborn', 'Pandas'],
    },
    {
      title: 'AI Meeting Notes Summarizer',
      summary: 'Extract concise action items, decisions, and key topics from long transcripts.',
      stack: ['Python', 'LLM API', 'Prompting', 'React'],
    },
    {
      title: 'Handwritten Digit Recognizer',
      summary: 'Interactive drawing canvas backed by a trained neural network predicting digits live.',
      stack: ['Python', 'TensorFlow', 'Keras', 'Web UI'],
    },
    {
      title: 'Fake News Detection Pipeline',
      summary: 'Text cleaning, n-gram features, cross-validation, and explainable prediction scores.',
      stack: ['Python', 'NLP', 'Scikit-Learn', 'Flask'],
    },
    {
      title: 'Voice-to-Text Transcript Utility',
      summary: 'Transcribe recorded audio notes into searchable, timestamped text summaries.',
      stack: ['Python', 'Whisper', 'FastAPI', 'Audio'],
    },
  ],
  'graphic-design': [
    {
      title: 'Brand Identity & Logo System',
      summary: 'Complete logo suite, color palette, typography rules, and usage guidelines book.',
      stack: ['Illustrator', 'Branding', 'Grid', 'PDF Kit'],
    },
    {
      title: 'Social Media Campaign Kit',
      summary: 'Cohesive set of Instagram carousels, Reels covers, and story templates for a launch.',
      stack: ['Photoshop', 'Canva', 'Typography', 'Layout'],
    },
    {
      title: 'Event Poster & Banner Series',
      summary: 'High-impact print and digital posters featuring visual hierarchy and QR callouts.',
      stack: ['Illustrator', 'Photoshop', 'CMYK', 'Print'],
    },
    {
      title: 'Product Packaging & Label Design',
      summary: 'Retail box dielines, label typography, barcode placement, and realistic 3D mockups.',
      stack: ['Illustrator', 'Mockups', 'Print Specs', 'Color'],
    },
    {
      title: 'Corporate Company Profile Brochure',
      summary: 'Multi-page tri-fold or booklet layout balancing metrics, imagery, and clean whitespace.',
      stack: ['InDesign', 'Layout', 'Typography', 'Print'],
    },
    {
      title: 'Business Card & Stationery Suite',
      summary: 'Matching visiting cards, letterheads, envelopes, and email signatures for a brand.',
      stack: ['Illustrator', 'InDesign', 'Bleed Setup', 'Vector'],
    },
    {
      title: 'YouTube Thumbnail Pack',
      summary: 'High-CTR thumbnail templates combining expressive subjects, contrast, and crisp titles.',
      stack: ['Photoshop', 'Retouching', 'Contrast', 'Color'],
    },
    {
      title: 'Custom Vector Icon Set',
      summary: 'Consistent 24-icon family crafted on a strict geometric grid with balanced stroke weights.',
      stack: ['Illustrator', 'SVG', 'Pixel Grid', 'Vector'],
    },
    {
      title: 'Restaurant Menu Design',
      summary: 'Readable print and QR menu layouts with appetizing photography and clear pricing hierarchy.',
      stack: ['InDesign', 'Typography', 'Layout', 'Print'],
    },
    {
      title: 'Infographic Data Visualization Poster',
      summary: 'Turn dense statistics into a scannable, visually engaging narrative infographic.',
      stack: ['Illustrator', 'Charts', 'Hierarchy', 'Vector'],
    },
    {
      title: 'Apparel & Merchandise Graphics',
      summary: 'T-shirt, tote bag, and hoodie print artwork prepared with screen-print separations.',
      stack: ['Illustrator', 'Photoshop', 'Mockups', 'Print'],
    },
    {
      title: 'Book Cover & Spine Design',
      summary: 'Front cover, spine, and back blurb composition tailored to genre and shelf visibility.',
      stack: ['InDesign', 'Photoshop', 'Typography', 'CMYK'],
    },
    {
      title: 'Pitch Deck Presentation Design',
      summary: 'Clean 12-slide investor deck with custom diagrams, consistent grids, and visual storytelling.',
      stack: ['Figma', 'Keynote', 'Data Viz', 'Layout'],
    },
    {
      title: 'Photo Retouching & Composite Art',
      summary: 'Color grading, background removal, lighting match, and commercial ad compositing.',
      stack: ['Photoshop', 'Masking', 'Grading', 'Retouch'],
    },
    {
      title: 'Festival & Seasonal Promo Creatives',
      summary: 'Festive discount banners, web hero graphics, and WhatsApp flyers maintaining brand unity.',
      stack: ['Photoshop', 'Illustrator', 'Canva', 'Digital'],
    },
  ],
};
