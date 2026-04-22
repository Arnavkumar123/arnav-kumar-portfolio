export const site = {
  name: "Ananya Mohanty",
  title: "Aspiring Software Developer",
  location: "India",
  tagline: "Designing calm, intelligent experiences with motion, clarity, and a product-first mindset.",
  bio:
    "MCA student at KIIT University, graduating in 2026, with a BSc in Chemistry from Utkal University. I like turning ideas into polished digital products, especially when the work blends thoughtful UI, dependable engineering, and useful automation.",
  email: "mohantyananya14@gmail.com",
  phone: "+91 8114915608",
  linkedin: "https://www.linkedin.com/in/ananya-mohanty-899216324",
};

export const typingRoles = [
  "Building intuitive interfaces",
  "Exploring AI-assisted experiences",
  "Shaping clean mobile-first systems",
  "Learning by shipping real projects",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: "2026", label: "MCA at KIIT University" },
  { value: "2024", label: "BSc Chemistry from Utkal University" },
  { value: "1+", label: "featured internship and product builds" },
];

export type SkillGroup = {
  name: string;
  items: string[];
  accent: string;
  level: number;
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    items: ["C", "Java", "Python"],
    accent: "from-sky-400 via-cyan-300 to-teal-200",
    level: 84,
  },
  {
    name: "Design",
    items: ["Flutter", "HTML"],
    accent: "from-violet-400 via-fuchsia-300 to-rose-200",
    level: 78,
  },
  {
    name: "Database",
    items: ["Oracle"],
    accent: "from-emerald-400 via-teal-300 to-cyan-200",
    level: 72,
  },
  {
    name: "Core Systems",
    items: ["Cloud Computing", "RDBMS", "Data Analytics"],
    accent: "from-amber-400 via-orange-300 to-pink-200",
    level: 81,
  },
  {
    name: "Computing",
    items: ["Operating Systems", "Networking"],
    accent: "from-indigo-400 via-sky-300 to-cyan-200",
    level: 76,
  },
];

export const experience = [
  {
    company: "Smartnex Technologies",
    role: "Intern",
    title: "Software Development Intern",
    years: "2025",
    period: "Current / recent internship",
    summary:
      "Worked on practical software tasks with a focus on clean implementation, debugging support, and building confidence around product development workflows.",
    highlights: [
      "Collaborated on feature delivery and issue resolution",
      "Improved comfort with real-world codebases and review cycles",
      "Strengthened execution habits across UI and logic fixes",
    ],
    points: [
      "Collaborated on feature delivery and issue resolution",
      "Improved comfort with real-world codebases and review cycles",
      "Strengthened execution habits across UI and logic fixes",
    ],
  },
];

export const projects = [
  {
    name: "RxTick",
    subtitle: "Pill Reminder Assistant",
    tech: ["AI voice assistant", "SQLite", "Medication tracking", "Reminder UX"],
    summary:
      "RxTick is a calm, healthcare-first reminder assistant designed to help users stay consistent with medication schedules. It blends voice-led interactions, structured tracking, and a reassuring interface so the experience feels simple instead of clinical.",
    highlights: [
      "AI voice assistant for hands-free guidance",
      "SQLite-backed local medication storage",
      "Tracking flows for medicines, doses, and reminders",
      "Built to reduce friction and missed doses",
    ],
    github: "#",
    live: "#",
  },
];

export const education = [
  {
    school: "KIIT University",
    degree: "MCA",
    year: "2026",
    note: "Focused on software development, product thinking, and applying computing fundamentals to practical projects.",
  },
  {
    school: "Utkal University",
    degree: "BSc Chemistry",
    year: "2024",
    note: "Built a strong analytical foundation that translates well into structured problem solving and disciplined execution.",
  },
];

export const achievements = [
  {
    title: "Red Cross Camping",
    detail: "Recognized for participation in community-focused service and teamwork activities.",
  },
  {
    title: "Lead Youth Red Cross",
    detail: "District-level leadership experience that reflects responsibility, communication, and coordination.",
  },
];

export const certifications = [
  { name: "Red Cross Service Participation", year: "2025" },
  { name: "Youth Leadership Recognition", year: "2025" },
  { name: "Academic Excellence in Science", year: "2024" },
];

export const socialLinks = [
  { label: "LinkedIn", href: site.linkedin, icon: "linkedin" as const },
  { label: "Email", href: `mailto:${site.email}`, icon: "mail" as const },
];
