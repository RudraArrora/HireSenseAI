export const RESUME_API =
  import.meta.env.VITE_RESUME_API ||
  "http://ec2-65-2-137-116.ap-south-1.compute.amazonaws.com:8003";

export const APP_API = import.meta.env.VITE_APP_API || "http://localhost:5000";

export const INTERVIEW_API =
  import.meta.env.VITE_INTERVIEW_API ||
  "https://minor-interview-woad.vercel.app";

export const CATEGORIES = [
  ["ATS", "ATS Compatibility"],
  ["toneAndStyle", "Tone & Style"],
  ["content", "Content Quality"],
  ["structure", "Structure"],
  ["skills", "Skill Alignment"],
];

export const FACTORS = [
  ["technical_knowledge", "Technical knowledge"],
  ["communication_skills", "Communication skills"],
  ["problem_solving", "Problem solving"],
  ["system_design", "System design"],
  ["confidence", "Confidence"],
];

export const PAGE_TITLES = {
  dashboard: "Overview",
  resume: "Resume analyzer",
  results: "Analysis results",
  interview: "AI interview",
  history: "Interview history",
};

export const ROLE_OPTIONS = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Data Analyst",
  "Product Analyst",
  "DevOps Engineer",
  "AI/ML Engineer",
  "Software Engineer",
];

export const MENU = [
  { id: "dashboard", name: "Overview" },
  { id: "resume", name: "Resume analyzer" },
  { id: "interview", name: "AI interview" },
  { id: "history", name: "Interview history" },
];
