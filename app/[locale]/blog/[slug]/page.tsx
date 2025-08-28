import { notFound } from 'next/navigation';
import Section from '@/components/Section';
import { fetchSanityPost } from '@/lib/sanityBlogQueries';
import { allPosts, MDXContent } from 'contentlayer/generated';

export default async function PostPage({ params }: { params: { slug: string, locale: 'fr' | 'en' } }) {
  const useSanity = !!process.env.SANITY_PROJECT_ID;

  if (useSanity) {
    const post = await fetchSanityPost(params.slug, params.locale);
    if (!post) return notFound();
    return (
      <Section id="post">
        <article className="prose prose-invert max-w-none">
          <h1 className="mb-2">{post.title}</h1>
          <p className="text-sm text-slate-400">
            {new Date(post.date).toLocaleDateString(params.locale)}
          </p>
          {typeof post.cover === 'string' && post.cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={post.cover} alt="" className="my-6 rounded-xl" />
          ) : null}
          {/* Sanity PortableText */}
          {/* @ts-expect-error server component */}
          {post.body ? require('@/components/SanityPostBody').default({ value: post.body }) : null}
        </article>
      </Section>
    );
  }

  // Fallback: Contentlayer MDX
  const post = allPosts.find((p) => p.slug === params.slug && p.lang === params.locale);
  if (!post) return notFound();

  return (
    <Section id="post">
      <article className="prose prose-invert max-w-none">
        <h1 className="mb-2">{post.title}</h1>
        <p className="text-sm text-slate-400">
          {new Date(post.date).toLocaleDateString(params.locale)} • {post.readingTime}
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {post.cover && <img src={post.cover} alt="" className="my-6 rounded-xl" />}
        <MDXContent code={post.body.code} />
      </article>
    </Section>
  );
}
