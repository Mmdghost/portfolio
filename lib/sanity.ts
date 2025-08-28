import sanityClient from '@sanity/client';

export const sanity = process.env.SANITY_PROJECT_ID ? sanityClient({
  projectId: process.env.SANITY_PROJECT_ID!,
  dataset: process.env.SANITY_DATASET || 'production',
  apiVersion: '2025-08-01',
  useCdn: true,
}) : null;

// Example GROQ for projects: `*[_type == "project"]{title, desc, tech, github, demo, image}`
