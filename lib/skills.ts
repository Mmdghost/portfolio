import { Cpu, Database, BarChart2, TerminalSquare, Cog, type LucideIcon } from "lucide-react";

export type SkillBlock = { name: string; icon: LucideIcon; items: string[] };

export const SKILLS: SkillBlock[] = [
  {
    name: "Langages",
    icon: TerminalSquare,
    items: ["JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS/Sass"]
  },
  {
    name: "Frameworks / Libs",
    icon: Cpu,
    items: ["React", "Next.js", "Node.js", "Express", "Django", "Framer Motion"]
  },
  {
    name: "Bases de données",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Prisma", "Mongoose"]
  },
  {
    name: "Outils / Services",
    icon: Cog,
    items: ["Git/GitHub", "Docker", "AWS", "Vercel", "Render", "CI/CD"]
  },
  {
    name: "Data Analysis",
    icon: BarChart2,
    items: ["Pandas", "NumPy", "scikit‑learn", "Matplotlib", "Jupyter", "ETL"]
  }
];
