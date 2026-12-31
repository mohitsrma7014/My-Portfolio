// Everything about Mohit in one place. Edit here — every section reads from this file.

export const PROFILE = {
  name: "Mohit Sharma",
  firstName: "Mohit",
  role: "Manufacturing Software & AI Developer",
  roles: ["MES Developer", "ERP Developer", "Full-stack Developer", "AI / LLM Developer"],
  tagline: "I build the software that production and quality teams run on.",
  summary:
    "MES developer with 3+ years of experience, including internships, building production, quality and process software with Django, React and SQL. I developed core modules of a manufacturing ERP covering forging, CNC, purchase and quality, and I use ML and LLMs where they solve a real problem.",
  location: "Alwar, Rajasthan, India",
  availability: "MES Developer at Daikin",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mohitsrma.vercel.app").replace(/\/$/, ""),
  email: "mohitsharma.stack@gmail.com",
  phone: "+91 70140 28949",
  phoneHref: "tel:+917014028949",
  whatsappHref: "https://wa.me/917014028949",
  resume: "/Mohit_Sharma_Resume.pdf",
  direction: {
    title: "Where I'm heading: industrial robotics",
    text: "I started with software, and now work on the MES layer that connects it to the shop floor. The step I want to take next is robotics: software that doesn't only report what machines do, but helps them do it. Mechanical engineering, production data and AI are the base I'm building on.",
    steps: [
      { title: "Mechanical engineering", note: "B.Tech, 2024" },
      { title: "Software, data & AI", note: "ERP, dashboards, ML and LLMs" },
      { title: "MES & shop-floor data", note: "Where I work now" },
      { title: "Industrial robotics", note: "Where I want to go next" },
    ],
  },
  photo: "/profile.jpg",
  social: {
    github: "https://github.com/mohitsrma7014",
    linkedin: "https://www.linkedin.com/in/mohitsrma",
  },
};

export const STATS = [
  { value: "3+", label: "years of experience, including internships" },
  { value: "40%", label: "efficiency gain from production dashboards" },
  { value: "60%", label: "fewer process and compliance errors" },
  { value: "70%", label: "less manual HR reporting effort" },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  place: string;
  type?: string;
  points: string[];
  tech: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    role: "Engineer, Production Engineering (MES Developer)",
    company: "Daikin",
    period: "Dec 2026 – Present",
    place: "Neemrana, Rajasthan",
    points: [
      "Building a React and Django web application to bring spare parts and gate-pass tracking into one portal.",
      "Developing dashboards and Excel-based tools for data monitoring and root-cause analysis.",
    ],
    tech: ["React", "Django", "Python", "SQL", "MES"],
  },
  {
    role: "Data Scientist & Automation Developer",
    company: "SSB Engineers Pvt. Ltd.",
    period: "Apr 2024 – Nov 2026",
    place: "Alwar, Rajasthan",
    points: [
      "Developed forging, CNC, raw material, purchase and quality modules of an ERP with 30+ users.",
      "Built batch and heat-code traceability across forging, CNC and heat treatment to find the source of quality failures.",
      "Automated planned vs. actual production tracking, reducing process and compliance errors by 60%.",
      "Built production, rejection and furnace dashboards used daily across departments, improving efficiency by 40%.",
      "Built purchase-order approval with digital signatures (RSA-PSS) and public QR-code verification.",
      "Developed an NLP assistant for natural-language database querying and internal insights.",
      "Automated the HR reporting pipeline with Python, SQL and Django.",
    ],
    tech: ["Python", "Django", "React", "MySQL", "ERP", "NLP"],
  },
  {
    role: "AI / Backend Developer (GPT Integrations)",
    company: "Auring Technologies",
    period: "Jan 2024 – Apr 2024",
    place: "Gurugram, Haryana",
    type: "Project Intern",
    points: [
      "Integrated GPT APIs to automate customer-support workflows.",
      "Created API documentation and supported deployment of LLM-powered agents.",
      "Built and optimised backend services for AI-powered applications.",
    ],
    tech: ["Python", "OpenAI APIs", "LLMs", "REST APIs"],
  },
  {
    role: "Data Science Intern",
    company: "National Engineering Industries Ltd. (NBC · CK Birla Group)",
    period: "Sep 2023 – Nov 2023",
    place: "Jaipur, Rajasthan",
    type: "Internship",
    points: [
      "Built live dashboards for manufacturing KPIs using Django and Pandas.",
      "Automated data collection from shop-floor machines into a central database.",
      "Optimised OEE metrics and visualised daily trends.",
    ],
    tech: ["Django", "Pandas", "MySQL", "Manufacturing Analytics"],
  },
];

export type ProjectCat = "AI & ML" | "Data & Dashboards" | "Web";

export type Project = {
  title: string;
  /** Long-form description for the project's own page. */
  story?: string;
  cat: ProjectCat;
  summary: string;
  points: string[];
  tech: string[];
  code?: string;
  live?: string;
  badge?: string;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    title: "Manufacturing Traceability & Quality Dashboards",
    story: "At SSB Engineers I built the systems the shop floor ran on: real-time part traceability from raw material to dispatch, production and quality dashboards for supervisors and management, and statistical process control (SPC) charts with anomaly detection. Traceability cut compliance errors by 60%, and the dashboards improved efficiency by 40%.",
    cat: "Data & Dashboards",
    summary: "Production, quality and traceability systems running on a real shop floor.",
    points: ["Real-time part traceability — compliance errors down 60%", "Production & quality dashboards — efficiency up 40%", "SPC charts and anomaly detection for quality monitoring"],
    tech: ["Python", "Django", "React", "PostgreSQL", "Plotly"],
    badge: "Built at SSB Engineers",
    featured: true,
  },
  {
    title: "FinPulse — Personal Finance App",
    story: "Income, EMIs, savings and shared expenses usually end up spread across notes and spreadsheets. FinPulse brings them into one web app: each person signs in to their own private account to track income, EMIs, savings, goals and split expenses. It is built with React and Vite, uses Supabase for sign-in and data, and is live on Vercel.",
    cat: "Web",
    summary: "A multi-user web app to track income, EMIs, savings, goals and shared expenses.",
    points: ["Private account for every user", "Income, EMIs, savings and goals in one place", "Split expenses with other people"],
    tech: ["React", "Vite", "Supabase"],
    live: "https://myftracker.vercel.app",
    featured: true,
  },
  {
    title: "Multi-Document AI Chatbot",
    story: "Teams often need answers that are spread across many PDFs, manuals and reports. I built a chatbot that indexes multiple documents into vector embeddings with FAISS, retrieves the most relevant passages for each question and asks an OpenAI model to answer using only that context. Conversation history is kept so follow-up questions work naturally, giving domain-specific Q&A over private documents without fine-tuning a model.",
    cat: "AI & ML",
    summary: "Ask questions across many documents at once — answers grounded in your files with semantic search.",
    points: ["Embeddings + FAISS vector search across multiple documents", "Context preserved across follow-up questions", "Domain-specific Q&A over private data"],
    tech: ["Python", "DRF", "OpenAI Embeddings", "FAISS", "Streamlit"],
    featured: true,
  },
  {
    title: "AI Stock Sentiment Recommender",
    story: "Market-moving news arrives faster than anyone can read it. This Django application pulls the latest headlines for a stock from NewsAPI, scores their sentiment with TextBlob, combines the result with financial market data and turns it into a simple, real-time recommendation with a sentiment score that users can act on.",
    cat: "AI & ML",
    summary: "Real-time trading insights from news sentiment combined with financial market data.",
    points: ["News sentiment scoring with NLP", "Financial API integration", "Real-time sentiment scores and trading suggestions"],
    tech: ["Python", "Django", "NewsAPI", "TextBlob", "JavaScript"],
    code: "https://github.com/mohitsrma7014/Stock-Trading-Recommendation-System",
    featured: true,
  },
  {
    title: "Adaptive MCQ Testing System",
    story: "Fixed tests are too easy for strong students and too hard for beginners. As a mentor for a Smart India Hackathon finalist team, I helped design an adaptive test that changes question difficulty in real time based on each answer, and an ML model that predicts a student's skill level. A custom scoring algorithm improved test reliability by 30%.",
    cat: "AI & ML",
    badge: "Smart India Hackathon Finalist (Mentor)",
    summary: "A test that adapts its difficulty in real time and predicts each student's skill level.",
    points: ["Difficulty adjusts based on live answers", "ML model predicts student performance levels", "Custom scoring algorithm improved test reliability by 30%"],
    tech: ["Python", "Django", "Machine Learning"],
    featured: true,
  },
  {
    title: "Employee Analytics Dashboard",
    story: "HR reports used to be compiled by hand from attendance and payroll data every month. I built a Django + MySQL dashboard that tracks attendance, salary and KPIs from internal data and generates the reports automatically — cutting manual reporting effort by 70%.",
    cat: "Data & Dashboards",
    summary: "Attendance, salary and KPI tracking with automated HR reports.",
    points: ["Automated HR reporting — 70% less manual effort", "Attendance, payroll and KPI views from internal data"],
    tech: ["Django", "MySQL", "Pandas", "Matplotlib"],
  },
  {
    title: "NLP Database Assistant",
    story: "Not everyone can write SQL, but everyone has questions about the data. This assistant translates plain-English questions into database queries using NLP and LLMs, runs them safely and returns the answer — giving teams internal insights without waiting for an analyst.",
    cat: "AI & ML",
    summary: "Ask the company database questions in plain English and get instant insights.",
    points: ["Natural-language to SQL querying", "Internal insights without writing code"],
    tech: ["Python", "NLP", "LLMs", "SQL"],
  },
  {
    title: "Jeet Autotech",
    story: "A fast, responsive website for a precision automotive-components manufacturer, presenting its products, capabilities and quality credentials to OEM buyers. Built with Next.js and Tailwind CSS and deployed on Vercel.",
    cat: "Web",
    summary: "Website for a precision automotive-components manufacturer.",
    points: ["Product & capability showcase", "Responsive, fast, deployed on Vercel"],
    tech: ["Next.js", "TypeScript", "Tailwind"],
    live: "https://jeetautotech.vercel.app",
    code: "https://github.com/mohitsrma7014/jeetautotech",
  },
  {
    title: "Bexor",
    story: "A marketing website for a company offering custom web applications, ERP systems, data analytics, API integration and machine-learning solutions to manufacturers. Built with Next.js, TypeScript and Tailwind CSS.",
    cat: "Web",
    summary: "Marketing site for custom web apps, ERP and ML solutions for manufacturing.",
    points: ["Service pages for ERP, analytics, APIs and ML", "Modern responsive UI"],
    tech: ["Next.js", "TypeScript", "Tailwind"],
    live: "https://bexor-website.vercel.app",
    code: "https://github.com/mohitsrma7014/bexor_website",
  },
  {
    title: "House Price Prediction",
    story: "A classic regression problem done properly: exploratory data analysis on the Kaggle housing dataset, feature selection and engineering, then a comparison of linear models and XGBoost evaluated with R² and MAE to find the most accurate, explainable model.",
    cat: "AI & ML",
    summary: "Regression models predicting house prices from the Kaggle housing dataset.",
    points: ["EDA and feature selection", "Evaluated with R² and MAE", "Compared linear models and XGBoost"],
    tech: ["Python", "scikit-learn", "XGBoost", "Pandas", "Seaborn"],
  },
];

export const SKILLS: { group: string; items: { name: string; note: string }[] }[] = [
  {
    group: "AI & Machine Learning",
    items: [
      { name: "Scikit-learn / XGBoost", note: "Classification, regression, evaluation" },
      { name: "OpenAI APIs / LLMs", note: "GPT integration, agents, chatbots" },
      { name: "NLP & FAISS", note: "Embeddings, semantic search, RAG" },
      { name: "TensorFlow / Deep Learning", note: "Neural networks, NLP models" },
      { name: "Hugging Face", note: "Transformers, pretrained models" },
    ],
  },
  {
    group: "Languages",
    items: [
      { name: "Python", note: "ML pipelines, APIs, automation" },
      { name: "SQL", note: "Complex queries, optimisation" },
      { name: "JavaScript / TypeScript", note: "Dashboards, web apps" },
      { name: "Bash", note: "Scripting, automation" },
    ],
  },
  {
    group: "Backend & Data",
    items: [
      { name: "Django / DRF", note: "REST APIs, production systems" },
      { name: "Pandas / NumPy", note: "Cleaning, feature engineering" },
      { name: "PostgreSQL / MySQL", note: "Design, migrations, tuning" },
      { name: "React / Next.js / Node.js", note: "APIs, modern web apps" },
    ],
  },
  {
    group: "Visualisation & Tools",
    items: [
      { name: "Plotly / Dash", note: "Interactive dashboards" },
      { name: "Matplotlib / Seaborn", note: "Statistical visuals, EDA" },
      { name: "Git / GitHub", note: "Version control, collaboration" },
      { name: "Docker · AWS · GCP", note: "Containers, cloud basics" },
    ],
  },
];

export const STACK_MARQUEE = [
  "MES", "ERP", "Python", "Django", "React", "OpenAI", "LLMs", "FAISS", "Scikit-learn", "XGBoost", "TensorFlow", "Pandas", "SQL", "PostgreSQL",
  "Plotly", "Next.js", "TypeScript", "Three.js", "Docker", "AWS", "Hugging Face",
];

export const EDUCATION = [
  { title: "B.Tech, Mechanical Engineering", org: "Modern Institute of Technology and Research Centre", year: "2024", place: "Alwar, Rajasthan" },
  { title: "Senior Secondary (12th)", org: "RBSE", year: "2020", place: "Alwar, Rajasthan" },
  { title: "Secondary (10th)", org: "RBSE", year: "2018", place: "Alwar, Rajasthan" },
];

export const CERTIFICATIONS = [
  { title: "Minor in Artificial Intelligence", org: "IIT Ropar", year: "2024" },
  { title: "100 Days of Code: Python Pro Bootcamp", org: "Udemy", year: "2024" },
  { title: "Machine Learning with Hands-on Projects", org: "InternPi", year: "2023" },
];

export const slugify = (t: string) =>
  t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const projectSlug = (p: Project) => slugify(p.title);
