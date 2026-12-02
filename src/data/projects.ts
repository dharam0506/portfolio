import type { ProjectEntry } from "@/types/portfolio";

export const projects: ProjectEntry[] = [
  {
    slug: "mahakrushna-goseva",
    title: "MahaKrushna Goseva: Donation Website",
    shortTitle: "MahaKrushna Goseva",
    date: "2026",
    category: "full-stack",
    stack: ["Razorpay", "Resend", "Neon PostgreSQL", "Hostinger"],
    githubUrl: "https://github.com/dharam0506",
    summary:
      "Production client donation platform for cow welfare initiatives featuring Razorpay payment processing, automated Resend donor receipts, and Neon PostgreSQL transaction persistence.",
    metrics: ["Razorpay Gateway", "Neon PostgreSQL", "Resend Receipts"],
    highlights: [
      "Developed and deployed a client website for online donations and cow welfare initiatives.",
      "Integrated Razorpay Payment Gateway to accept and process online donation payments.",
      "Implemented automated donation receipt emails using Resend, sending confirmations to donors after successful payments.",
      "Integrated Neon PostgreSQL to store and manage donor and donation transaction data.",
      "Deployed the production website on Hostinger, making the platform publicly accessible.",
    ],
  },
  {
    slug: "bi-kitchen",
    title: "BI-Kitchen: Multi-Agent F&B BI Platform",
    shortTitle: "BI-Kitchen",
    date: "Sept 2026",
    category: "ai-agents",
    stack: ["FastAPI", "MongoDB", "React", "Gemini API"],
    githubUrl: "https://github.com/dharam0506/hackk",
    summary:
      "Multi-agent F&B business intelligence platform running a 6-agent DAG pipeline with deterministic state versioning, demand forecasting, and anomaly detection.",
    metrics: ["6-Agent DAG", "23 REST Endpoints", "33 Tests Passing"],
    highlights: [
      "Built a 6-agent DAG pipeline (Ingestion, Financial, Demand, Anomaly, Arbitration, Copilot) with 23 REST endpoints.",
      "Integrated a tiered Gemini + Groq Llama 3.3 70B copilot with an attribution gate to reject hallucinated figures.",
      "Implemented 5 arbitration rules resolving agent conflicts, publishing versioned state via an internal FastAPI/MongoDB deterministic SHA-256 versioned state log.",
      "Built demand forecasting exploding BOM forecasts into dynamic safety stock and reorder points over 3–7 days.",
      "Designed anomaly detection with 2–2.5σ thresholds for waste, stockout & demand dips; validated by 33 tests.",
    ],
  },
  {
    slug: "tradelogx",
    title: "TradeLogX AI-Powered Trading Journal",
    shortTitle: "TradeLogX",
    date: "Jan 2026",
    category: "full-stack",
    stack: ["Power BI", "MERN", "Gemini API"],
    githubUrl: "https://github.com/dharam0506/TradeLogX",
    paperUrl: "https://www.jetir.org/viewpaperforall.php?paper=JETIR2601208",
    summary:
      "AI-enhanced automated trading journal and equity analytics platform for NSE/BSE combining Gemini AI contextual review, behavioral detectors, and technical indicator predictions.",
    metrics: ["14 REST APIs", "5 Backend Services", "50+ Datasets"],
    highlights: [
      "Built TradeLogX for NSE/BSE using 14 REST APIs and 5 scalable backend services.",
      "Integrated Gemini AI trade analysis using context from over 20 historical trade entries.",
      "Implemented 5 emotion tags, 3 psychology detectors, and 6 advanced trading analytics metrics.",
      "Developed RSI, MACD, SMA(50/200) predictions using 50+ candlestick market datasets.",
      "Added 12-week analytics charts, top-10 rankings, and bulk prediction support for 10 symbols.",
    ],
  },
  {
    slug: "handwriting-synthesis",
    title: "Handwriting Synthesis using RNNs",
    shortTitle: "Handwriting Synthesis",
    date: "2026",
    category: "deep-learning",
    stack: ["Python", "TensorFlow", "LSTM", "Streamlit", "NumPy"],
    githubUrl: "https://github.com/dharam0506/handwriting-synthesis",
    summary:
      "Sequence-to-stroke neural handwriting generator powered by LSTM + attention and a 20-Gaussian Mixture Density Network with SVG stroke animation.",
    metrics: ["20-Gaussian MDN", "LSTM + Attention", "SVG Stroke Render"],
    highlights: [
      "Implemented RNN model with LSTM and attention mechanism to generate handwritten text.",
      "Trained on dataset using Mixture Density Network (20 Gaussians) for stroke prediction.",
      "Achieved realistic handwriting synthesis with stroke-by-stroke animation using SVG rendering.",
      "Resolved TensorFlow 1.x compatibility issues and implemented batch generation on HTML canvas.",
    ],
  },
  {
    slug: "legal-ai",
    title: "Legal AI Platform",
    shortTitle: "Legal AI Platform",
    date: "2026",
    category: "full-stack",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "AI APIs"],
    githubUrl: "https://github.com/dharam0506/Legal-AI",
    summary:
      "Full-stack legal assistance web application enabling document summarization, context-based legal query resolution, and authenticated document workflows.",
    metrics: ["MERN Stack", "AI Summarization", "Auth Protected"],
    highlights: [
      "Developed an AI-powered legal assistance platform for processing and analyzing legal documents efficiently.",
      "Implemented intelligent document summarization and context-based legal query response features using AI models.",
      "Built a full-stack web application with secure user authentication, document handling, and responsive UI design.",
      "Integrated APIs and NLP-based functionalities to improve legal information retrieval and user interaction experience.",
      "Utilized React.js, Node.js, Express.js, and MongoDB to create a scalable and interactive legal-tech solution.",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return projects.find((project) => project.slug === slug);
}
