'use client';
import Card from "./Card";
import Badge from "./Badge";
import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useI18n } from "./I18nProvider";

export type UIProject = {
  title: string;
  desc: string;
  tech: string[];
  github: string;
  demo: string;
  image: string;
};

export default function PortfolioClient({ projects }: { projects: UIProject[] }) {
  const dict = useI18n<any>();
  return (
    <section id="portfolio" className="scroll-mt-24 py-16 md:py-24">
      <div className="container">
        <h2 className="text-2xl font-bold text-white md:text-3xl">{dict.portfolio.title}</h2>
        <p className="mt-3 text-slate-300">{dict.portfolio.subtitle}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
              <Card className="h-full overflow-hidden p-0">
                <div className="relative h-44 w-full">
                  <Image src={p.image} alt={p.title} fill className="object-cover" />
                </div>
                <div className="space-y-3 p-5">
                  <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                  <p className="text-sm text-slate-300">{p.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tech?.map((t) => <Badge key={t}>{t}</Badge>)}
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <a href={p.github} target="_blank" className="inline-flex items-center gap-1 text-sm font-medium text-indigo-300 hover:text-indigo-200">
                      <Github size={16}/> Code
                    </a>
                    <a href={p.demo} target="_blank" className="inline-flex items-center gap-1 text-sm font-medium text-slate-200 hover:text-white">
                      <ExternalLink size={16}/> Demo
                    </a>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
