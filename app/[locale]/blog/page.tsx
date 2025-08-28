import Section from "@/components/Section";
import Card from "@/components/Card";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchSanityPosts } from "@/lib/sanityBlogQueries";
import { allPosts } from 'contentlayer/generated';

export default async function BlogIndex({ params }: { params: { locale: 'fr' | 'en' } }) {
  const useSanity = !!process.env.SANITY_PROJECT_ID;
  let posts: any[] = [];

  if (useSanity) {
    posts = await fetchSanityPosts(params.locale);
  } else {
    posts = allPosts.filter(p => p.lang === params.locale).sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }

  if (!posts) notFound();

  return (
    <Section id="blog">
      <h2 className="text-2xl font-bold text-white md:text-3xl">Blog</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Card key={post._id ?? post._id ?? post.slug}>
            <span className="text-xs text-slate-400">
              {new Date(post.date).toLocaleDateString(params.locale)}
            </span>
            <h3 className="mt-2 text-lg font-semibold text-white">{post.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{post.excerpt}</p>
            <Link href={`/${params.locale}/blog/${post.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-indigo-300 hover:text-indigo-200">
              Lire →
            </Link>
          </Card>
        ))}
      </div>
    </Section>
  );
}
