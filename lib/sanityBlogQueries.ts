import { sanity } from './sanity';

export type SanityPost = {
  _id: string;
  title: string;
  excerpt: string;
  date: string;
  lang: 'fr' | 'en';
  cover?: { asset?: { url?: string } } | string;
  slug: string;
  body?: any;
};

export async function fetchSanityPosts(locale: 'fr' | 'en'): Promise<SanityPost[]> {
  if (!sanity) return [];
  const query = `*[_type == "post" && lang == $locale] | order(date desc) {
    _id, title, excerpt, date, lang, cover, "slug": slug.current
  }`;
  return await sanity.fetch(query, { locale });
}

export async function fetchSanityPost(slug: string, locale: 'fr' | 'en'): Promise<SanityPost | null> {
  if (!sanity) return null;
  const query = `*[_type == "post" && slug.current == $slug && lang == $locale][0]{
    _id, title, excerpt, date, lang, cover, "slug": slug.current, body
  }`;
  return await sanity.fetch(query, { slug, locale });
}
