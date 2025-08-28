import Section from "./Section";
import Card from "./Card";
import { SKILLS } from "@/lib/skills";

export default function Skills() { const dict = require("@/lib/i18n").dictionaries[(typeof window === "undefined" ? "fr" : (window.location.pathname.split("/")[1] || "fr"))];
  return (
    <Section id="skills">
      <h2 className="text-2xl font-bold text-white md:text-3xl">{dict.skills.title}</h2>
      <p className="mt-3 text-slate-300">{dict.skills.subtitle}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map(({ name, icon: Icon, items }) => (
          <Card key={name}>
            <div className="flex items-center gap-3">
              <Icon className="text-indigo-300" />
              <h3 className="text-lg font-semibold text-white">{name}</h3>
            </div>
            <ul className="mt-4 list-inside list-disc text-slate-300">
              {items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
