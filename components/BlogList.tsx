import Section from "./Section";
import Card from "./Card";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "./I18nProvider";

/* contentlayer placeholder removed; using allPosts */
import { allPosts } from 'contentlayer/generated';
const posts = allPosts.slice(0,3).sort((a,b)=>+new Date(b.date)-+new Date(a.date));
  {
    title: "Optimiser un pipeline Next.js + Prisma + Postgres",
    date: "12 août 2025",
    excerpt: "Mes bonnes pratiques de schéma, migrations zéro‑downtime et monitoring.",
    link: "#"
  },
  {
    title: "Mes patterns préférés pour un bot de trading fiable",
    date: "5 août 2025",
    excerpt: "Du rate‑limiting aux backtests, en passant par la gestion des risques.",
    link: "#"
  },
  {
    title: "React Server Components en production : retour d'expérience",
    date: "28 juillet 2025",
    excerpt: "Ce que RSC change dans la structure du code et la performance.",
    link: "#"
  }
];

export default function BlogList() { const pathname = usePathname(); const locale = pathname?.split('/')[1] || 'fr'; const dict = useI18n<any>();
  return (
    <Section id="blog">
      <h2 className="text-2xl font-bold text-white md:text-3xl">{dict.blog.title}</h2>
      <p className="mt-3 text-slate-300">{dict.blog.subtitle}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Card key={post.title}>
            <span className="text-xs text-slate-400">{new Date(post.date).toLocaleDateString(locale)}</span>
            <h3 className="mt-2 text-lg font-semibold text-white">{post.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{post.excerpt}</p>
            <Link href={`/${locale}/blog/${post.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-indigo-300 hover:text-indigo-200">
              {dict.blog.read} →
            </Link>
          </Card>
        ))}
      </div>
    </Section>
  );
}
