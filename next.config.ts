import { withContentlayer } from "next-contentlayer";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }]
  },
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr'
  }
};

export default withContentlayer(nextConfig);
