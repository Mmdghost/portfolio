import PortfolioClient, { UIProject } from "./PortfolioClient";
import { fetchSanityProjects } from "@/lib/sanityQueries";
import { allProjects } from "contentlayer/generated";

export default async function PortfolioSection({ locale = 'fr' as 'fr' | 'en' }) {
  let projects: UIProject[] = [];

  // Prefer Sanity if configured, else fallback to Contentlayer MDX
  const hasSanity = !!process.env.SANITY_PROJECT_ID;
  if (hasSanity) {
    const p = await fetchSanityProjects(locale);
    projects = p.map((x) => ({
      title: x.title, desc: x.desc, tech: x.tech, github: x.github, demo: x.demo, image: x.image || "/og-image.png"
    }));
  } else {
    projects = allProjects.filter(p => p.lang === locale).map((p) => ({
      title: p.title, desc: p.desc, tech: p.tech as string[], github: p.github, demo: p.demo, image: p.image
    }));
  }

  return <PortfolioClient projects={projects} />;
}
