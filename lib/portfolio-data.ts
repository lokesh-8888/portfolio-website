export type Line = "backend" | "ai" | "data";

export const lines: Record<Line, string> = {
  backend: "Backend and full stack",
  ai: "Generative AI",
  data: "Data and machine learning",
};

export interface Project {
  id: string;
  name: string;
  /** Short name for the map */
  short: string;
  lines: Line[];
  summary: string;
  tags: string[];
  code?: string;
  demo?: string;
  note?: string;
  /** Position on the 1000 x 440 route map */
  at: [number, number];
}

const gh = (repo: string) => `https://github.com/lokesh-8888/${repo}`;

export const projects: Project[] = [
  {
    id: "carwash", name: "Car Wash Operations App", short: "Car wash app", lines: ["backend"], at: [910, 80],
    summary: "Daily wash logging, monthly billing and UPI collection for a car wash with 300+ customers, built on contract at Data Strive Labs.",
    tags: ["JavaScript", "PWA", "Cloudflare Workers", "D1", "R2", "Apps Script"],
    note: "Contract work",
  },
  {
    id: "bloodbank", name: "Blood Bank Management System", short: "Blood bank", lines: ["backend"], at: [90, 80],
    summary: "Role-based donation, request and inventory management for donors, recipients and admins, with JWT auth.",
    tags: ["Node.js", "Express", "MongoDB", "JWT"], code: gh("blood-bank-management-system"),
  },
  {
    id: "food", name: "Food Delivery Backend", short: "Food delivery", lines: ["backend"], at: [230, 80],
    summary: "API for restaurants, orders and delivery agents with live order tracking, Razorpay payments and role-based access.",
    tags: ["Node.js", "MongoDB", "Socket.io", "Razorpay"], code: gh("food-delivery-backend"),
  },
  {
    id: "career", name: "AI Career Intelligence Platform", short: "Career platform", lines: ["backend", "ai"], at: [403, 150],
    summary: "Reads a resume, finds skill gaps and builds a career roadmap using a Neo4j skill graph, SpaCy extraction and LLM fallback.",
    tags: ["React", "FastAPI", "Neo4j", "Redis", "Docker", "SpaCy"], code: gh("AI-Career-Platform"),
  },
  {
    id: "queuectl", name: "queuectl", short: "queuectl", lines: ["backend"], at: [610, 80],
    summary: "Command-line background job queue with SQLite as the single source of truth, safe across several worker processes and tested for crash recovery.",
    tags: ["Python", "SQLite", "Concurrency", "CLI"], code: gh("queuectl"),
  },
  {
    id: "razorledger", name: "RazorLedger AI", short: "RazorLedger", lines: ["backend"], at: [760, 80],
    summary: "Reconciles payment, settlement and ledger records. Java safety policies decide what may auto-resolve; unclear cases go to a person.",
    tags: ["Java", "Python", "React", "LLM"], code: gh("razorledger-ai"),
  },
  {
    id: "faqflow", name: "FaqFlow", short: "FaqFlow", lines: ["ai"], at: [90, 220],
    summary: "Customer support chatbot that answers from stored FAQs using retrieval-augmented generation, with chat memory.",
    tags: ["FastAPI", "Pinecone", "HuggingFace", "Groq"], code: gh("faq-flow-ai-using-RAG"),
    demo: "https://faq-flow-ai-using-rag.onrender.com/",
  },
  {
    id: "documind", name: "DocuMind", short: "DocuMind", lines: ["ai"], at: [230, 220],
    summary: "Ask questions of PDF, Word and PowerPoint files, with OCR for scans, streamed answers and source citations.",
    tags: ["FastAPI", "React", "Pinecone", "FastEmbed", "Tesseract"], code: gh("DocuMind-AI"),
  },
  {
    id: "lenny", name: "Lenny Growth Assistant", short: "Lenny assistant", lines: ["ai"], at: [570, 220],
    summary: "Local-first product and growth assistant that cites its answers from 260+ podcast transcripts.",
    tags: ["FastAPI", "React", "pgvector", "Ollama"], code: gh("lenny-growth-assistant"),
  },
  {
    id: "finance", name: "AI Finance Controller", short: "Finance controller", lines: ["ai"], at: [910, 220],
    summary: "Matches bank, gateway, ledger and invoice records deterministically, then uses an LLM to investigate what is left, with a hash-chained audit log.",
    tags: ["Python", "SQLite", "LLM", "Docker"], code: gh("ai-finance-controller"),
  },
  {
    id: "dengue", name: "Dengue Prediction with KNN", short: "Dengue KNN", lines: ["data"], at: [90, 360],
    summary: "K-nearest neighbours classifier for dengue prediction from tabular data, from preprocessing to evaluation.",
    tags: ["Python", "Scikit-learn", "Pandas"], code: gh("knn_dengue-ml-project"),
  },
  {
    id: "sentiment", name: "E-Commerce Sentiment Analysis", short: "Sentiment", lines: ["data"], at: [260, 360],
    summary: "DistilBERT fine-tuned on 25,000 IMDB reviews, reaching 91.28% accuracy, with aspect extraction and a dashboard.",
    tags: ["Transformers", "Flask", "React", "Supabase"], code: gh("ecommerce-sentiment-analysis"),
    note: "Group project",
  },
  {
    id: "deepfake", name: "DeepFake Audio Detection", short: "DeepFake audio", lines: ["data"], at: [450, 360],
    summary: "CNN on MFCC features from ASVspoof 2019 that labels an audio clip real or spoofed, served through Streamlit.",
    tags: ["TensorFlow", "Librosa", "CNN", "Streamlit"], code: gh("deepfake_audio_detection_system"),
  },
  {
    id: "zomato", name: "Zomato Data Engineering Pipeline", short: "Zomato pipeline", lines: ["data", "ai"], at: [737, 290],
    summary: "Snowflake warehouse modelled with dbt and run by Airflow, with review enrichment, text-to-SQL and review search on top.",
    tags: ["Snowflake", "dbt", "Airflow", "Docker", "Streamlit"], code: gh("zomato-ai-data-engineering"),
  },
  {
    id: "brain", name: "Brain Tumor Detection from MRI", short: "Brain tumor MRI", lines: ["data"], at: [910, 360],
    summary: "Ongoing research: a deep learning model built from scratch to detect and classify brain tumors in MRI scans.",
    tags: ["Deep learning", "Computer vision", "Medical imaging"],
    note: "Research in progress",
  },
];

/** Projects that are not stations on the map */
export const moreProjects = [
  { name: "E-Commerce Transaction Platform", about: "Event-driven order processing with SQS and Kubernetes", code: gh("ecommerce-platform") },
  { name: "Bank Management System", about: "Java and MySQL accounts, transfers and PDF statements", code: gh("Bank-Management-System") },
  { name: "This website", about: "Next.js and TypeScript", code: gh("portfolio-website") },
];

export const carwashRoles = [
  { who: "Worker", does: "Logs each wash with a photo on a low-memory Android phone, in Telugu or English. Washes queue offline and upload later." },
  { who: "Owner", does: "Manages customers, vehicles and plans, previews and raises monthly invoices, records payments and follows up on dues." },
  { who: "Customer", does: "Opens a private link to see washes and dues, then pays by UPI QR." },
  { who: "Admin", does: "Onboards a new owner and downloads backups without touching code." },
];

export const researchStages = [
  { name: "MRI scans", detail: "Input images" },
  { name: "Intensity normalization", detail: "Puts scans on a common scale" },
  { name: "Artifact filtering", detail: "Removes scan noise" },
  { name: "Augmentation", detail: "Varies the training images" },
  { name: "Custom network", detail: "Detects and classifies, built from scratch" },
  { name: "Benchmarking", detail: "Accuracy and sensitivity against standard CNNs" },
];

export const history = [
  {
    when: "Jun – Aug 2025",
    title: "Full Stack (MERN) Intern",
    where: "Edunet Foundation via IBM SkillsBuild, remote",
    what: "Built a role-based blood bank web app with Node.js, Express and MongoDB Atlas, deployed on Render.",
  },
  {
    when: "2023 – 2027",
    title: "B.Tech, Computer Science and Engineering (AI & ML)",
    where: "SRM University-AP",
    what: "CGPA 8.22 / 10.",
  },
];

export const skills: [string, string][] = [
  ["Languages", "Python, Java, TypeScript, JavaScript, C++, SQL"],
  ["Backend", "FastAPI, Node.js, Express, Spring Boot, REST, JWT"],
  ["AI and ML", "RAG, LLMs, TensorFlow, Keras, Scikit-learn, computer vision, SpaCy, HuggingFace"],
  ["Data", "Snowflake, dbt, Airflow, Pandas, NumPy"],
  ["Databases", "MongoDB, MySQL, Redis, Neo4j, Pinecone"],
  ["Cloud and tools", "Docker, Cloudflare, Azure, Git, CI/CD, Vercel, Render"],
  ["Frontend", "React, Next.js, Tailwind CSS, HTML, CSS"],
];

export const certifications = [
  { title: "Oracle Certified Professional: Java SE 17 Developer", date: "Feb 2026", url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=061E81D0DD5B4420CA94F6C01EE8A9823449B30AFB6A53154D05D27389A67C94" },
  { title: "MongoDB Associate Developer", date: "Apr 2026", url: "https://www.credly.com/badges/79646fca-a99c-4c9e-bc46-19a42af303c6/public_url" },
  { title: "SAP Certified: SAP Generative AI Developer", date: "Jul 2026", url: "https://www.credly.com/badges/22f0d5cc-9343-4b32-912c-f4be97da4e91/public_url" },
];

export const contactDetails = {
  email: "lokeshpinapaka@gmail.com",
  linkedIn: "https://www.linkedin.com/in/pinapaka-lokesh-064350305/",
  github: "https://github.com/lokesh-8888",
};
