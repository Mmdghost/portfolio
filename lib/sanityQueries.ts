import { sanity } from './sanity';

export type SanityProject = {
  _id: string;
  title: string;
  desc: string;
  tech: string[];
  github: string;
  demo: string;
  image: string;
  lang: 'fr' | 'en';
};

export async function fetchSanityProjects(locale: 'fr' | 'en'): Promise<SanityProject[]> {
  if (!sanity) return [];
  const query = `*[_type == "project" && lang == $locale] | order(_createdAt desc){
    _id, title, desc, tech, github, demo, "image": coalesce(image.asset->url, imageUrl), lang
  }`;
  const data = await sanity.fetch(query, { locale });
  return data as SanityProject[];
}
