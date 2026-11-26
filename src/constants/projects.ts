import { Project } from "@/lib/types";

export type { Project, ProjectCaseStudy, ProjectFocus, ProjectScreenshot } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "omnicrypto",
    title: "OmniCrypto",
    tagline: "Quantitative Crypto Perpetuals Signal Engine & Dashboard",
    description:
      "Full-stack quantitative signal engine and TradingView web terminal analyzing Bybit USDT perpetual futures across 1H and 4H candle closes, paired with an asynchronous Telegram alert bot.",
    focus: "Web Engineering & AI",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "TradingView Lightweight Charts",
      "FastAPI",
      "Python",
      "Polars",
      "LightGBM / CatBoost / XGBoost",
      "PostgreSQL / TimescaleDB",
      "Redis",
      "aiogram",
    ],
    coverImage: "/images/projects/omnicrypto/dashboard.webp",
    images: [
      "/images/projects/omnicrypto/dashboard.webp",
      "/images/projects/omnicrypto/quant-modal.webp",
      "/images/projects/omnicrypto/signals-feed.webp",
      "/images/projects/omnicrypto/mobile-dashboard.webp",
    ],
    liveUrl: "https://omnicrypto.vercel.app/",
    githubUrl: "https://github.com/pamilerinsimon03/OmniCrypto-V2",
    caseStudy: {
      overview: {
        summary:
          "OmniCrypto is a non-custodial quantitative market intelligence web app and Telegram alert service for 1-hour and 4-hour USDT perpetual futures setups across 20 to 30 liquid pairs on Bybit. Users authenticate via Telegram OAuth, configure up to five watchlist pairs, inspect real-time TradingView price charts overlaid with entry, stop-loss, and tiered take-profit levels, and receive bar-close alerts through @OmniCryptoBot.",
        role: "Full-Stack Engineer & Quantitative Systems Architect",
        deploymentNote:
          "Live split-cloud deployment: Next.js 14 dashboard on Vercel, containerized FastAPI worker with embedded Redis 7 on Render (Frankfurt), and Neon Serverless PostgreSQL 16.",
      },
      problemAndConstraints: [
        "Most retail crypto signal tools run indicators on unclosed intraday ticks, causing signal repainting, lookahead leakage between training and live inference, and missed risk boundaries.",
        "Computing derivatives features across 25+ perpetual pairs with database lateral subqueries initially took ~2,800 ms per candle close, risking delayed alert dispatch.",
        "Free-tier cloud constraints ruled out external rate-limited Redis SaaS tiers (such as Upstash's 500k command cap) and required continuous keep-alive health checks so WebSocket market feeds stayed connected.",
        "Any user-facing dashboard needed to remain 100% non-custodial (zero exchange API keys or automated order execution) while showing the exact drivers and risk math behind every signal.",
      ],
      architectureAndDecisions: [
        {
          title: "Strict Bar-Close Execution & In-Memory Polars Pipeline",
          detail:
            "Feature calculation and inference run strictly on closed 1H and 4H candle boundaries (is_closed = TRUE). Replacing SQL lateral subqueries with Polars in-memory join_asof cut bar-close feature evaluation across the 21-feature stationarized matrix from ~2,800 ms to ~5 ms, pre-warmed with 30 hours of historical telemetry at startup.",
        },
        {
          title: "3-Tier Setup Engine & V3 Decoupled Meta-Ensemble",
          detail:
            "Setups are evaluated in priority order: Priority 1 Squeeze Reversal / Liquidation Cascade, Priority 2 5-Pillar Dynamic Range Bounce, and Priority 3 V3 Decoupled Meta-Labeling Ensemble (separate Long and Short binary models combining LightGBM, CatBoost, and XGBoost with PAVA/IVAP conformal probability bounds).",
        },
        {
          title: "Circuit Breakers, Portfolio Risk Guard & Friction Math",
          detail:
            "Pre-execution circuit breakers suppress signals during macro volatility spikes (volatility_ratio > 2.50), illiquid chop (volume_ratio_20 < 0.30), extreme funding crowding (with a corridor for squeeze reversals), spread expansion, or missing telemetry. PortfolioRiskGuard caps exposure at 2 active positions per symbol (1 on 1H, 1 on 4H) with directional post-loss cooldowns and a 0.16% round-trip fee/slippage offset.",
        },
        {
          title: "Embedded Container Redis & Autonomous Prime Scanner",
          detail:
            "Bundled a local Redis 7 daemon inside the Render Docker container with a 100 MB LRU ceiling to deliver sub-millisecond pub/sub and stream writes without external command caps. A 60-second background scanner scores active signals and runs a Tavily news/security check before promoting a Prime Pick #1.",
        },
      ],
      walkthrough: [
        {
          src: "/images/projects/omnicrypto/dashboard.webp",
          title: "Quantitative Terminal Dashboard",
          alt: "OmniCrypto V2.0 desktop dashboard with TradingView chart, HeroStatBar, watchlist filter, and Prime Pick card",
          caption:
            "Top telemetry bar, TradingView Lightweight Charts canvas with 1H/4H switching, 25-pair watchlist filter, and the pinned Prime Pick #1 card with execution rationale and news audit.",
          device: "desktop",
        },
        {
          src: "/images/projects/omnicrypto/quant-modal.webp",
          title: "Quantitative Transparency Breakdown",
          alt: "QuantTransparencyModal showing composite conviction breakdown, Polars feature inputs, weights, and zero-leakage notice",
          caption:
            "Clicking any signal opens QuantTransparencyModal, exposing Polars engineered feature values, tree weights, prime composite sub-scores, and the zero-leakage lagging invariant.",
          device: "desktop",
        },
        {
          src: "/images/projects/omnicrypto/signals-feed.webp",
          title: "Signal Intelligence Feed & Regime Filters",
          alt: "Signal Intelligence page showing symbol search, timeframe and direction toggles, and market regime filters",
          caption:
            "Dedicated /signals route supporting real-time WebSocket updates, watchlist filtering, timeframe (1H/4H) and direction toggles, plus dynamic market regime pills.",
          device: "desktop",
        },
        {
          src: "/images/projects/omnicrypto/mobile-dashboard.webp",
          title: "Responsive Mobile Trading View",
          alt: "OmniCrypto mobile layout at 390x844 with bottom navigation bar and compact chart controls",
          caption:
            "Mobile layout at 390px with horizontal stat scrolling, touch-friendly watchlist toggles, and a fixed bottom bar for Dashboard, Signals, Watchlist, and Telegram Account pairing.",
          device: "mobile",
        },
      ],
      outcomeAndState: [
        "Shipped a live Next.js 14 dashboard on Vercel paired with a FastAPI + Docker worker on Render, Neon PostgreSQL 16 storage, and @OmniCryptoBot via aiogram v3.",
        "Implemented 22 PyTest suites covering non-leakage, circuit breakers, portfolio arbitration, expired trade accounting, and feature parity.",
        "Added an automated 30-day shadow retraining pipeline gated by out-of-sample thresholds (EV >= 0.40R, Sharpe >= 1.50, MaxDD <= 15.0%) plus an admin-only historical audit ledger (/admin/history) with CSV export.",
      ],
    },
  },
  {
    slug: "dfms",
    title: "DFMS (University of Ibadan)",
    tagline: "Hardened Academic File Archiving & Verification Portal",
    description:
      "Security-hardened PHP 8.2 MVC and MariaDB academic records portal with two-stage RBAC/IDOR scoping, ClamAV and Tesseract OCR upload validation, kernel file streaming, tamper-evident audit logs, and NDPA 2023 compliance.",
    focus: "Security & Systems",
    stack: [
      "PHP 8.2",
      "MariaDB / MySQL",
      "JavaScript (ES6+)",
      "HTML5 & CSS3",
      "ClamAV",
      "Tesseract OCR",
      "ImageMagick",
      "PHPUnit",
      "PHPStan",
    ],
    coverImage: "/images/projects/dfms/student-dashboard.webp",
    images: [
      "/images/projects/dfms/student-dashboard.webp",
      "/images/projects/dfms/login.webp",
      "/images/projects/dfms/admin-dashboard.webp",
      "/images/projects/dfms/admin-verifications.webp",
    ],
    githubUrl: "https://github.com/pamilerinsimon03/DFMS",
    caseStudy: {
      overview: {
        summary:
          "DFMS is a web-based digital file archiving and verification portal built for the University of Ibadan. Students upload required academic and clearance documents through a single-page front controller, while department, faculty, and super administrators review, verify, and audit submissions.",
        role: "Full-Stack & Application Security Engineer",
        deploymentNote:
          "Institutional academic system with production Apache/Nginx hardening configs and systemd worker units; no public internet instance is exposed.",
      },
      problemAndConstraints: [
        "Baseline security audits revealed classic web-portal exposures: sequential integer IDs in routes, direct document-root access to configuration and upload paths, missing query-level multi-tenant scoping, and synchronous file checks.",
        "Uploaded student scans (admission letters, birth certificates, receipts) often arrived blurry or forged, requiring automated quality and identity cross-checks before reaching an administrator's queue.",
        "Academic records are subject to statutory retention and privacy obligations under the Nigeria Data Protection Act (NDPA 2023) and GAID 2025, demanding both immutable auditability and data-subject rights workflows.",
      ],
      architectureAndDecisions: [
        {
          title: "Two-Stage Authorization & UUIDv4 Boundary Translation",
          detail:
            "AccessControlMiddleware enforces fail-closed route permissions across four roles (super_admin, faculty_admin, department_admin, student), while AccessScope injects parameterized SQL predicates (buildDocumentScopeFilter, buildUserScopeFilter) directly into queries to stop IDOR. Public endpoints expose only RFC 4122 UUIDv4 public_id values.",
        },
        {
          title: "Isolated Salted HMAC Storage & Kernel File Streaming",
          detail:
            "StoragePathResolver keeps files outside the webroot (../dfms_private/secure_uploads) with 0750 directories, 0640 files, realpath() traversal checks, and HMAC-SHA256 content addressing sharded by session, department, and level. FileDeliveryService streams clean files via Apache X-Sendfile or Nginx X-Accel-Redirect under sandbox CSP headers.",
        },
        {
          title: "Asynchronous ClamAV, Blur & OCR Pipeline",
          detail:
            "Uploads stage in a 0700 _staging directory and run through queue_worker.php: chunked ClamAV nINSTREAM socket scanning (fail-closed in production), discrete Laplacian variance blur scoring (threshold >= 100), and Tesseract OCR regex cross-checking against stored matric numbers and candidate names.",
        },
        {
          title: "Tamper-Evident Audit Chain & NDPA Compliance",
          detail:
            "AuditService links every log row via SHA-256 hash chaining (H_i = SHA-256(H_{i-1} || canonical JSON)), enforced by MariaDB triggers that reject UPDATE and DELETE statements. data_subject_rights.php provides machine-readable JSON exports, audited rectification diffs, processing restriction flags, and automated non-core retention cleanup.",
        },
      ],
      walkthrough: [
        {
          src: "/images/projects/dfms/login.webp",
          title: "Portal Authentication Entry",
          alt: "DFMS University of Ibadan portal login screen with matric number and password fields",
          caption:
            "Single front-controller login interface backed by per-IP and per-user sliding-window rate limiting, synchronizer CSRF protection, and single-use SHA-256 password reset and student activation tokens.",
          device: "desktop",
        },
        {
          src: "/images/projects/dfms/student-dashboard.webp",
          title: "Student Document Workspace",
          alt: "DFMS student dashboard displaying academic metadata, uploaded document statuses, upload dropzone, and pending checklist",
          caption:
            "Student dashboard showing programme metadata, verified/pending document cards, required upload checklist, and magic-byte validated file upload staging.",
          device: "desktop",
        },
        {
          src: "/images/projects/dfms/admin-dashboard.webp",
          title: "Administrator Analytics & Queue Overview",
          alt: "DFMS admin dashboard showing total, verified, and pending document metrics alongside upload charts and pending review table",
          caption:
            "Scoped admin overview displaying department/faculty document counts, session upload activity, status breakdown, and documents awaiting manual sign-off.",
          device: "desktop",
        },
        {
          src: "/images/projects/dfms/admin-verifications.webp",
          title: "Admin Verifications Queue",
          alt: "DFMS admin verifications table filtering uploaded, pending, verified, and rejected academic files",
          caption:
            "Verification queue filtered by status tabs and scoped by AccessScope predicates so department and faculty reviewers only see records within their jurisdiction.",
          device: "desktop",
        },
      ],
      outcomeAndState: [
        "Verified all 20 thesis security design requirements in docs/GAP_REPORT.md against physical source lines.",
        "Passes 85 automated PHPUnit tests (540 assertions) covering RBAC, IDOR boundaries, storage isolation, ClamAV streaming, blur/OCR checks, CSRF, rate limiting, audit hash chains, and NDPA workflows, alongside 0 errors in PHPStan Level 5 and Psalm.",
        "Includes production deployment runbooks (nginx.sample.conf, apache.sample.conf, systemd worker/timer units, and GitHub Actions CI/security scan workflows).",
      ],
    },
  },
  {
    slug: "nspired-ink",
    title: "Nspired Ink Publications",
    tagline: "Direct-to-Consumer Author Storefront & Publishing Agency",
    description:
      "Editorial e-commerce platform and Amazon KDP service booking site for nine-time published author Angelia L. Clark, featuring dual Stripe and PayPal checkout, dynamic shipping, automated packing slips, and Calendly onboarding.",
    focus: "E-Commerce & Product",
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "Stripe",
      "PayPal SDK",
      "Resend",
      "React Email",
      "Calendly",
      "Zod",
    ],
    coverImage: "/images/projects/nspired-ink/home.webp",
    images: [
      "/images/projects/nspired-ink/home.webp",
      "/images/projects/nspired-ink/books-catalog.webp",
      "/images/projects/nspired-ink/publishing-services.webp",
      "/images/projects/nspired-ink/mobile-home.webp",
    ],
    liveUrl: "https://www.nspiredinkk.com/",
    githubUrl: "https://github.com/pamilerinsimon03/Nspired-Web",
    caseStudy: {
      overview: {
        summary:
          "Nspired Ink Publications is a commercial storefront and boutique Amazon KDP publishing agency platform built for author and founder Angelia L. Clark. It lets readers browse and order signed physical books worldwide while guiding aspiring authors through seven structured self-publishing service tiers and paid strategy consultations.",
        role: "Full-Stack Developer & UI/Product Designer",
        deploymentNote:
          "Live production web application at nspiredinkk.com with Stripe, PayPal, Resend email fulfillment, and Calendly scheduling.",
      },
      problemAndConstraints: [
        "Physical book fulfillment is handled manually by the author rather than a third-party warehouse, so every paid order must generate a complete, print-ready packing slip with verified mailing details immediately upon payment capture.",
        "Customers needed frictionless guest checkout across both US domestic and international destinations without creating user accounts, while preventing client-side tampering with book prices or shipping fees.",
        "The site serves two distinct audiences: readers buying books and aspiring authors booking $100 consultations or $275 to $850 publishing packages governed by explicit deposit and revision rules.",
      ],
      architectureAndDecisions: [
        {
          title: "Server-Authoritative Pricing & Location Shipping Engine",
          detail:
            "The Zustand cart persists product IDs and quantities in localStorage, while /api/checkout/stripe, /api/checkout/paypal, and /api/shipping ignore client-submitted prices and resolve authoritative amounts directly from content/books.ts and lib/shipping.ts ($5.00 domestic base + $1.50/book vs. $20.00 international base + $3.50/book), guarded by sliding-window rate limiting.",
        },
        {
          title: "Cryptographically Verified Dual-Gateway Fulfillment",
          detail:
            "Stripe webhooks verify stripe-signature headers via stripe.webhooks.constructEvent(), and PayPal webhooks verify transmission headers and captured amounts server-side. Verified orders normalize into a Zod-validated contract and dispatch two parallel Resend React Email templates: a buyer receipt and an actionable packing slip to the author.",
        },
        {
          title: "Upfront Intake & Calendly Consultation Funnel",
          detail:
            "Service tiers clearly separate 100% upfront consultations ($100), file-delivery balances (Tiers 2 and 3), and 50% deposit tiers (Tiers 4 to 7). Before scheduling via Calendly, an intake modal collects manuscript progress, genre, word count, and timeline.",
        },
        {
          title: "Static Content Architecture & Editorial Design System",
          detail:
            "Catalog titles, publishing tiers, and quotes live in typed static modules (content/books.ts, content/services.ts, content/quotes.ts) for fast builds without database overhead, styled on a high-contrast light palette (#FFFFFF canvas, #111113 ink, #C5A059 gold actions, #5B2C6F accent pills).",
        },
      ],
      walkthrough: [
        {
          src: "/images/projects/nspired-ink/home.webp",
          title: "Editorial Landing & Pre-Order Spotlight",
          alt: "Nspired Ink Publications desktop homepage showing announcement bar, navigation, hero typography, and founder portrait",
          caption:
            "Hero layout pairing editorial serif typography with Angelia L. Clark's studio portrait plinth, quick navigation to Books and Publishing Services, and the top announcement bar for the LOVE Diaries pre-order.",
          device: "desktop",
        },
        {
          src: "/images/projects/nspired-ink/books-catalog.webp",
          title: "12-Title Catalog with Author & Genre Filters",
          alt: "Nspired Ink books catalog page displaying author collection tabs, genre filter pills, search input, and book cards",
          caption:
            "Interactive /books catalog supporting author filtering (All Titles, Angelia L. Clark, A'Naijah's Corner), genre chips, keyword search, quick-view modals, and slide-out CartDrawer actions.",
          device: "desktop",
        },
        {
          src: "/images/projects/nspired-ink/publishing-services.webp",
          title: "7-Tier Amazon KDP Publishing Packages",
          alt: "Nspired Ink publishing services page comparing Tier 1 consultation, Tier 2 cover design, and Tier 7 flagship full-service package",
          caption:
            "Structured /services pricing grid communicating upfront payment rules, 50% deposit milestones, cover revision caps, and direct routing to /consultations and /policies.",
          device: "desktop",
        },
        {
          src: "/images/projects/nspired-ink/mobile-home.webp",
          title: "Mobile Commerce & Navigation",
          alt: "Nspired Ink mobile homepage at 390x844 showing responsive hero, CTAs, and header cart button",
          caption:
            "Mobile-first 390px layout preserving clear CTA hierarchy, single-tap cart access, and readable editorial spacing.",
          device: "mobile",
        },
      ],
      outcomeAndState: [
        "Launched in production at nspiredinkk.com with 12 catalog titles (including the LOVE Diaries pre-order with complimentary companion journal logic) and 7 publishing packages.",
        "Completed security and fulfillment hardening across Stripe metadata limits, PayPal captured-amount checks, shipping endpoint rate limiting, and CSP headers.",
        "Maintains strict TypeScript compilation and clean Next.js App Router static/API route separation.",
      ],
    },
  },
  {
    slug: "rxshield",
    title: "RxShield",
    tagline: "Offline-First Local-Edge Clinical Prescription Safety PWA",
    description:
      "Browser-based clinical safety Progressive Web App combining INT8 ONNX WebAssembly OCR, embedded SQLite clinical rules, and optional online VLM parsing to intercept prescription dosage errors and drug-drug interactions at dispensing.",
    focus: "Edge AI & Healthcare",
    stack: [
      "Next.js 14",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "ONNX Runtime Web (WASM)",
      "SQLite WASM",
      "Comlink Web Workers",
      "Python",
      "PyTorch",
      "Gemini 2.5 Flash",
      "Groq",
    ],
    coverImage: "/images/projects/rxshield/scan-workbench.webp",
    images: [
      "/images/projects/rxshield/scan-workbench.webp",
      "/images/projects/rxshield/triage-danger.webp",
      "/images/projects/rxshield/triage-warning.webp",
      "/images/projects/rxshield/mobile-verify.webp",
    ],
    liveUrl: "https://rx-shield-phi.vercel.app/",
    githubUrl: "https://github.com/pamilerinsimon03/RxShield",
    caseStudy: {
      overview: {
        summary:
          "RxShield is an offline-first Progressive Web App designed for understaffed, connectivity-constrained clinics to catch prescribing errors before medication is dispensed. Clinicians capture a static frame of a handwritten prescription, extract drug names and dosages on-device using WebAssembly computer vision, and validate them deterministically against compiled WHO Essential Medicines, Nigeria Standard Treatment Guidelines (NSTG), and OpenFDA interaction tables.",
        role: "Sole Engineer & Product Designer",
        deploymentNote:
          "Static-export Next.js PWA deployed on Vercel with Cross-Origin Opener/Embedder Policy headers for multi-threaded WebAssembly execution.",
      },
      problemAndConstraints: [
        "Rural clinics often face unstable power and zero cellular data, meaning core prescription extraction and drug-interaction checks cannot depend on remote servers or cloud databases.",
        "Continuous live video OCR causes thermal throttling and battery drain on low-end tablets, while main-thread tensor inference freezes the UI.",
        "Generative models alone cannot be trusted to invent clinical contraindications or silently correct dangerous dosages; clinical rules must remain deterministic and traceable to medical guidelines.",
      ],
      architectureAndDecisions: [
        {
          title: "Python Offline Compilation Pipeline (rxshield-pipeline)",
          detail:
            "Sequential scripts ingest WHO Essential Medicines directories, OpenFDA adverse event logs, and NSTG PDF chapters into a compact SQLite database (rxshield_core.db) alongside synthetic prescription training data used to train and INT8-quantize a PyTorch CRNN model into crnn_int8.onnx.",
        },
        {
          title: "Comlink Web Workers & Static Shutter Capture",
          detail:
            "CameraViewfinder captures a single cropped frame (Line Scan or Block Scan) instead of running continuous video inference. Pixel buffers transfer off the main thread via Comlink to vision.worker.ts (@onnxruntime/web) and db.worker.ts (@sqlite.org/sqlite-wasm), with Fuse.js and Levenshtein normalization mapping OCR tokens to generic IDs.",
        },
        {
          title: "Hybrid Online-Offline Parser with Deterministic Clinical Rules",
          detail:
            "Offline mode runs strictly on local ONNX WASM and SQLite. When online, useHybridPrescriptionParser races local OCR against structured JSON extraction from Gemini 2.5 Flash (with Groq qwen/qwen3.6-27b fallback). Regardless of extraction source, all dosage bounds and drug-drug interactions are evaluated deterministically against SQLite tables.",
        },
        {
          title: "Zero-Alert-Fatigue 3-Tier Triage & Static Edge Headers",
          detail:
            "Routine compliant prescriptions pass cleanly (Green), demographic risks require explicit pregnancy/renal checklist sign-off (Amber), and toxic overdoses or severe interactions lock dispensing with exact guideline citations (Crimson). vercel.json serves COOP same-origin and COEP require-corp headers so SharedArrayBuffer WASM threads run in production.",
        },
      ],
      walkthrough: [
        {
          src: "/images/projects/rxshield/scan-workbench.webp",
          title: "Static Shutter Capture & Simulation Workbench",
          alt: "RxShield Scan workspace with Line Scan and Block Scan camera crop guides, summary pill tray, and simulation scenarios",
          caption:
            "Main Scan workspace featuring Line/Block scan crop guides, live extracted token tray, online/offline indicator, and a three-scenario simulation panel for testing without physical prescriptions.",
          device: "desktop",
        },
        {
          src: "/images/projects/rxshield/triage-danger.webp",
          title: "Tier 3 Hard Block for Lethal Drug Interactions",
          alt: "RxShield Verify dashboard displaying Crimson DANGER (LOCKED) state for Clarithromycin plus Simvastatin interaction",
          caption:
            "Scenario C hard block triggered for Clarithromycin + Simvastatin, locking the dispense button and surfacing the rhabdomyolysis contraindication, guideline citation panel, and optional Cloud Safety Triage.",
          device: "desktop",
        },
        {
          src: "/images/projects/rxshield/triage-warning.webp",
          title: "Tier 2 Conditional Demographic Gate",
          alt: "RxShield Verify dashboard displaying Amber WARNING state for Methotrexate with pregnancy check override gate",
          caption:
            "Scenario B conditional clearance for Methotrexate 7.5 mg, holding approval disabled until the clinician explicitly verifies the required pregnancy/renal clearance checklist.",
          device: "desktop",
        },
        {
          src: "/images/projects/rxshield/mobile-verify.webp",
          title: "Mobile Clinical Verification View",
          alt: "RxShield mobile verification screen at 390x844 with bottom navigation tabs and locked danger card",
          caption:
            "Force-baked light mode mobile UI at 390px designed for tablet and phone readability under bright clinic lighting, paired with bottom navigation across Scan, Verify, History, and Settings.",
          device: "mobile",
        },
      ],
      outcomeAndState: [
        "Deployed as a static-export PWA on Vercel (rx-shield-phi.vercel.app) with automated service-worker precaching (inject-sw-precache.js) and a bundle-size audit script keeping distribution artifacts under the 45 MB ceiling.",
        "Includes AccessShield local PIN lock (2990), Override History audit log backed by SQLite, and configurable local-only vs. cloud-parallel inference settings.",
        "Verified offline local execution via WebAssembly ONNX Runtime and SQLite WASM without external backend infrastructure.",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
