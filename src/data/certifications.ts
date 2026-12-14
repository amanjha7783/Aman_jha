export type LearningEntry = {
  title: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
  image?: { src: string; alt: string; width: number; height: number };
};

const ibm = "IBM (Coursera)";

export const ibmCourses: LearningEntry[] = [
  { title: "Databases and SQL for Data Science with Python", issuer: ibm },
  { title: "Data Analysis with Python: From Raw Data to Insights", issuer: ibm },
  { title: "Data Visualization with Python: Hands-On Projects", issuer: ibm },
  { title: "IBM Data Analyst Capstone Project", issuer: ibm },
  { title: "Generative AI: Enhance Your Data Analytics Career", issuer: ibm },
  { title: "Data Analyst Career Guide and Interview Preparation", issuer: ibm },
];

export const certifications: LearningEntry[] = [
  { title: "Cloud Computing", issuer: "NPTEL, IIT Kharagpur (Prof. Soumya Kanti Ghosh)", date: "Aug 2026 – Oct 2026" },
  { title: "Introduction to Software Engineering", issuer: "NPTEL, IIT (ISM) Dhanbad (Prof. Subhashis Chatterjee)", date: "Aug 2026 – Oct 2026" },
  { title: "Innovation, Business Models and Entrepreneurship", issuer: "NPTEL", date: "Aug 2025 – Oct 2025" },
  { title: "Ethics in Engineering Practice", issuer: "NPTEL, IIT Kharagpur (Prof. Haimanti Banerji)", date: "Feb 2026 – Apr 2026" },
  { title: "Getting Started with Deep Learning", issuer: "NVIDIA (Certificate of Competency)", date: "Apr 2026" },
  { title: "AI for All: From Basics to GenAI Practice", issuer: "NVIDIA (Certificate of Completion)", date: "Apr 2026" },
  { title: "AWS Academy Graduate - Cloud Developing", issuer: "AWS Academy (Training Badge)", date: "Nov 2026" },
  { title: "Python For Data Science & AI", issuer: ibm, date: "Nov 2026" },
  { title: "Data Visualization and Dashboards with Excel and Cognos", issuer: ibm, date: "Nov 2026" },
];
