export type Project = {
  title: string;
  desc: string;
  tech: string[];
  github: string;
  demo: string;
  image: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Ndâmaar – Ride Hailing (React Native + Node)",
    desc: "Application de mise en relation clients–chauffeurs pour le marché sénégalais : géoloc, paiements mobile money, dashboard admin.",
    tech: ["React Native","Node.js","Express","MongoDB","MapLibre","Firebase"],
    github: "https://github.com/your-username/ndamaar",
    demo: "https://ndamaar-demo.vercel.app",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Albaraka – E‑commerce Cosmétiques (Next.js + Stripe)",
    desc: "Boutique moderne multi‑langues avec gestion de stock, paiements (Stripe/OM/Wave), analytics admin et SEO optimisé.",
    tech: ["Next.js","TypeScript","PostgreSQL","Prisma","Stripe","Tailwind"],
    github: "https://github.com/your-username/albaraka",
    demo: "https://albaraka.vercel.app",
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Xaaliss – Bot de Trading (Node + ML)",
    desc: "Bot Telegram pour signaux crypto (scalping/day‑trading) : indicateurs avancés, gestion des risques, backtests.",
    tech: ["Node.js","Python","Pandas","scikit‑learn","Telegram API","Docker"],
    github: "https://github.com/your-username/xaaliss-bot",
    demo: "https://t.me/xaaliss_bot",
    image: "https://images.unsplash.com/photo-1640340434859-5f5bb6805b40?q=80&w=1200&auto=format&fit=crop"
  }
];
