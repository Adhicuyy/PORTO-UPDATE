/**
 * Signal Ledger content system — every factual portfolio detail and replacement
 * placeholder lives here so Muhammad Adhi Ghofar can update the site without touching the layout.
 */

export const assetUrls = {
  logo: "/logo-thumb.webp",
  heroData: "https://placehold.co/800x600?text=Project+1",
  polastok: "/polastok-web.webp",
  fauziJournal: "/fauzi-journal.webp",
  geoBooster: "/geobooster.webp",
  idxMarket: "/idx-market-dashboard.webp",
  tuitionArt: "/dashboard-kapasitas-akademik.webp",
  dashboardExecutive: "/dashboard-kapasitas-akademik.webp",
  dashboardDetail: "/dashboard-detail-prodi.webp",
  dashboardTrend: "/dashboard-tren-longitudinal.webp",
  productSystemsArt: "https://placehold.co/800x600?text=Project+3",
  heroPhoto: "/AdhiGhofar.webp",
  aboutPhoto: "/Adhi-about.webp",
  profilePhotoDark: "/fauzi-portrait-dark.webp",
  profilePhotoWhite: "/Adhi-about.webp",
  profilePhotoGoogle: "/AdhiGhofar.webp",
  profilePhoto: "/Adhi-about.webp",
  airQuality: "/air-quality-intelligence.webp",
  wisataJelajah: "/wisata-jelajah-indonesia.webp",
  pulseai: "/pulseai-digital-wellness.webp",
  lokaTravel: "/loka-travel-recommender.webp",
  foodPrice: "/food-price-intelligence.webp",
  cvPutraAR: "/cv-putra-ar.webp",
} as const;

const extraHeroGlob = import.meta.glob<string>(
  "@/assets/hero/*.{webp,png,jpg,jpeg,WEBP,PNG,JPG,JPEG}",
  { eager: true, import: "default" },
);

const extraHeroPhotos = Object.entries(extraHeroGlob)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => ({
    src,
    alt: "Portrait of Muhammad Adhi Ghofar",
    badge: "Data & AI · 2026",
  }));

export const heroPhotos: readonly { src: string; alt: string; badge?: string }[] = [
  {
    src: "/AdhiGhofar.webp",
    alt: "Portrait of Muhammad Adhi Ghofar",
    badge: "Data & AI · 2026",
  },
  {
    src: "/Adhi-about.webp",
    alt: "Muhammad Adhi Ghofar — Full Stack AI Engineer",
    badge: "Full Stack AI",
  },
  {
    src: "/adhi1.png",
    alt: "Muhammad Adhi Ghofar at Dicoding Developer Conference",
    badge: "DDC · Developer",
  },
  {
    src: "/adhi2.png",
    alt: "M. Adhi Ghofar, S.Kom — Universitas Siliwangi",
    badge: "S.Kom · Unsil",
  },
  {
    src: "/adhi3.png",
    alt: "Muhammad Adhi Ghofar at DDC 2026 Showcase",
    badge: "DDC · 2026",
  },
  ...extraHeroPhotos,
];


export const links = {
  resume: "/Fauzi_Noorsyabani_CV.pdf",
  github: "https://github.com/Adhicuyy",
  linkedin: "https://linkedin.com/in/adhighofar",
  medium: "https://medium.com/@adhighofar13",
  email: "mailto:adhighofar13@gmail.com",
} as const;

export const person = {
  name: "Muhammad Adhi Ghofar",
  role: "Data Analyst | Data Engineer | AI Specialist",
  headline:
    "Data Analyst, Data Engineer & AI Specialist turning complex datasets into dimensional data warehouses, automated ETL pipelines, executive BI dashboards, and intelligent web applications — helping teams move from raw data to clear, reliable decisions.",
  education: "Information Systems @ Universitas Siliwangi",
  location: "Tasikmalaya, Indonesia",
  email: "adhighofar13@gmail.com",
  availability: "Open to Work",
  about:
    "Information Systems graduate from Universitas Siliwangi (GPA 3.79/4.00, Cum Laude) with a core specialization in Data & AI, backed by 20+ completed projects and case studies since 2023. Strong analytical and quantitative foundation with hands-on experience as a Data Analyst and Data Engineer, proficient in SQL (PostgreSQL, MySQL), Python, Microsoft Excel, and Business Intelligence dashboards. Certified Microsoft Office Specialist (Excel), BNSP ICT Project Manager, and former Google Student Ambassador Campus Lead — detail-oriented, adaptable, and effective both independently and in collaborative teams.",
  shortBio:
    "Turning complex data into clear decisions through SQL, Python, dimensional data warehousing, and executive BI dashboards.",
} as const;

export const focusAreas = [
  {
    label: "Data Analytics & BI",
    detail: "Architecting dimensional star-schema warehouses, automated ETL pipelines, and executive dashboards for institutional decision-making.",
    index: "01",
  },
  {
    label: "Full-Stack AI Engineering",
    detail: "Building production web applications with React, TypeScript, Laravel, and FastAPI that scale smoothly with integrated ML & LLM capabilities.",
    index: "02",
  },
  {
    label: "Technical Leadership & Outreach",
    detail: "Advancing responsible AI adoption as Campus Lead for the Google Student Ambassador Program and mentoring student developer communities.",
    index: "03",
  },
] as const;

export const facts = [
  ["Location", "Tasikmalaya, Indonesia"],
  ["Education", "Information Systems, Universitas Siliwangi (GPA 3.89, Cum Laude)"],
  ["Core Specialization", "Applied AI, LLM Integration, Data Warehousing, Full-Stack Web"],
  ["Status", "Open to full-time roles & high-impact projects"],
] as const;

export type TechCategory = {
  id: string;
  filterKey: string;
  title: string;
  code: string;
  description: string;
  skills: readonly string[];
};

export const techStackCategories: readonly TechCategory[] = [
  {
    id: "languages",
    filterKey: "languages",
    title: "Programming Languages",
    code: "01",
    description: "Languages I've mastered for building robust and efficient software solutions.",
    skills: ["Python", "JavaScript", "TypeScript", "PHP", "Java", "C", "C++", "C#", "Go", "Dart", "SQL"],
  },
  {
    id: "frontend",
    filterKey: "frontend",
    title: "Frontend Technologies",
    code: "02",
    description: "Tools and frameworks I use to create responsive, interactive user interfaces.",
    skills: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "TypeScript", "React.js", "Next.js", "Vue.js", "Bootstrap", "Flutter"],
  },
  {
    id: "backend",
    filterKey: "backend",
    title: "Backend Technologies",
    code: "03",
    description: "Technologies I leverage to build scalable server-side applications and APIs.",
    skills: ["Python", "FastAPI", "Laravel", "Node.js", "Express", "Flask", "PHP", "Go", "Supabase", "REST API"],
  },
  {
    id: "ai-ml",
    filterKey: "ai-ml",
    title: "AI & ML",
    code: "04",
    description: "Machine learning, statistical modeling, and data intelligence frameworks.",
    skills: ["Python", "Scikit-learn", "Pandas", "NumPy", "TensorFlow", "Keras", "PyTorch", "Jupyter", "Streamlit", "Power BI", "Google Looker", "Tableau", "OpenCV"],
  },
  {
    id: "ai-tools",
    filterKey: "ai-tools",
    title: "AI Developer Tools",
    code: "05",
    description: "AI coding assistants and agentic tools I use to enhance productivity and problem-solving.",
    skills: [
      "ChatGPT",
      "Claude",
      "Gemini",
      "Manus AI",
      "DeepSeek",
      "Cursor",
      "GitHub Copilot",
      "Antigravity",
      "OpenAI Codex",
      "LangChain",
      "LangGraph",
      "Google Colab",
    ],
  },
  {
    id: "databases",
    filterKey: "databases",
    title: "Databases & Data Store",
    code: "06",
    description: "Database systems I'm proficient in for managing and optimizing data storage.",
    skills: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Redis", "Supabase", "Firebase", "ChromaDB"],
  },
  {
    id: "devops",
    filterKey: "devops",
    title: "DevOps & Cloud",
    code: "07",
    description: "Cloud platforms and tools I use for deployment, CI/CD, and infrastructure management.",
    skills: ["AWS", "Google Cloud", "Docker", "Kubernetes", "GitHub Actions", "Nginx", "Cloudflare", "Vercel"],
  },
  {
    id: "tools",
    filterKey: "tools",
    title: "Development Tools",
    code: "08",
    description: "Utilities and platforms that enhance my development workflow and productivity.",
    skills: ["Git", "GitHub", "GitLab", "Jira", "Atlassian", "VS Code", "Postman", "Figma", "Slack"],
  },
] as const;

export const skillGroups = techStackCategories;

export type Project = {
  title: string;
  date: string;
  shortDescription: string;
  description: string;
  highlights?: readonly string[];
  technologies: readonly string[];
  result?: string;
  category: string;
  art?: string;
  featured?: boolean;
  links?: { caseStudy?: string; demo?: string; source?: string };
  isPrivate?: boolean;
};

export const featuredProjects: readonly Project[] = [
  {
    title: "Loka Travel — AI Recommender System & Group Allocation Platform",
    date: "2026",
    shortDescription:
      "Enterprise travel package and hotel recommendation platform featuring User-Based Collaborative Filtering (Cosine Similarity), Content-Based demographic allocation, and 5-Fold Cross Validation achieving 80.63% accuracy and 0.9689 MAE.",
    description:
      "**Architected and deployed a production-grade travel package and hotel recommendation system** powered by hybrid **User-Based Collaborative Filtering (UBCF)** and **Content-Based demographic allocation** across a curated catalog of **797 hotels in 11 Indonesian cities**.\n\nEngineered **dynamic room allocation algorithms** factoring in traveler demographics (adults, children, seniors), budget limits, and weighted amenity vectors. Integrated **Cosine Similarity user-neighborhood modeling** benchmarked through rigorous **5-Fold Cross Validation** (achieving **80.63% mean accuracy, 0.9689 MAE**, reproducing published research benchmarks).\n\nBuilt with a responsive **React 18 + Tailwind CSS** frontend, dedicated **Super Admin & Admin operational dashboard** with role-based access control (RBAC), multi-channel **Google Gemini AI travel assistant**, and a sub-60ms **Python Flask** API engine deployed serverlessly on **Vercel** at **lokatravel.my.id**.",
    highlights: [
      "Engineered a **hybrid recommendation engine** combining **User-Based Collaborative Filtering (Cosine Similarity)** for tour packages with **Content-Based demographic filtering** for hotel room allocation.",
      "Benchmarked algorithm performance across **5-Fold Cross Validation** achieving **80.63% accuracy** and **0.9689 MAE** with full empirical audit telemetry.",
      "Designed an intelligent **Group-Based Room Allocation matrix** balancing adults, children, seniors, and multi-room configurations under budget constraints.",
      "Built a dedicated **Full-Page Operational Dashboard (RBAC)** for Admins and Super Admins featuring live metrics, user role management, and collaborative filtering matrix inspection.",
      "Integrated **Google Gemini AI Assistant (LokaBot)** for conversational travel itinerary planning and group vacation tips.",
      "Deployed to production on **Vercel serverless edge infrastructure** with custom domain routing at **lokatravel.my.id**.",
    ],
    result:
      "Delivered production recommender platform with **797 curated hotels across 11 cities**, **80.63% 5-Fold CV accuracy (0.9689 MAE)**, sub-60ms response latency, and dedicated operational dashboard live on **lokatravel.my.id**.",
    technologies: ["Python", "Flask", "React 18", "TypeScript", "Tailwind CSS", "Collaborative Filtering", "Cosine Similarity", "Google Gemini AI", "Vercel"],
    category: "Applied AI · Recommendation Systems & Full-Stack",
    art: assetUrls.lokaTravel,
    featured: true,
    links: {
      demo: "https://lokatravel.my.id",
      source: "https://github.com/fauzinoorsyabani/Loka-Travel",
    },
  },
  {
    title: "Indonesian Food Commodity Price Intelligence Platform",
    date: "2026",
    shortDescription:
      "End-to-end food price intelligence platform and interactive Streamlit analytics cockpit tracking 11 staple commodities across 2023–2025 with K-Means clustering (Silhouette 0.6038) and 2026 regression price forecasts.",
    description:
      "**Architected and deployed an end-to-end Indonesian food commodity price intelligence platform** analyzing national average retail prices across **11 core staple commodities** (Beras IR I/III, Cabai Rawit Merah, Cabai Merah Keriting, Bawang Merah/Putih, Daging Ayam/Sapi, Telur Ayam, Gula Pasir, Minyak Goreng) from BPS and Ministry of Trade monitoring data (2023–2025).\n\nEngineered automated HTML-table parsing, **Indonesian currency comma normalization**, and multi-dimensional econometric feature formulation (**mean price, coefficient of variation CV %, 2-year CAGR**). Mapped market structure via **K-Means Clustering** with **Silhouette Analysis (optimal K=3, score 0.6038)** and 2D PCA projection to isolate volatile horticultural items from stable livestock proteins.\n\nBuilt per-commodity OLS time-series regression forecasting models achieving **average R² = 0.7744 and low MAPE = 2.07%** to project 2026 price trajectories, accompanied by an interactive **Streamlit + Plotly multi-filter analytics dashboard** and **8 publication-grade (300 DPI) visual diagnostic artifacts**.",
    highlights: [
      "Engineered automated **HTML table ingestion & cleaning** handling Indonesian comma currency formats and deterministic commodity entity normalization.",
      "Computed **Year-over-Year (YoY) inflation** and **2-Year CAGR** identifying high-inflation pressure on Bawang Merah (+12.43% CAGR, 18.4% CV) and Minyak Goreng (+11.61% CAGR, 17.0% CV).",
      "Applied **K-Means clustering with Silhouette Score optimization (K=3, score 0.6038)** and **PCA 2D projection** segmenting commodities into Affordable Volatile, Stable Controlled, and Premium Livestock tiers.",
      "Trained **time series predictive regression models** achieving **0.7744 mean R² and 2.07% MAPE**, projecting 2026 price trajectories across all 11 commodities.",
      "Delivered an interactive **Streamlit analytics dashboard** featuring dynamic filtering, Plotly charts, and KPI metric cards alongside **8 publication-grade (300 DPI) visual artifacts**.",
    ],
    result:
      "Delivered complete intelligence pipeline with **100% unit test coverage**, **K=3 K-Means clustering (Silhouette 0.6038)**, **2.07% forecasting MAPE**, interactive Streamlit dashboard, and **Google Colab-compatible executable notebooks**.",
    technologies: ["Python", "Pandas", "Scikit-Learn", "Streamlit", "Plotly", "Matplotlib", "Seaborn", "BeautifulSoup", "Jupyter"],
    category: "Data Analytics · Food Price Intelligence",
    art: assetUrls.foodPrice,
    featured: true,
    links: {
      demo: "https://hargapangan.my.id",
      source: "https://github.com/fauzinoorsyabani/harga-pangan",
    },
  },
  {
    title: "Air Quality Forensic Analytics & Multi-Objective ML Pipeline",
    date: "2026",
    shortDescription:
      "End-to-end environmental machine learning pipeline evaluating urban air pollutant interactions and meteorological dynamics across 500 monitoring observations with anti-leakage multi-objective modeling.",
    description:
      "**Architected and deployed an end-to-end environmental machine learning pipeline** evaluating urban air pollutant interactions (**PM2.5, PM10, NOx, NO2, SO2, CO, CO2, VOCs, CH4**) and meteorological dynamics across **500 monitoring observations**.\n\nEngineered **physical non-negative clipping** for sensor baseline zero-drift, domain feature formulations (**Combustion Index, Nitrogen Oxidation Ratio, and PM2.5/PM10 fine fraction indices**), and an **anti-leakage multi-objective modeling architecture**.\n\nBenchmarked regularized linear baselines (**Ridge, Multinomial Logistic**) against tree ensembles (**Random Forest, XGBoost**) using **Stratified 5-Fold Cross Validation**—achieving **high predictive R² with normally distributed zero-mean residuals** for PM2.5 concentration estimation and **robust Macro F1-scores** for multi-class health severity categorization, accompanied by **XAI feature importance rankings**.",
    highlights: [
      "**Architected a dual-objective ML pipeline** evaluating **9 urban air pollutants** and meteorological parameters across **500 observations**.",
      "Engineered **physical non-negative clipping** to correct sensor zero-drift alongside domain-specific atmospheric indices (**Combustion Index, Nitrogen Oxidation Ratio, PM2.5/PM10 fine fraction**).",
      "Designed a strict **anti-leakage preprocessing** and **Stratified 5-Fold Cross-Validation** pipeline benchmarking **Ridge** and **Multinomial Logistic** against **Random Forest** and **XGBoost**.",
      "Achieved **high predictive R² with zero-mean normally distributed residuals** for PM2.5 regression and **robust Macro F1-scores** for multi-class health risk categorization.",
      "Generated **8 publication-grade (300 DPI) diagnostic visual artifacts** and **XAI feature importance rankings** to explain key pollution drivers.",
    ],
    result:
      "Engineered automated hybrid ingestion, **8 high-DPI (300 DPI) publication-grade diagnostic artifacts**, **zero-leakage health risk categorization**, and validated XGBoost feature drivers with **zero-mean residual error**.",
    technologies: ["Python", "XGBoost", "Random Forest", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    category: "Machine Learning · Environmental Intelligence",
    art: assetUrls.airQuality,
    links: {
      source: "https://github.com/fauzinoorsyabani/air-quality",
    },
  },
  {
    title: "PulseAI — Student Digital Habits & Academic Impact Platform",
    date: "2026",
    shortDescription:
      "Predictive machine learning platform and real-time React simulation cockpit analyzing digital screen exposure, sleep displacement, and academic GPA impact across 4,500 student records.",
    description:
      "**Architected and deployed an end-to-end predictive machine learning platform** and interactive simulation cockpit analyzing digital screen exposure, bedtime phone habits, and sleep displacement across a benchmark dataset of **4,500 student records (16 multidimensional features)**.\n\nEngineered a **leak-free stratified 80/10/10 split**, behavioral interaction features (**Screen-to-Sleep Ratio, Sleep Deficit Index**), and **cost-weighted loss optimization** to resolve heavy class imbalance (**81.8% Beneficial vs 3.7% Negative**).\n\nBenchmarked candidate architectures—selecting **cost-weighted XGBoost achieving 96.22% test accuracy and 0.9225 holdout Macro F1** (with only **1.03% validation-to-test drop**) alongside **L2-regularized Ridge regressors (R² = 0.82, ±0.27 GPA RMSE)** and **K-Means behavioral clustering (4 distinct archetypes)**. Shipped with a **sub-50ms Starlette ASGI backend**, local-first **SQLite persistence**, and an interactive **React simulation cockpit**.",
    highlights: [
      "Engineered a **leak-free 80/10/10 stratified data pipeline** across **4,500 student records** and 16 behavioral features, formulating custom **Screen-to-Sleep Ratio** and **Sleep Deficit Index** metrics.",
      "Resolved severe class imbalance (81.8% Beneficial vs 3.7% Negative) via **cost-weighted XGBoost optimization**, achieving **96.22% test accuracy** and **0.9225 holdout Macro F1**.",
      "Built multi-task predictive models combining **L2-regularized Ridge Regression** for academic GPA estimation (**R² = 0.82, ±0.27 GPA RMSE**) and **K-Means clustering** across 4 student archetypes.",
      "Developed a **sub-50ms Starlette ASGI inference backend** with local-first **SQLite persistence** and an interactive **React + TypeScript real-time habit simulator**.",
    ],
    result:
      "Engineered leak-free 80/10/10 modeling across 4,500 records; champion **XGBoost achieved 96.22% test accuracy** and **0.9225 holdout Macro F1**; delivered **sub-50ms multi-task inference** and real-time habit simulation.",
    technologies: ["Python", "XGBoost", "Scikit-Learn", "Starlette", "React", "TypeScript", "Tailwind CSS", "Chart.js", "SQLite"],
    category: "Applied AI · Machine Learning & Behavioral Intelligence",
    art: assetUrls.pulseai,
    links: {
      demo: "https://pulseai.my.id",
      source: "https://github.com/fauzinoorsyabani/effect-of-social-media",
    },
  },
  {
    title: "IDX Market Intelligence — Automated Star-Schema Warehouse & Pipeline",
    date: "2026",
    shortDescription:
      "Automated end-to-end ELT data pipeline and Kimball Star-Schema warehouse tracking 30 core IDX30 equities, USD/IDR rates, and IHSG benchmark across 27,150+ historical records.",
    description:
      "**Architected and deployed an automated end-to-end ELT data pipeline** and **Kimball dimensional warehouse (Star Schema)** tracking **30 core IDX30 equities**, USD/IDR currency rates, and IHSG benchmark across **27,150+ historical records**.\n\nEngineered fault-tolerant ingestion with **idempotent upserts (INSERT ... ON CONFLICT DO UPDATE)** ensuring **0.00% duplicate records**, paired with a circuit-breaker **Data Quality Gate executing 8 automated deterministic integrity rules** (validating positive price bounds, foreign key constraints, and **35% ARA/ARB regulatory anomaly thresholds**).\n\nComputed financial metrics including **logarithmic returns**, **annualized volatility (√252 rule)**, **CAPM Beta (β)**, and **Sharpe ratios**. Synchronized daily at 17:00 WIB via **automated GitHub Actions CI/CD cron jobs with 0 server operational costs**, and delivered via an interactive **Streamlit & Plotly analytics dashboard** alongside decoupled CSV data marts for **Microsoft Power BI**.",
    highlights: [
      "Designed a **Kimball dimensional Star-Schema warehouse** in PostgreSQL tracking 30 IDX30 equities, USD/IDR exchange rates, and IHSG index across **27,150+ historical rows**.",
      "Implemented **idempotent SQL upserts (INSERT ... ON CONFLICT DO UPDATE)** guaranteeing **0.00% duplicate records** across incremental daily runs.",
      "Built a circuit-breaker **Data Quality Gate enforcing 8 deterministic rules**, including positive price bounds, schema integrity, and **35% IDX ARA/ARB anomaly thresholds**.",
      "Formulated quantitative risk metrics: **Log returns, Annualized Volatility (√252), CAPM Beta (β), and Sharpe ratio** relative to BI 7-Day Reverse Repo Rate.",
      "Automated daily ingestion at 17:00 WIB after market close using **GitHub Actions cron workflows** with **100% pytest suite coverage** and **zero server cost**.",
      "Delivered an interactive **Streamlit + Plotly market cockpit** and decoupled analytical CSV marts for **Power BI reporting**.",
    ],
    result:
      "Processed **27,150+ historical records** across 30 IDX30 tickers with **0.00% duplication**, **8 automated data quality gates**, **100% pytest test suite pass rate**, and automated daily synchronization at 17:00 WIB.",
    technologies: ["Python", "PostgreSQL", "Star Schema", "ETL", "Streamlit", "Plotly", "GitHub Actions", "Power BI"],
    category: "Data Engineering · Financial Intelligence",
    art: assetUrls.idxMarket,
    links: {
      source: "https://github.com/fauzinoorsyabani/idx-market-dashboard",
    },
  },
  {
    title: "ZiuBooster (ZiuLabs) — High-Throughput Digital Goods SaaS Platform",
    date: "2026",
    shortDescription:
      "Enterprise digital goods and subscription SaaS engine featuring automated sub-10s fulfillment, zero-plaintext AES-256-GCM AEAD encryption, idempotent payment webhooks, and race-condition locking.",
    description:
      "**Architected and deployed an enterprise-grade digital commerce and subscription SaaS platform** for automated licensing and instant vending of premium digital accounts and AI tooling (Google AI Pro, ChatGPT Pro, Claude, streaming services).\n\nEngineered a lightweight **PHP 8.2+ Clean MVC core** (< 15 MB RAM per worker, sub-40ms response latency) featuring a **Zero-Trust Credential Vault** leveraging **AES-256-GCM AEAD authenticated encryption** (with unique 12-byte IVs and 16-byte authentication tags) to guarantee zero plaintext credential exposure.\n\nImplemented **atomic pessimistic database row locks (SELECT ... FOR UPDATE)** to eliminate double-allocation race conditions during high-volume flash sales, paired with **cryptographically verified HMAC-SHA256 idempotent webhook receivers**, automated warranty ticket replacement workflows, and automated multi-channel **WhatsApp and SMTP email dispatch**.",
    highlights: [
      "Built an automated vending engine achieving **sub-10-second instant fulfillment (~3.8s measured)**, slashing manual chat delivery from 2–6 hours to seconds.",
      "Engineered a **Zero-Trust Credential Vault with AES-256-GCM AEAD encryption**, ensuring third-party passwords and tokens never exist in plaintext on disk or database.",
      "Eliminated inventory race conditions and double-allocation risk to **0.00%** using **atomic transactions and SELECT ... FOR UPDATE database locking**.",
      "Secured payment webhooks via **HMAC-SHA256 signature verification and idempotent state checks**, preventing replay attacks and balance tampering.",
      "Built self-service warranty claim triaging and automated credential unmasking, driving an **85% reduction in customer support operational overhead**.",
    ],
    result: "High-throughput vending engine with **sub-10s fulfillment (~3.8s measured)**, **0% plaintext credential leaks**, **0% double-allocation incidents**, and **85% support cost reduction**.",
    technologies: ["PHP 8.2+", "MySQL 8", "AES-256-GCM", "HMAC-SHA256", "Clean MVC", "JavaScript", "Tailwind CSS"],
    category: "Product Engineering · Full-Stack & Cryptography",
    art: assetUrls.geoBooster,
    links: {
      demo: "https://www.ziulabs.biz.id",
      source: "https://github.com/fauzinoorsyabani/ziubooster",
    },
  },
  {
    title: "Fauzi / Journal — Editorial Web Publishing & Studio Platform",
    date: "2026",
    shortDescription:
      "Production editorial publishing system and rich-text authoring studio featuring client-side WebP optimization, Clerk multi-role auth, tRPC APIs, and TiDB Cloud Serverless.",
    description:
      "**Architected and deployed a production editorial publishing system** and authoring studio featuring automated **client-side WebP image optimization**, **Clerk authentication with multi-tier role authorization (Super Admin vs Author)**, and **TiDB Cloud Serverless database**.\n\nDesigned an immersive, tactile typography system with a **TipTap rich-text canvas**, debounced **LocalStorage draft recovery**, custom domain integration (**fauzijournal.web.id**), and serverless **Vercel deployment**.",
    highlights: [
      "Built a full-stack editorial CMS and reading platform using **React, TypeScript, tRPC**, and **TiDB Cloud Serverless (MySQL-compatible)**.",
      "Integrated **Clerk authentication with multi-tier RBAC (Super Admin vs Author)** and protected studio publishing routes.",
      "Engineered client-side **HTML5 Canvas WebP image compression** and a **TipTap rich-text editor** with debounced **LocalStorage draft auto-recovery**.",
      "Deployed on **Vercel serverless edge infrastructure** with custom domain routing at **fauzijournal.web.id**.",
    ],
    result: "Live publication system handling **automated WebP asset pipelines**, **sub-second edge response times**, and **100% free serverless architecture**.",
    technologies: ["React", "TypeScript", "tRPC", "MySQL", "Tailwind CSS", "Vercel"],
    category: "Product Engineering · Full-Stack",
    art: assetUrls.fauziJournal,
    links: {
      demo: "https://fauzijournal.web.id",
      source: "https://github.com/fauzinoorsyabani/fauzi-journal",
    },
  },
  {
    title: "Wisata Jelajah Indonesia — Enterprise Travel E-Commerce & Ticketing Platform",
    date: "2026",
    shortDescription:
      "Full-stack tourism e-commerce and digital ticketing platform integrated with Midtrans Snap payments (QRIS, GoPay, VA), HMAC-SHA512 webhook security, and automated vector SVG QR tickets.",
    description:
      "**Architected and deployed a production-grade tourism discovery and ticketing e-commerce platform** for Indonesian travel destinations at **pesona-nusantara.vercel.app**.\n\nEngineered end-to-end booking workflows with **Midtrans Snap payment gateway integration (Virtual Accounts, GoPay, QRIS)**, cryptographic **HMAC-SHA512 webhook signature verification** to prevent balance tampering, automated digital booking token generation with **client-side vector SVG QR code rendering**, and **paperless print-isolated PDF ticket vouchers**.\n\nBuilt with a decoupled multi-service architecture featuring a **React 18 + TypeScript** frontend, modular **Express.js REST API**, **multi-role authorization (Customer, Vendor/Partner, Admin)**, real-time revenue telemetry dashboards, and 3NF relational persistence on **TiDB Cloud / MySQL**.",
    highlights: [
      "Engineered end-to-end travel booking and checkout flows integrated with **Midtrans Snap payment gateway (Virtual Accounts, GoPay, QRIS)**.",
      "Secured asynchronous payment webhooks using **HMAC-SHA512 cryptographic signature verification**, guaranteeing zero balance tampering and **0.00% duplicate ticket issuance**.",
      "Built automated booking verification with **zero-dependency client-side SVG QR code generation** and **print-isolated paperless PDF e-tickets**.",
      "Implemented **multi-role access control (Traveler, Venue Partner/Vendor, System Admin)** with real-time GMV revenue and ticket velocity telemetry dashboards.",
      "Achieved elite performance benchmarks: **58ms P95 API response latency**, **210ms Snap token creation**, and an ultra-lightweight **148 KB client bundle**.",
    ],
    result:
      "Full-stack travel booking & ticketing platform with **multi-channel payment gateway (Midtrans Snap)**, **58ms P95 API latency**, **0% duplicate ticket issuance**, and **100% serverless Vercel edge deployment**.",
    technologies: ["React 18", "TypeScript", "Tailwind CSS", "Express.js", "Midtrans Snap", "HMAC-SHA512", "MySQL / TiDB", "Vercel"],
    category: "Product Engineering · Full-Stack & Payment Systems",
    art: assetUrls.wisataJelajah,
    links: {
      demo: "https://pesona-nusantara.vercel.app",
      source: "https://github.com/fauzinoorsyabani/wisata-jelajah-indonesia",
    },
  },
  {
    title: "Academic Capacity Data Warehouse",
    date: "2025 — 2026",
    shortDescription:
      "Star-schema data warehouse and Decision Support System (DSS) for Universitas Siliwangi monitoring academic capacity and accreditation ratios across 35 study programs.",
    description:
      "**Star-schema data warehouse and Decision Support System (DSS)** developed for **Universitas Siliwangi** to monitor academic capacity, student-to-lecturer ratios, and accreditation compliance across **35 study programs** using longitudinal PDDikti aggregate data. Built with robust **ETL pipelines** and interactive **Google Looker Studio executive dashboards** for institutional strategic decision-making.",
    highlights: [
      "Designed a **Kimball Star-Schema Data Warehouse** modeling longitudinal PDDikti academic data across **35 study programs and 7 faculties**.",
      "Built **automated ETL pipelines** to standardize multi-period student enrollment and lecturer capacity metrics over **5 reporting semesters**.",
      "Developed a **3-layer interactive Google Looker Studio Decision Support System** (Executive Overview, Study Program Detail, Longitudinal Trend).",
      "Enabled automated national accreditation compliance tracking for **Student-to-Lecturer ratios (RASDO)**.",
    ],
    result: "Centralized ratio monitoring across **35 academic programs over 5 reporting periods** with **automated compliance threshold tracking**.",
    technologies: ["Google Looker Studio", "Data Warehouse", "Star Schema", "ETL", "SQL", "Decision Support System"],
    category: "Business Intelligence · Data Warehouse",
    art: assetUrls.tuitionArt,
    links: {},
  },
  {
    title: "PolaStok — AI Inventory Forecasting Platform",
    date: "Feb 2026 — Jul 2026",
    shortDescription:
      "AI-powered SME inventory forecasting platform combining Random Forest & LSTM deep learning models (SMAPE ~17.6%) with Google Gemini AI reorder recommendations across 913,000+ transactions.",
    description:
      "**Led a five-member cross-functional team (PJK-GM041) through a 900+ hour capstone** to design, build, and deploy an **AI-powered inventory forecasting platform for Indonesian SMEs**.\n\nOwned delivery end-to-end: data pipeline engineering, deep model training, and embedded MVP deployment; applied **LLM orchestration and prompt engineering** for stock prediction and reorder recommendations.",
    highlights: [
      "Led a 5-person engineering team across a **900+ hour Pijak × IBM SkillsBuild AI capstone** from problem framing to production MVP.",
      "Processed **913,000+ historical retail transactions** across 50 SME products to train hybrid **Random Forest and Deep LSTM forecasting models (achieving ~17.6% SMAPE, outperforming naive baselines by > 10.8%)**.",
      "Engineered embedded in-memory model inference achieving **~530 ms warm prediction latency** via `@st.cache_resource` and `@st.cache_data` memory mapping.",
      "Integrated **Google Gemini AI via structured prompt engineering** to synthesize quantitative demand projections and lead times into actionable restocking plans and cash-flow advice.",
      "Shipped an interactive **Streamlit + Plotly analytics web application** tailored for non-technical SME owners.",
    ],
    result: "**913.000+ data transaksi historis dari 50 produk UMKM teranalisis**, model **Random Forest & Deep LSTM (SMAPE ~17.6%)**, latensi inferensi **~530 ms**, terintegrasi **Google Gemini AI** untuk rekomendasi kulakan cerdas.",
    technologies: ["Python 3.11", "Streamlit", "Scikit-Learn", "TensorFlow (LSTM)", "Google Gemini AI", "Plotly", "Pandas"],
    category: "Applied AI · Team Lead",
    art: assetUrls.polastok,
    links: {
      demo: "https://polastok.streamlit.app",
      source: "https://github.com/PolaStok/polastok-web",
    },
  },
  {
    title: "CV. Putra AR — Corporate Web Profile & Interactive Product Showcase",
    date: "Mar 2024 — Jun 2024",
    shortDescription:
      "Official corporate company profile, interactive digital product showcase, and wholesale partnership portal for CV. Putra AR — engineered as a high-performance React 19 SPA with Framer Motion visual storytelling, responsive product catalog, and PHP REST API integration.",
    description:
      "**Architected and shipped the official corporate web profile and interactive product showcase** for **CV. Putra AR**, a distinguished food manufacturing enterprise established in 2017 in Ciamis, West Java operating with Japanese-standard automated machinery and regional distribution.\n\nBuilt as a modern **Full-Stack architecture**: a high-performance **React 19 Single Page Application (SPA)** with **Vite** and **Framer Motion** cinematic visual storytelling (film viewfinder HUD, smooth Ken Burns transitions, and responsive mobile-first navigation), backed by lightweight, modular **PHP REST API endpoints** (`/api/products.php`, `/api/inquiry.php`, `/api/partnership.php`) delivering dynamic JSON catalog filtering and structured business inquiry routing.\n\nEngineered a comprehensive **interactive digital SKU showcase across 4 core manufacturing product lines** (Bakso Sapi Raja Raoz, Otak-Otak Ikan Tenggiri Segar, Kwetiau Segar Siap Olah, and Traditional Savory Basreng) featuring verified **100% Halal compliance (MUI & BPJPH)** and lab-tested preservative-free standards.\n\nIntegrated structured **B2B partnership inquiry workflows** connecting prospective distributors and regional stockists directly to company sales dispatch via structured WhatsApp messaging, deployed seamlessly with SSL encryption to custom domain **https://cvputraar.my.id**.",
    highlights: [
      "Architected modern **React 19 SPA with Framer Motion** cinematic visual storytelling (24 FPS film viewfinder HUD, Ken Burns motion transitions, and responsive mobile-first typography).",
      "Engineered production **PHP REST API endpoints** (`/api/products.php`, `/api/inquiry.php`, `/api/partnership.php`) powering dynamic JSON catalog filtering and automated partnership inquiries.",
      "Digitized comprehensive multi-tier SKU catalog across **4 core manufacturing lines**: Bakso Sapi Super & Urat Raja Raoz, Otak-Otak Ikan Tenggiri, Kwetiau Segar, and Traditional Savory Snacks.",
      "Showcased food safety & quality compliance documenting **100% Halal certification (MUI/BPJPH)**, lab-tested chemical preservative-free assurance, and hygienic factory standards.",
      "Streamlined customer communication via integrated order inquiries routing directly to plant hotlines **((0265) 5401232)** and dedicated WhatsApp dispatch **(+62 813-1064-1534)**.",
      "Deployed to production with custom domain routing and verified SSL security at **https://cvputraar.my.id**.",
    ],
    result: "Delivered official corporate company profile and interactive digital catalog establishing modern digital presence, high-performance mobile UX, and streamlined distributor communication.",
    technologies: ["React 19", "JavaScript", "Vite", "Framer Motion", "PHP", "REST API", "Tailwind CSS", "Vercel"],
    category: "Client Work · Corporate Web",
    art: assetUrls.cvPutraAR,
    links: {
      demo: "https://cvputraar.my.id",
      source: "https://github.com/fauzinoorsyabani/CV.Putra-AR",
    },
  },
];

export const otherProjects: readonly Project[] = [];

export const experience = [
  {
    type: "Work",
    organization: "Pijak × IBM SkillsBuild",
    role: "AI Engineer · Capstone Program",
    date: "Feb 2026 — Jul 2026",
    location: "Hybrid / Program-based",
    details: [
      "Led a 5-member engineering cohort across 900+ hours of structured development to architect and deploy PolaStok, winning 1st Place at Life After DDC Challenge 2026.",
      "Trained hybrid Random Forest and Deep LSTM neural networks on 913,000+ transactional records across 50 SKU lines, achieving ~17.6% SMAPE and outperforming naive baselines by 10.8%.",
      "Integrated Google Gemini API via structured prompt engineering with in-memory caching in Streamlit, cutting end-to-end inference latency to ~530 ms for real-time inventory and cash flow advisory.",
    ],
  },
  {
    type: "Work",
    organization: "PT Inovasi Lentera Cipta Kreasi (VINIX7)",
    role: "Junior Data Scientist Intern",
    date: "Feb 2025 — Jun 2025",
    location: "Jakarta Selatan (Hybrid)",
    details: [
      "Acquired, wrangled, and cleaned datasets across 113 International Undergraduate Programs (IUP) from 11 top Indonesian State Universities (UI, ITB, UGM, Unair, etc.) using Python (Pandas, NumPy).",
      "Conducted exploratory data analysis and Pearson correlation testing (r = 0.079) evaluating tuition fee distributions from an average of IDR 21.77M up to IDR 70M across institutional faculties.",
      "Engineered 3 multi-page interactive executive dashboards in Google Looker Studio, successfully completing all 11 data science curriculum modules with a 98/100 final capstone evaluation.",
    ],
  },
  {
    type: "Leadership",
    organization: "Google Student Ambassador Program",
    role: "Campus Lead",
    date: "Sep 2025 — Feb 2026",
    location: "Indonesia",
    details: [
      "Selected as Campus Lead representing Universitas Siliwangi through a nationwide competitive screening from 12,000+ applicants (Top 1% national cohort).",
      "Directed 8 technical enablement workshops and hands-on demos on Gemini AI, Vertex AI, and Google Cloud, upskilling 1,000+ students and academic faculty members.",
      "Orchestrated a 10-member student leadership team across event ops, technical curriculum, and digital media, driving 100,000+ impressions across campus communities.",
    ],
  },
  {
    type: "Work",
    organization: "CV. Putra AR",
    role: "Frontend / Web Developer",
    date: "Mar 2024 — Dec 2024",
    location: "Tasikmalaya",
    details: [
      "Engineered and shipped the official responsive Single Page Application (SPA) for an F&B manufacturing enterprise operating with 309+ workforce capacity using React 19, Vite, and TailwindCSS.",
      "Developed an interactive digital SKU showcase for 4 core manufacturing product lines, integrating dynamic JSON filtering, Halal compliance verification, and responsive mobile-first navigation.",
      "Constructed automated B2B wholesale inquiry routing via modular PHP REST API endpoints and WhatsApp integration, deployed with SSL encryption on custom domain cvputraar.my.id.",
    ],
  },
  {
    type: "Leadership",
    organization: "HMSI UNSIL",
    role: "Research & Development Division",
    date: "Jun 2023 — Dec 2024",
    location: "Tasikmalaya",
    details: [
      "Organized 5+ departmental tech bootcamps, coding competitions, and academic seminars on AI, Big Data, and Business Intelligence, engaging 150+ student participants.",
      "Mentored and tutored 120+ first- and second-year students as Laboratory Teaching Assistant across Logic & Algorithms, Python/C++, and Relational Database Systems.",
      "Led a research initiative under Kemdikbudristek BIMA 2024 on Geospatial Machine Learning for disaster logistics optimization while overseeing technical regeneration programs.",
    ],
  },
  {
    type: "Volunteer",
    organization: "Global Game Jam Tasikmalaya",
    role: "Event Organizer Committee",
    date: "January 2025",
    location: "Creative Center Tasikmalaya",
    details: [
      "Co-organized a 48-hour continuous hackathon bringing together 50+ local software developers, digital artists, sound designers, and narrative writers.",
      "Facilitated technical infrastructure, development onboarding, and version-control workflows across multidisciplinary game production teams.",
      "Curated and showcased playable indie game prototypes during public playtest sessions, successfully archiving submissions to the international Global Game Jam repository.",
    ],
  },
] as const;

export const awards = [
  [
    "Selected (Top 1% Nationwide)",
    "Google Student Ambassador (Class of 2025)",
    "Google · Google for Education & Developer Relations",
    "2024 – 2025",
    "Selected from a competitive pool of 12,000 students nationwide to serve as an official Google Student Ambassador representing Universitas Siliwangi, leading campus technical enablement and AI adoption workshops.",
  ],
  [
    "1st Place",
    "Life After DDC Challenge",
    "Dicoding Developer Conference · AI for Cloud Infra & DevOps track",
    "2026",
    "Won among competing teams from across Indonesia in the AI for Cloud Infrastructure & DevOps track, demonstrating applied AI system design and cloud-native deployment architecture.",
  ],
  [
    "1st Place",
    "MyBDDInsight Challenge",
    "Badan Ekraf Developer Day · Dicoding & Kemenparekraf",
    "Nov 2025",
    "Ranked first in a nationally-scoped data insight challenge co-hosted by Indonesia's Creative Economy Agency and Dicoding, delivering data-driven recommendations backed by structured analysis.",
  ],
  [
    "2nd Place",
    "Bookstagram Challenge",
    "Bank Indonesia",
    "Apr 2025",
    "Recognized by Bank Indonesia for outstanding creative and informational content, competing among participants from multiple Indonesian universities and institutions.",
  ],
  [
    "Gold Medal (Predikat A+)",
    "Mathematics (University Level)",
    "Pusat Kejuaraan Sains Nasional (Puskanas) · KSPI 2024",
    "Jul 2024",
    "Awarded Gold Medal with Predikat A+ in Mathematics (University Level) at the national-level Kompetisi Sains Pelajar Se-Indonesia (KSPI 2024) organized by Puskanas in Yogyakarta, representing Universitas Siliwangi.",
  ],
  [
    "Gold Medal (Predikat A+)",
    "Accounting (University Level)",
    "Prestasi Maju Indonesia (PRESMANESIA) · ISSC 2024",
    "Jul 2024",
    "Awarded Gold Medal with Predikat A+ in Accounting (University Level) at the Indonesian Student Science Competition (ISSC 2024) organized by PRESMANESIA in Yogyakarta, demonstrating strong financial and analytical competency.",
  ],
  [
    "Gold Medal (Predikat A+)",
    "Mathematics (University Level)",
    "Generasi Maju Indonesia (GEMANESIA) · OLIMNUS 2024",
    "Jul 2024",
    "Awarded Gold Medal with Predikat A+ in Mathematics (University Level) at the national-level Olimpiade Sains Nusantara (OLIMNUS 2024) organized by GEMANESIA in Yogyakarta, testing advanced logical reasoning.",
  ],
  [
    "Finalist",
    "SMEFU PART XIV",
    "Informatics Competition · Universitas Siliwangi",
    "2023",
    "Selected as finalist in an informatics and programming competition at the regional university level, demonstrating strong computational and software engineering foundations.",
  ],
] as const;

export const certifications = [
  {
    name: "ICT Project Manager (Manajer Proyek TIK)",
    issuer: "BNSP Indonesia · LSP Universitas Siliwangi",
    date: "Valid Sep 2024 — Sep 2027",
    tag: "Professional / BNSP",
    description:
      "National competency certification validating professional mastery in IT project integration, scope, timeline, cost, risk, quality, and stakeholder management.",
    credential: "/certificates/cert-ict-pm.png",
  },
  {
    name: "Program Analyst (Analis Program)",
    issuer: "BNSP Indonesia · LSP Universitas Siliwangi",
    date: "Valid Aug 2025 — Aug 2028",
    tag: "Professional / BNSP",
    description:
      "National competency certification validating expertise in analyzing software systems, defining functional requirements, and designing structured program architectures.",
    credential: "/certificates/cert-analyst.png",
  },
  {
    name: "Data Scientist Supervisor - Nasional",
    issuer: "Komdigi · Digital Talent Academy (DTS 2026)",
    date: "Mar 2026",
    tag: "Data Science / National",
    description:
      "National Digital Talent Academy training focused on supervising data science workflows, leading analytical teams, and driving data-informed decision-making.",
    credential: "/certificates/cert-data-scientist-supervisor.png",
  },
  {
    name: "Associate Data Scientist + Python - Nasional",
    issuer: "Komdigi · Digital Talent Academy (DTS 2026)",
    date: "Mar 2026",
    tag: "Data Science / Python",
    description:
      "Intensive national training covering end-to-end data science with Python, including data preprocessing, exploratory data analysis, and predictive modeling.",
    credential: "/certificates/cert-associate-data-scientist-python.png",
  },
  {
    name: "Fundamental Project Management (FGA)",
    issuer: "Komdigi · Digital Talent Scholarship × Google",
    date: "Aug 2025",
    tag: "Project Management",
    description:
      "Fresh Graduate Academy training on foundational project management, covering project initiation, planning, execution, risk tracking, and agile team coordination.",
    credential: "/certificates/cert-fundamental-pm-komdigi.png",
  },
  {
    name: "Pengenalan Data Science dan Pemanfaatannya di Berbagai Sektor",
    issuer: "Komdigi · Digital Talent Scholarship (Micro Skill)",
    date: "Feb 2026",
    tag: "Data Science",
    description:
      "Micro-skill certification introducing core data science concepts and real-world analytical applications across business, public, and technology sectors.",
    credential: "/certificates/cert-pengenalan-data-science.png",
  },
  {
    name: "AI Mini Camp led by Dicoding",
    issuer: "Dicoding Indonesia",
    date: "Jun 2026",
    tag: "AI / Productivity",
    description:
      "Intensive AI Mini Camp program focused on developing practical artificial intelligence skills, LLM workflows, and digital productivity for modern work.",
    credential: "/certificates/cert-ai-mini-camp-dicoding.png",
  },
  {
    name: "Spec-Driven Development dengan Kiro",
    issuer: "Dicoding Indonesia",
    date: "May 2026",
    tag: "AI / Engineering",
    description:
      "Applied AI engineering certification on Spec-Driven Development using Kiro, standardizing software workflows from structured specifications and design to automated task implementation.",
    credential: "/certificates/cert-sertifaws.png",
    verifyUrl: "https://dicoding.com/certificates/EYX4QQ7GRPDL",
  },
  {
    name: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding Indonesia",
    date: "Aug 2026",
    tag: "Cloud / AWS",
    description:
      "Foundational cloud certification covering AWS global infrastructure, EC2 compute, S3/EBS storage, IAM security, and Generative AI services on AWS.",
    credential: "/certificates/cert-dicoding-cloud-genai-aws.png",
    verifyUrl: "https://dicoding.com/certificates/1OP87Y3E8ZQK",
  },
  {
    name: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    date: "Aug 2026",
    tag: "Programming / Python",
    description:
      "Industry-standard Python programming certification covering data structures, control flow, object-oriented programming, PEP8 standards, and unit testing.",
    credential: "/certificates/cert-dicoding-python.png",
    verifyUrl: "https://dicoding.com/certificates/QLZ9NDMDDZ5D",
  },
  {
    name: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia",
    date: "Aug 2026",
    tag: "AI / Fundamentals",
    description:
      "Competency certification covering core Artificial Intelligence principles, data preparation for AI, and fundamental Machine Learning and Deep Learning concepts.",
    credential: "/certificates/cert-dicoding-dasar-ai.png",
    verifyUrl: "https://dicoding.com/certificates/MEPJO800JZ3V",
  },
  {
    name: "Belajar Penggunaan Generative AI",
    issuer: "Dicoding Indonesia",
    date: "Jun 2026",
    tag: "AI / Generative AI",
    description:
      "Practical training on Large Language Models (LLMs), effective prompt engineering, AI ethics, and integrating Generative AI into real-world workflows.",
    credential: "/certificates/cert-dicoding-generative-ai.png",
    verifyUrl: "https://dicoding.com/certificates/07Z67E6E2PQR",
  },
  {
    name: "AI Praktis untuk Produktivitas",
    issuer: "Dicoding Indonesia",
    date: "Jun 2026",
    tag: "AI / Productivity",
    description:
      "Applied AI certification focusing on utilizing modern AI tools, structured prompting, and responsible AI practices to boost daily professional productivity.",
    credential: "/certificates/cert-dicoding-ai-produktivitas.png",
    verifyUrl: "https://dicoding.com/certificates/N9ZONJY96XG5",
  },
  {
    name: "Dicoding Developer Conference 2026",
    issuer: "Dicoding Indonesia · EKRAF · DBS · IBM · Indosat",
    date: "Apr 2026",
    tag: "Conference",
    description:
      "National developer conference exploring applied AI engineering, cloud-native infrastructure, DevOps best practices, and Indonesia's digital tech ecosystem.",
    credential: "/certificates/cert-ddc-2026.png",
  },
  {
    name: "Magang Mandiri Kampus Merdeka · Project Manager Intern",
    issuer: "PT Gudha Pranahara Indonesia × Kampus Merdeka",
    date: "May — Jul 2025",
    tag: "Internship / PM",
    description:
      "Three-month Kampus Merdeka internship managing client branding projects, coordinating cross-functional timelines, and delivering periodic progress evaluations.",
    credential: "/certificates/cert-gudha-pranahara-pm.png",
  },
  {
    name: "Sertifikat Apresiasi Magang · Project Management",
    issuer: "PT. Ring Media Nusantara (Ringnet ISP)",
    date: "2025",
    tag: "Internship / PM",
    description:
      "Appreciation for leading IT project planning, SRS documentation, and system workflow coordination for the MyRingnet mobile application.",
    credential: "/certificates/cert-ringnet-pm.png",
  },
  {
    name: "Java Programming (Test Automation University)",
    issuer: "Test Automation University (Applitools)",
    date: "Nov 2024",
    tag: "Automation / Java",
    description:
      "Comprehensive Java programming course covering object-oriented design, data collections, and core coding foundations for automated software testing.",
    credential: "/certificates/cert-tau-java-programming.png",
  },
  {
    name: "Setting a Foundation for Successful Test Automation",
    issuer: "Test Automation University (Applitools)",
    date: "Nov 2024",
    tag: "QA / Automation",
    description:
      "Foundational course on designing sustainable test automation strategies, selecting testable workflows, and building reliable QA engineering practices.",
    credential: "/certificates/cert-tau-foundation-automation.png",
  },
  {
    name: "Expert Visual Testing Strategies",
    issuer: "Test Automation University (Applitools)",
    date: "Dec 2024",
    tag: "QA / Visual Testing",
    description:
      "Advanced course on scaling automated visual testing strategies, managing dynamic UI states, and integrating visual checks into CI/CD pipelines.",
    credential: "/certificates/cert-tau-visual-testing-expert.png",
  },
  {
    name: "Advanced Visual Testing Techniques",
    issuer: "Test Automation University (Applitools)",
    date: "Dec 2024",
    tag: "QA / Visual Testing",
    description:
      "Specialized training on handling dynamic web layouts, cross-browser visual validation, and precision UI regression assertions.",
    credential: "/certificates/cert-tau-visual-testing-advanced.png",
  },
  {
    name: "The Basics of Visual Testing",
    issuer: "Test Automation University (Applitools)",
    date: "Dec 2024",
    tag: "QA / Visual Testing",
    description:
      "Introductory course on automated visual testing concepts, detecting UI regressions, and ensuring visual consistency across web applications.",
    credential: "/certificates/cert-tau-visual-testing-basics.png",
  },
  {
    name: "Pelatihan Digital Marketing (24 JPL)",
    issuer: "DISKUKMP Kota Banjar",
    date: "Nov 2026",
    tag: "Digital Marketing",
    description:
      "Intensive 24-hour digital marketing workshop covering online branding, content strategy, and digital customer acquisition for SMEs.",
    credential: "/certificates/cert-diskukmp-digital-marketing.png",
  },
  {
    name: "Mini Course: Intro to Digital Marketing",
    issuer: "RevoU (PT Revolusi Cita Edukasi)",
    date: "Jul 2024",
    tag: "Digital Marketing",
    description:
      "Two-week certified mini course covering digital marketing funnels, audience segmentation, paid/organic channels, and campaign performance metrics.",
    credential: "/certificates/cert-revou-digital-marketing.png",
  },
  {
    name: "Medali Perak Olimpiade Sains Nasional (KSPI) · Bahasa Indonesia",
    issuer: "Pusat Kejuaraan Sains Nasional · FT Universitas Siliwangi",
    date: "Sep 2023",
    tag: "National Olympiad / Silver Medal",
    description:
      "Awarded Silver Medal in the Indonesian Language category at the national-level Kompetisi Sains Pelajar Se-Indonesia (KSPI) science olympiad, representing Universitas Siliwangi.",
    credential: "/certificates/cert-adhisaintOlimp.png",
  },
] as const;

export const editableItems = [
  "Professional profile photo",
  "Resume PDF URL",
  "GitHub URL",
  "Project case study, live demo, and source URLs",
  "Credential URLs",
  "Confirmed 2026 Global Game Jam detail",
  "Production contact-form service (the site currently uses a safe mailto fallback)",
] as const;
