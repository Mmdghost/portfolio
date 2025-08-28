'use client';
import Section from "./Section";
import Card from "./Card";
import Badge from "./Badge";
import { allProjects } from 'contentlayer/generated';
import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useI18n } from "./I18nProvider";
import Image from "next/image";

export default function PortfolioGrid({ locale = 'fr' as 'fr' | 'en' }) { const dict = useI18n<any>();
  const PROJECTS = allProjects.filter(p => p.lang === locale);
  return (
    <Section id="portfolio">
      <h2 className="text-2xl font-bold text-white md:text-3xl">{dict.portfolio.title}</h2>
      <p className="mt-3 text-slate-300">{dict.portfolio.subtitle}</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p) => (
          <motion.div key={p.title} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
            <Card className="h-full overflow-hidden p-0">
              <div className="relative">
                <Image src={p.image} alt={p.title} width={1200} height={176} className="h-44 w-full object-cover"/>
              </div>
              <div className="space-y-3 p-5">
                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                <p className="text-sm text-slate-300">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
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
    </Section>
  );
}
