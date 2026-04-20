export const site = {
  name: "Arnav Kumar",
  title: "Software Developer",
  location: "Patna, Bihar, India",
  tagline: "Building scalable and user-friendly digital experiences",
  email: "kumararnav2004@gmail.com",
  phone: "+91 9661281988",
};

export const typingRoles = [
  "Next.js Builder",
  "Flutter App Developer",
  "Node.js + Firebase Integrator",
  "UI-first Problem Solver",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: "MCA", label: "KIIT student with a product mindset" },
  { value: "3+", label: "work stints across client and internal teams" },
  { value: "Full-stack", label: "Web, mobile, backend, and cloud fluency" },
];

export type SkillGroup = {
  name: string;
  items: string[];
  accent: string;
  level: number;
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Programming",
    items: ["JavaScript", "Python (Basics)"],
    accent: "from-cyan-400/90 to-teal-300/70",
    level: 84,
  },
  {
    name: "Frontend",
    items: ["HTML", "CSS", "Next.js"],
    accent: "from-sky-400/90 to-indigo-300/70",
    level: 92,
  },
  {
    name: "Backend",
    items: ["Node.js", "MySQL"],
    accent: "from-emerald-400/90 to-cyan-300/70",
    level: 78,
  },
  {
    name: "Cloud",
    items: ["Firebase", "Google Cloud"],
    accent: "from-fuchsia-400/90 to-cyan-300/70",
    level: 75,
  },
  {
    name: "Tools",
    items: ["VS Code", "GitHub", "Flutter"],
    accent: "from-violet-400/90 to-sky-300/70",
    level: 88,
  },
];

export const experience = [
  {
    company: "Salahkaar Consultants",
    years: "2022 - 2023",
    title: "Development Support",
    summary:
      "Contributed to client-facing work by reviewing code, debugging issues, and helping stabilize feature releases.",
    highlights: ["Code reviews", "Bug fixing", "Feature testing"],
  },
  {
    company: "Amiure International Pvt. Ltd.",
    years: "2023 - 2024",
    title: "Software Developer",
    summary:
      "Worked on implementation details, translated requirements into shippable UI improvements, and collaborated on QA cycles.",
    highlights: ["UI implementation", "Testing workflows", "Cross-team collaboration"],
  },
  {
    company: "SMARTCARE Solutions Pvt. Ltd.",
    years: "2025",
    title: "Software Developer",
    summary:
      "Focused on building reliable features, resolving production bugs, and validating releases through structured testing.",
    highlights: ["Feature delivery", "Debugging", "Release validation"],
  },
];

export const projects = [
  {
    name: "RxTick",
    subtitle: "AI-powered medicine reminder app",
    tech: ["Flutter", "Node.js", "Firebase", "OpenAI API"],
    summary:
      "A polished reminder experience with smart schedules, conversational assistance, and a calm, healthcare-first interface.",
    github: "https://github.com/arnavkumar/rxtick",
    live: "#",
  },
];

export const certifications = [
  { name: "Google Digital Marketing", year: "2021" },
  { name: "Microsoft Backend Development", year: "2022" },
  { name: "UiPath RPA", year: "2025" },
];

export const socialLinks = [
  { label: "LinkedIn", href: "#", icon: "linkedin" as const },
  { label: "GitHub", href: "#", icon: "github" as const },
];

