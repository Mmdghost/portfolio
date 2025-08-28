import Section from "./Section";
import Card from "./Card";
import { MapPin, Phone } from "lucide-react";
import { useI18n } from "./I18nProvider";

export default function About() { const dict = useI18n<any>();
  return (
    <Section id="about">
      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="text-2xl font-bold text-white md:text-3xl">{dict.about.title}</h2>
          <p className="mt-4 text-slate-300">
            {dict.about.p1}
          </p>
          <p className="mt-3 text-slate-300">
            {dict.about.p2}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-slate-300">
            <div className="flex items-center gap-2"><MapPin size={16} className="text-slate-400"/> Dakar, Sénégal</div>
            <div className="flex items-center gap-2"><Phone size={16} className="text-slate-400"/> +221 77 477 18 36</div>
          </div>
        </div>
        <Card>
          <ul className="space-y-3 text-sm text-slate-300">
            <li>• 5+ ans d'expérience cumulée (freelance & projets perso)</li>
            <li>• Stack favorite : <span className="text-white">Next.js / Node.js / PostgreSQL / Prisma / Tailwind</span></li>
            <li>• DevOps : CI/CD, Docker, Vercel, Render, monitoring</li>
            <li>• Data : Python, Pandas, scikit‑learn, notebooks et pipelines ETL</li>
            <li>• Langues : Français (natif), Anglais (B1)</li>
          </ul>
        </Card>
      </div>
    </Section>
  );
}
