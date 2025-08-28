export type Locale = 'fr' | 'en';

export const dictionaries: Record<Locale, any> = {
  fr: {
    nav: { home: "Accueil", about: "À propos", portfolio: "Portfolio", skills: "Compétences", blog: "Blog", contact: "Contact", contactMe: "Me contacter" },
    hero: {
      title: "Développeur Full‑Stack & Data Analyst",
      sloganLabel: "Slogan:",
      ctaProjects: "Voir mes projets",
      ctaDiscuss: "Discuter d'un projet",
      slogans: [
        "Transformant les données en solutions web innovantes.",
        "Full‑Stack & Data, orienté performance et UX.",
        "React, Next.js, Node, Python & ML."
      ]
    },
    about: {
      title: "À propos",
      p1: "Je suis Mohamed Matar Diop, développeur full‑stack et analyste de données basé à Dakar. J'aime transformer des idées en produits concrets, du prototype au déploiement, en m'appuyant sur des architectures modernes et des pratiques de code propres.",
      p2: "Ma philosophie : impact, précision et simplicité. J'accorde une importance particulière à la performance, au design system, aux tests et à l'observabilité."
    },
    portfolio: { title: "Projets récents", subtitle: "Sélection de projets représentatifs. Code source et démos disponibles." },
    skills: { title: "Compétences", subtitle: "Stack technique organisée par domaines." },
    blog: { title: "Blog", subtitle: "Articles courts sur mes retours d'expérience et tutoriels.", read: "Lire" },
    contact: { title: "Contact", subtitle: "Une idée, un projet, une collaboration ? Écrivez‑moi et je vous réponds rapidement.", name: "Nom", email: "Email", message: "Message", send: "Envoyer", sending: "Envoi...", ok: "Votre message a été envoyé ✔︎", error: "Une erreur est survenue. Réessayez." },
    footer: { backToTop: "Haut de page" }
  },
  en: {
    nav: { home: "Home", about: "About", portfolio: "Portfolio", skills: "Skills", blog: "Blog", contact: "Contact", contactMe: "Contact me" },
    hero: {
      title: "Full‑Stack Developer & Data Analyst",
      sloganLabel: "Tagline:",
      ctaProjects: "See my projects",
      ctaDiscuss: "Discuss a project",
      slogans: [
        "Turning data into innovative web solutions.",
        "Full‑Stack & Data, performance & UX‑oriented.",
        "React, Next.js, Node, Python & ML."
      ]
    },
    about: {
      title: "About",
      p1: "I'm Mohamed Matar Diop, a full‑stack developer and data analyst based in Dakar. I turn ideas into tangible products from prototype to deployment using modern architectures and clean code practices.",
      p2: "My philosophy: impact, precision and simplicity. I care about performance, design systems, testing and observability."
    },
    portfolio: { title: "Recent Projects", subtitle: "Selected representative work. Source code and live demos available." },
    skills: { title: "Skills", subtitle: "Tech stack organized by domains." },
    blog: { title: "Blog", subtitle: "Short articles: notes from the field and tutorials.", read: "Read" },
    contact: { title: "Contact", subtitle: "Have an idea or project? Message me and I'll reply quickly.", name: "Name", email: "Email", message: "Message", send: "Send", sending: "Sending...", ok: "Your message was sent ✔︎", error: "Something went wrong. Try again." },
    footer: { backToTop: "Back to top" }
  }
};

export async function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
