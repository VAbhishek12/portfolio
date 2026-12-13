// Single source of truth for all site content. Edit this file to update the portfolio.

export const profile = {
  name: "Vedula Abhishek",
  status: "Open to new jobs · AI/ML Engineer",
  headline: ["Making roads safer,", "one video at a time."],
  tagline:
    "I teach computers to watch road videos, spot problems and explain them in simple words.",
  location: "India",
  email: "abhishekvedula12@gmail.com",
  github: "https://github.com/VAbhishek12",
  linkedin: "https://www.linkedin.com/in/vedula-abhishek-115504214/",
  resume: "/Vedula_Abhishek_Resume.pdf",
  about: [
    "I'm an AI/ML engineer with about 1 year of work experience and a master's degree (M.Tech) in Computer Science.",
    "At IIIT Hyderabad, I build tools that look at road videos and phone sensor data, find risky spots and check them against India's road rules.",
    "I also build websites and apps that people use every day: a lab management portal, classroom tools and a helper that drafts research papers.",
  ],
};

export const highlights = [
  { value: "1 year", label: "Of work experience" },
  { value: "1", label: "Research paper accepted" },
  { value: "154K", label: "Road video frames prepared" },
  { value: "4", label: "Web apps built" },
];

export const marquee = [
  "PyTorch",
  "Vision-Language Models",
  "LLMs",
  "QLoRA",
  "RAG",
  "Knowledge Graphs",
  "LangGraph",
  "YOLO",
  "OpenCV",
  "Hugging Face",
  "FastAPI",
  "Docker",
];

export const skillGroups = [
  { title: "I code in", items: ["Python", "SQL", "TypeScript", "JavaScript"] },
  {
    title: "AI that reads and sees",
    items: ["VLMs", "LLMs", "LoRA / QLoRA", "PEFT", "Knowledge Distillation", "VQA", "Zero-shot Evaluation"],
  },
  { title: "Search and helpers", items: ["RAG", "Knowledge Graphs", "Embeddings", "LangGraph", "MCP"] },
  {
    title: "Images and video",
    items: ["YOLO", "Object Detection", "Change Detection", "Adversarial Training", "OpenCV", "Model Evaluation"],
  },
  {
    title: "Libraries",
    items: ["PyTorch", "TensorFlow / Keras", "Hugging Face Transformers", "scikit-learn", "Pandas", "NumPy"],
  },
  {
    title: "Websites and tools",
    items: ["FastAPI", "React", "Next.js", "Node.js", "MongoDB", "SQLite", "Docker", "Git", "Streamlit", "Power BI"],
  },
];

export const experience = [
  {
    role: "Research Fellow",
    org: "CVIT, IIIT Hyderabad",
    period: "Mar 2026 – Present",
    kind: "Research",
    points: [
      "Building a tool that uses video, motion sensors and GPS to find where riders suddenly brake or swerve, and why.",
      "Prepared 154,080 video frames, matched with sensor and location data.",
      "Trained four image-and-text AI models on 9,043 road pictures.",
      "Merged nine road-object detectors into one that finds 12 kinds of things.",
      "Compared road videos from 2022 and 2025 to see what changed.",
      "Built a website for a research lab and three apps for classrooms.",
      "Used drone videos to spot vehicles.",
    ],
    tags: ["AI models", "Video", "Road safety", "Web apps"],
  },
  {
    role: "Data Science Intern",
    org: "AI Variant",
    period: "Dec 2023 – Jun 2024",
    kind: "Industry",
    points: [
      "Cleaned data and looked for patterns using Python.",
      "Built simple web apps that show predictions and charts, and explained the results to the team.",
    ],
    tags: ["Python", "Data", "Charts", "Streamlit"],
  },
];

export interface Project {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  points: string[];
  focus: string[];
  tech: string[];
  repo: string;
  demo?: string;
  featured?: boolean;
  accent: "a" | "b" | "c";
}

export const projects: Project[] = [
  {
    id: "orchestra",
    title: "Open PaperOrchestra",
    kicker: "A team of AI helpers",
    summary: "Give it your notes and results. It writes a research paper draft with real, checked references.",
    points: [
      "Five helpers plan, draw charts, search, write and review. You approve the plan first.",
      "Works with free online services or on your own computer.",
    ],
    focus: ["Writing", "Fact checking", "Automation"],
    tech: ["Python", "LangGraph", "FastAPI", "RAG", "MCP", "Docker"],
    repo: "https://github.com/VAbhishek12/open-paper-orchestra",
    featured: true,
    accent: "c",
  },
  {
    id: "drone",
    title: "Drone Road Watch",
    kicker: "Spotting from the sky",
    summary: "Finds vehicles in drone videos of Indian roads.",
    points: [
      "Tested three versions of a popular detector on two Indian drone datasets.",
      "Shrunk the models to run on phones, and built a web page to try them.",
    ],
    focus: ["Drones", "Vehicles", "Phone apps"],
    tech: ["Python", "PyTorch", "YOLO", "TensorFlow Lite", "Ollama"],
    repo: "https://github.com/VAbhishek12/Drone-Traffic-detection",
    accent: "a",
  },
  {
    id: "adversarial",
    title: "Can AI Be Fooled?",
    kicker: "Safety testing",
    summary: "Tiny changes to a picture can trick AI. I tested which fixes really help.",
    points: [
      "Tried three popular add-ons under the same conditions.",
      "Found they did not help: the plain model did better (49% against 47%).",
    ],
    focus: ["Security", "Fair testing", "Open results"],
    tech: ["Python", "PyTorch", "torchattacks", "CIFAR-10"],
    repo: "https://github.com/VAbhishek12/Adversarial-Robustness",
    accent: "b",
  },
];

export interface MiniProject {
  title: string;
  kicker: string;
  summary: string;
  tech: string[];
  repo: string;
}

export const moreProjects: MiniProject[] = [
  {
    title: "Brain Scan Checker",
    kicker: "Health",
    summary: "Upload a brain scan and it says whether it sees a tumor. A learning demo, not medical advice.",
    tech: ["Python", "TensorFlow / Keras", "OpenCV", "Streamlit"],
    repo: "https://github.com/VAbhishek12/BrainTumor_Detection",
  },
  {
    title: "Book Recommendation System",
    kicker: "Suggestions",
    summary: "Pick a book you like and get others that similar readers enjoyed.",
    tech: ["Python", "Pandas", "scikit-learn", "Streamlit"],
    repo: "https://github.com/VAbhishek12/Book_Recomandation_System",
  },
  {
    title: "Credit Card Fraud Detection",
    kicker: "Money safety",
    summary: "Flags suspicious payments, learned from 284,807 card transactions.",
    tech: ["Python", "scikit-learn", "SMOTE", "Pandas"],
    repo: "https://github.com/VAbhishek12/Credit_Card_Fraud_Detection",
  },
  {
    title: "Gold Price Prediction",
    kicker: "Forecasting",
    summary: "Estimates gold prices from past price data.",
    tech: ["Python", "scikit-learn", "Pandas", "Matplotlib", "Joblib"],
    repo: "https://github.com/VAbhishek12/GoldPricePrediction",
  },
  {
    title: "Med AI · Medical Image Reader",
    kicker: "Health",
    summary: "Upload a medical picture and get a plain-language explanation. Not medical advice.",
    tech: ["Python", "Streamlit", "Google Gemini", "Pillow"],
    repo: "https://github.com/VAbhishek12/Med_AI",
  },
  {
    title: "ML Algorithms Library",
    kicker: "Learning",
    summary: "Practice notebooks covering 17 topics in machine learning.",
    tech: ["Python", "Jupyter", "scikit-learn", "Statsmodels", "Keras"],
    repo: "https://github.com/VAbhishek12/ML_Algorithms_Library",
  },
];

export const education = [
  {
    degree: "M.Tech, Computer Science and Engineering (AI)",
    school: "Centre for Development of Advanced Computing (C-DAC), Mohali",
    period: "2024 – 2026",
    score: "CGPA 9.0",
  },
  {
    degree: "B.Tech, Computer Science and Engineering",
    school: "Bhilai Institute of Technology, Raipur",
    period: "2019 – 2023",
    score: "CGPA 8.8",
  },
];

export const achievements = ["Paper accepted at ICVGIP 2026"];
