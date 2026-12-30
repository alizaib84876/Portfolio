export const profile = {
  name: "Muhammad Ali Zaib",
  location: "Sargodha, Punjab",
  email: "muhammad.alizaib32@gmail.com",
  phone: "+92 371 3883537",
  phoneHref: "tel:+923713883537",
  linkedin: "https://www.linkedin.com/in/muhammad-ali-zaib-b0bb64287",
  linkedinLabel: "linkedin.com/in/muhammad-ali-zaib-b0bb64287",
  github: "https://github.com/alizaib84876",
  resume: "/Muhammad-Ali-Zaib-Resume.pdf",
  roles: ["AI/ML Engineer"],
};

export type CaseStudy = {
  slug: string;
  question: string;
  pipeline: string[];
  metrics: [string, string][];
  sections: [string, string][];
};

export type Project = {
  title: string;
  href: string;
  context: string;
  summary: string;
  points: string[];
  tags: string[];
  stat?: { value: string; label: string };
  image?: string;
  demo?: string;
  manuscript?: string;
  video?: string;
  caseStudy: CaseStudy;
};

/**
 * Selected work shown on the site.
 * Add a project by appending an object to this array.
 */
export type Role = {
  title: string;
  org: string;
  dates: string;
  meta: string;
  points: string[];
};

export const experience: Role[] = [
  {
    title: "Data Analyst & Developer",
    org: "Al-Hafiz Protein Farms",
    dates: "Jul 2026 — Present",
    meta: "Part-time · Hybrid · Sargodha",
    points: [
      "Built and deployed FlockOps, a commercial poultry management platform for six farms with a combined capacity of approximately 180,000 birds.",
      "Connected shed reports to flock counts and inventory. Workers can log offline and track pending submissions when connectivity returns.",
      "Automated purchase entries in farm ledgers and built dashboards for missing reports, feed forecasts, vaccination reminders and batch profitability.",
      "Implemented PostgreSQL access policies for owners, supervisors and workers, with correction histories for operational and financial records.",
    ],
  },
  {
    title: "Data Science & Analytics Intern",
    org: "DevelopersHub Corporation",
    dates: "May 2025 — Jul 2025",
    meta: "Internship · Remote · Islamabad",
    points: [
      "Built classification and prediction models in Python with Pandas, Scikit-learn, Matplotlib, and Seaborn.",
      "Trained a random forest on 10,000 customer records and evaluated precision, recall and F1 for the churn class.",
      "Compared logistic regression and a decision tree for loan-approval prediction, after cleaning, transforming, and visualizing the data.",
      "Ran exploratory analysis across several datasets to find patterns and the features that mattered.",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "DyslexAI",
    href: "https://github.com/alizaib84876/DyslexAI",
    demo: "https://dyslexai-app.netlify.app/",
    video: "https://drive.google.com/file/d/1V3ufYPINTaTP4fLD4qLrNGBkj5osZMEG/view?usp=sharing",
    context: "Degree project",
    summary:
      "A three-person final year project that turns handwritten answers into personalised exercises for children with dyslexia.",
    points: [
      "Compared preprocessing and segmentation methods to preserve reading order, then integrated docTR, TrOCR and a language model to transcribe and correct each response.",
      "Designed adaptive exercises from real-time performance signals, with dynamic skill progression and LLM feedback.",
      "Shipped the platform in FastAPI, React, TypeScript, PostgreSQL, and Supabase, with teacher dashboards and gamified daily practice.",
      "Presented at the FAST–NUCES job fair.",
    ],
    tags: ["Computer vision", "NLP", "FastAPI", "React", "TypeScript", "PostgreSQL"],
    stat: { value: "3-stage", label: "OCR pipeline" },
    image: "/projects/dyslexai.jpeg",
    caseStudy: {
      slug: "dyslexai",
      question: "How can a handwritten answer guide a child’s next exercise?",
      pipeline: ["Student exercise", "Handwriting, typing or tracing", "Evaluation", "Mistake analysis", "Personalized practice"],
      metrics: [["0.270", "Best word error rate"], ["0.175", "Best character error rate"]],
      sections: [
        ["Reading a full page", "TrOCR reads a line at a time. Feeding it a whole page risks losing the order of the answer. The team compared preprocessing and segmentation methods, then used docTR to locate text regions and passed them to TrOCR in reading order. A language model used the surrounding sentence to correct transcription errors."],
        ["Choosing the next exercise", "Typed and traced answers skip handwriting recognition. The platform evaluates each attempt and uses recurring mistakes to identify skills that need practice. As performance changes, so do the exercises and feedback."],
        ["Following progress", "The React interface connects to a FastAPI backend that stores attempts in Supabase through SQLAlchemy. Students see daily practice and teachers can review progress. The team presented the platform at the FAST–NUCES job fair."],
        ["What the scores measure", "The error rates above measure transcription on the evaluation set. Measuring learning gains would require following students over time with their teachers. DyslexAI supports practice and does not diagnose dyslexia."],
      ],
    },
  },
  {
    title: "FlockOps",
    caseStudy: {
      slug: "flockops",
      question: "How can a farm record each event once and keep flock counts, stock and finances in sync?",
      pipeline: ["Set up farms, sheds and team access", "Place chicks and record initial costs", "Receive feed, medicines and vaccines", "Log daily activity, even offline", "Sync and reconcile records", "Review alerts and feed forecasts", "Record harvest and sales", "Close and compare batches"],
      metrics: [["6", "Farms using FlockOps"], ["≈180,000", "Combined bird capacity"]],
      sections: [
        ["One history for each flock", "Paper logs and separate spreadsheets made it hard to spot missing reports or trace costs back to a batch. In FlockOps, each organization has farms, each farm has sheds, and each shed retains its previous batches. A new flock starts with a placement date, breed, chick count and purchase cost."],
        ["Reporting without a signal", "Workers record deaths, culls, feed, water and sample weights for their assigned sheds. Dexie.js queues entries in IndexedDB until the device reconnects. Sync indicators distinguish pending and failed submissions. Supervisors can filter the dashboard by date and farm to see which reports are still missing."],
        ["What changes after a report", "PostgreSQL functions and triggers validate quantities against available birds and stock. Closing birds equal the opening count minus deaths, culls and birds sold. A feed entry also deducts the amount from inventory in the same transaction. Correction histories preserve the old and new values, reason and timestamp."],
        ["Planning the next delivery", "Feed can arrive in bags or kilograms and move between farms. FlockOps estimates days of feed remaining from stock on hand, recent usage, flock size and changes in consumption as birds grow. It also tracks medicine and vaccine usage, flags approaching expiry dates and reminds staff about upcoming or overdue vaccinations."],
        ["Following costs through harvest", "Chick placement and feed and medicine purchases flow into financial reports automatically. Owners can attach receipts, separate shared farm costs from flock expenses and calculate sales from weighbridge records. Closing a batch keeps its revenue, expenses and production history available for comparison."],
        ["Keeping farm data separate", "Supabase Auth identifies each user. PostgreSQL row-level security isolates organizations and limits workers to assigned sheds and supervisors to assigned farms. Owners manage team access and review finances. Supabase Storage holds expense receipts."],
      ],
    },
    href: "https://github.com/alizaib84876/FlockOps",
    demo: "https://flock-ops-theta.vercel.app",
    context: "Full-Stack Developer · Al-Hafiz Protein Farms",
    summary: "FlockOps connects daily shed reports, inventory and finances across six commercial poultry farms. Workers can log offline, and owners can track each flock from chick placement to harvest.",
    points: [
      "Built a multi-tenant SaaS application with Next.js, React, TypeScript and Tailwind CSS. Supabase Auth and PostgreSQL row-level security enforce access for owners, supervisors and workers.",
      "Queued offline reports in IndexedDB with Dexie.js. SQL and PL/pgSQL functions validate bird counts and reconcile stock when reports sync.",
      "Estimated remaining feed days from inventory, flock size, consumption and growth trends. Added low-stock alerts, expiry warnings and vaccination reminders.",
      "Linked chick, feed and medicine purchases to farm ledgers, stored receipts in Supabase Storage and calculated revenue from weighbridge sales.",
      "Used Docker for local Supabase development, versioned database migrations in Git and automated production deployments on Vercel.",
    ],
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Dexie.js"],
    image: "/projects/flockops-overview.png",
  },
  {
    title: "ArtSight",
    caseStudy: {
      slug: "artsight",
      question: "What style is this painting, and how would another image look in that style?",
      pipeline: ["Upload artwork", "Classify its style or choose a reference", "View a label or stylized image"],
      metrics: [["10", "Art styles in the classifier"], ["MobileNetV2", "Fine-tuned classifier"]],
      sections: [
        ["Recognizing a style", "Fine-tuning MobileNetV2 reused visual features learned from other images. The classifier assigns artwork to one of ten categories. Its output is a label."],
        ["Applying a style", "Style transfer needs visual information that a category name cannot capture. TensorFlow Hub’s arbitrary style transfer model takes the content image and a chosen style reference and produces a new image. The classifier’s prediction is not a required input."],
        ["Comparing the output", "The Flask app accepts a custom upload so visitors can try different styles on the same subject. Holding the subject constant makes it easier to see how the reference changes color, texture and edges."],
      ],
    },
    href: "https://github.com/alizaib84876/ArtSight",
    context: "Computer vision",
    summary:
      "Art-style classification and neural style transfer, packaged as an interactive Flask app.",
    points: [
      "Fine-tuned MobileNetV2 with transfer learning across 10 art-style categories.",
      "Integrated TensorFlow Hub's arbitrary neural style transfer model for interactive stylization.",
      "Built a Flask app that accepts a custom image and applies a chosen style.",
    ],
    tags: ["TensorFlow", "Transfer learning", "Flask"],
    stat: { value: "10", label: "Style classes" },
    image: "/projects/artsight.png",
  },
  {
    title: "Capability-Aware Verification",
    caseStudy: {
      slug: "cav",
      question: "When language models disagree, should every vote count equally?",
      pipeline: ["Independent answers", "Measure reliability", "Weight votes", "Select an answer"],
      metrics: [["+0.75 pp", "MMLU high school math"], ["+0.16 pp", "Mean across three benchmarks"]],
      sections: [
        ["Estimating reliability", "A model can sound confident and still change its answer when a question is reworded. CAV combines accuracy, expected calibration error and confidence gaps with consistency across paraphrases. These signals determine how much each model contributes to the vote."],
        ["Testing each signal", "In a separate MMLU ablation, calibration alone reached 84.0% and consistency alone reached 83.5%. Combining both reached 91.5%. This experiment isolates the contribution of each signal and is separate from the two-seed comparison above."],
        ["Checking transfer", "Four strategies were benchmarked on GSM8K, MMLU and TruthfulQA. Across the three, CAV averaged 89.08% accuracy against 88.92% for majority voting. The smaller overall gain shows why the math result alone would overstate the benefit of fixed weights across domains."],
      ],
    },
    href: "https://github.com/alizaib84876/CAV-heterogeneous-llm-verification",
    manuscript: "https://drive.google.com/file/d/1ftr0mdNOv8sXiBvHRB5-7r7lZYcIv-8S/view?usp=sharing",
    context: "Undergraduate research",
    summary:
      "CAV gives more weight to models whose confidence matches their accuracy and whose answers remain consistent across paraphrases.",
    points: [
      "Combined accuracy, expected calibration error, confidence gaps and paraphrase consistency. Across two seeds on MMLU high school math, CAV scored 90.00% versus 89.25% for majority voting.",
      "Benchmarked four strategies on GSM8K, MMLU, and TruthfulQA. Across these benchmarks, CAV averaged 89.08% versus 88.92% for majority voting. Fixed weights did not transfer consistently across domains.",
      "Ablations showed the two signals are complementary: full CAV reached 91.5% on MMLU, against 84.0% for calibration only and 83.5% for consistency only.",
    ],
    tags: ["LLMs", "Evaluation", "Calibration", "Python"],
    stat: { value: "90.00%", label: "MMLU high school mathematics accuracy" },
  },
  {
    title: "Paper Classification",
    caseStudy: {
      slug: "paper-classification",
      question: "Can a small set of trainable parameters improve research paper classification?",
      pipeline: ["FoRC 2024", "Reproduce SciBERT baselines", "Adapt ModernBERT", "Compare validation scores"],
      metrics: [["+2.26 pp", "Validation accuracy"], ["+2.44 pp", "Weighted F1"]],
      sections: [
        ["Setting a baseline", "The experiment reproduced both cased and uncased SciBERT on FoRC 2024 with 41,540 training samples. Uncased SciBERT was the stronger comparison, reaching 73.10% accuracy and 72.57% weighted F1."],
        ["Choosing what to train", "Rank-16 LoRA adapters in ModernBERT’s attention layers limited training to 2.39 million of 152.09 million parameters. That left 98.43% of the model frozen."],
        ["Interpreting the gain", "ModernBERT with LoRA reached 75.36% validation accuracy and 75.01% weighted F1. Both measures improved over the stronger baseline. Because the backbone also changed, the comparison measures the combined approach and cannot isolate the effect of LoRA alone."],
      ],
    },
    context: "Undergraduate research",
    href: "https://github.com/alizaib84876/Long-Context-Scholarly-Paper-Classification",
    manuscript: "https://drive.google.com/file/d/1VrEeNuq96D_5WA2BMLCDgaqd66Q7-CBP/view?usp=sharing",
    summary: "ModernBERT with LoRA outperformed the stronger of two reproduced SciBERT baselines by 2.26 percentage points in accuracy and 2.44 points in weighted F1.",
    points: [
      "Reproduced cased and uncased SciBERT on FoRC 2024 using 41,540 training samples. The stronger uncased baseline scored 73.10% accuracy and 72.57% weighted F1.",
      "Rank-16 LoRA adapters in ModernBERT’s attention layers kept the trainable parameter count to 2.39 million out of 152.09 million.",
      "Reached 75.36% validation accuracy and 75.01% weighted F1 while tuning 1.57% of the model’s parameters.",
    ],
    tags: ["ModernBERT", "LoRA", "NLP", "SciBERT"],
  },
  {
    title: "Fraud Detection MLOps",
    caseStudy: {
      slug: "fraud-detection",
      question: "Which changes in transaction data warrant retraining a fraud model?",
      pipeline: ["Score transactions", "Monitor drift", "Reweight detector signals", "Trigger retraining"],
      metrics: [["284K", "IEEE-CIS transactions"], ["3", "Drift detectors"]],
      sections: [
        ["Finding rare transactions", "The training pipeline used SMOTE and class weighting to prioritize recall on imbalanced data. A weighted ensemble combines XGBoost, LightGBM and random forest predictions."],
        ["Deciding when to retrain", "A noisy detector can trigger expensive retraining. The monitoring layer combines the Kolmogorov–Smirnov test, population stability index and ADWIN. Detectors with a history of false positives receive less weight in the decision."],
        ["Tracking the response", "When the combined signal triggers retraining, GitHub Actions runs the workflow. Prometheus and Grafana expose monitoring signals, while MLflow records model runs for comparison."],
      ],
    },
    href: "https://github.com/alizaib84876/Fraud-Detection-MLOps-Platform-with-Adaptive-Drift-Monitoring",
    context: "MLOps",
    summary:
      "A fraud-detection pipeline that monitors data drift and retrains when the signal actually changes.",
    points: [
      "Trained a weighted XGBoost, LightGBM, and random forest ensemble on 284K IEEE-CIS transactions, using SMOTE and class weighting to prioritize recall.",
      "Built a drift detector from a KS-test, PSI, and ADWIN that down-weights high false-positive detectors, so retraining is not triggered unnecessarily.",
      "Automated the retraining lifecycle with GitHub Actions from live drift signals, and tracked it with Prometheus, Grafana, and MLflow.",
    ],
    tags: ["XGBoost", "Drift monitoring", "MLflow", "GitHub Actions", "Docker"],
    stat: { value: "284K", label: "Transactions modeled" },
  },
  {
    title: "Electric Load Forecasting",
    caseStudy: {
      slug: "electric-load",
      question: "How does electricity demand change from hour to hour across cities?",
      pipeline: ["Weather and load history", "Explore patterns", "Train tree models", "Plot hourly demand"],
      metrics: [["10", "US cities"], ["1 hour", "Forecast interval"]],
      sections: [
        ["Finding demand patterns", "Weather and consumption records describe different aspects of the same hour. PCA helped explore variation in the data, while K-means and hierarchical clustering grouped similar demand patterns."],
        ["Forecasting demand", "The supervised task was to estimate hourly load from weather and consumption data. Random forest and XGBoost provided two ways to model interactions between those inputs."],
        ["Reading the forecast", "A Flask app plots demand over time. The hourly view makes it possible to inspect when a predicted peak occurs, information that a daily total would hide."],
      ],
    },
    href: "https://github.com/alizaib84876/electricity-load-predictor",
    context: "Forecasting",
    summary:
      "Hourly electricity-demand forecasts across 10 U.S. cities, from raw weather data to a small web app.",
    points: [
      "Built an end-to-end pipeline with random forest and XGBoost on weather and consumption data.",
      "Applied K-means, hierarchical clustering, and PCA to study demand patterns before modeling.",
      "Deployed the result as a Flask app with dynamic visualizations.",
    ],
    tags: ["XGBoost", "Clustering", "PCA", "Flask"],
    stat: { value: "10", label: "Cities forecast" },
  },
  {
    title: "Real-Time Retail Data Warehouse",
    caseStudy: {
      slug: "retail-warehouse",
      question: "How can incoming sales become queryable while customer and product records stay on disk?",
      pipeline: ["Sale arrives", "HYBRIDJOIN", "Load star schema", "Query sales trends"],
      metrics: [["20", "Analytical SQL queries"], ["3", "Sales dimensions"]],
      sections: [
        ["Joining data at different speeds", "Sales arrive continuously, while the customer and product reference tables live on disk. A Python implementation of HYBRIDJOIN matches incoming transactions with those records in a multithreaded ETL pipeline."],
        ["Organizing each sale", "The loader writes sales to fact_sales and links each row to customer, product and date dimensions. The same sale can then be analyzed from several perspectives without repeating the stream join."],
        ["From totals to detail", "Twenty SQL queries exercise slicing, drill-down and trend analysis. For example, an analyst can start with sales by date, narrow the view to a product and inspect which customers contributed to the total."],
      ],
    },
    href: "https://github.com/alizaib84876/Real-Time-Retail-Data-Warehouse",
    context: "Data engineering",
    summary:
      "A near-real-time retail warehouse that enriches a transaction stream and loads it into a star schema.",
    points: [
      "Implemented HYBRIDJOIN in Python to join a continuous transaction stream with large, disk-based customer and product master data.",
      "Built a multi-threaded ETL pipeline that enriches each sale and loads it into fact and dimension tables.",
      "Modeled sales on a star schema, with fact_sales linked to customer, product, and date dimensions, and wrote 20 SQL queries for slicing, drill-down, and trend analysis.",
    ],
    tags: ["Python", "ETL", "SQL", "Star schema"],
    stat: { value: "20", label: "Analytical SQL queries" },
  },
];

export const education = [
  {
    school: "FAST National University of Computer & Emerging Sciences",
    credential: "BSc Data Science",
    dates: "Aug 2022 — Jun 2026",
    detail: "Graduated",
    courses: [
      "Artificial Intelligence",
      "Deep Learning for Perception",
      "Digital Image Processing",
      "Data Mining",
      "MLOps",
      "Agentic AI",
      "Parallel & Distributed Computing",
    ],
  },
  {
    school: "Forman Christian College (A Chartered University)",
    credential: "FSc Pre-Engineering",
    dates: "Aug 2019 — May 2021",
    detail: "",
    courses: [],
  },
];

export const certifications = [
  {
    name: "Supervised Machine Learning",
    issuer: "DeepLearning.ai · Coursera",
    date: "Jan 2025",
  },
  {
    name: "Advanced Learning Algorithms",
    issuer: "DeepLearning.ai · Coursera",
    date: "Mar 2025",
  },
];

export const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "C++", "SQL"],
  },
  {
    label: "Machine Learning & AI",
    items: [
      "Supervised & Unsupervised Learning",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "Transfer Learning",
      "Transformers",
      "LoRA",
      "LLMs",
      "Agentic AI",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
    ],
  },
  {
    label: "LLM & AI Applications",
    items: ["LangChain", "LlamaIndex", "RAG", "Pinecone", "OpenAI API", "n8n"],
  },
  {
    label: "MLOps & Engineering",
    items: [
      "Docker",
      "MLflow",
      "Kubeflow",
      "GitHub Actions",
      "Git",
      "FastAPI",
      "Flask",
      "React",
      "Next.js",
    ],
  },
  {
    label: "Data & Databases",
    items: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Librosa",
      "PostgreSQL",
      "Supabase",
    ],
  },
  {
    label: "AI-Assisted Development",
    items: ["Claude Code", "Cursor", "Antigravity"],
  },
];
