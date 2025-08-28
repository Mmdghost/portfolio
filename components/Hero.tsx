'use client';
import Section from "./Section";
import Badge from "./Badge";
import { useTypewriter } from "./Typewriter";
import { ChevronRight, Github, Linkedin, Mail } from "lucide-react";
import { useI18n } from "./I18nProvider";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() { const dict = useI18n<any>();
  const { text, blink } = useTypewriter([
    {...dict.hero.slogans}
  ]);

  return (
    <Section id="home" className="pt-10 md:pt-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <Badge>Disponible pour mission freelance / CDI</Badge>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {dict.hero.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            Passionné par la création de produits digitaux robustes, scalables et orientés données, avec un fort accent sur la qualité, la sécurité et l'expérience utilisateur.
          </p>

          <p className="mt-6 text-base text-slate-200">
            <span className="opacity-80">{dict.hero.sloganLabel}</span> <span className="font-medium">{text}</span>
            <span className={`ml-0.5 inline-block w-1 ${blink ? "opacity-100" : "opacity-0"}`}>|</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#portfolio" className="group inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500">
              {dict.hero.ctaProjects} <ChevronRight size={16} className="transition group-hover:translate-x-0.5" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-600">
              {dict.hero.ctaDiscuss}
            </a>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <a href="https://github.com/your-username" target="_blank" className="text-slate-400 hover:text-white"><Github /></a>
            <a href="https://www.linkedin.com/in/your-username" target="_blank" className="text-slate-400 hover:text-white"><Linkedin /></a>
            <a href="mailto:matar2822@gmail.com" className="text-slate-400 hover:text-white"><Mail /></a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-sky-500/10 to-fuchsia-500/10 blur-2xl"></div>
          <div className="relative h-[320px] sm:h-[420px] md:h-[480px]">
            <Image
            src="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop"
            alt="Coding workspace"
            fill className="rounded-3xl border border-slate-800/60 shadow-2xl object-cover"
          />
        </motion.div>
      </div>
    </Section>
  );
}
