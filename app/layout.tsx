import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  metadataBase: new URL("https://matar-portfolio.example.com"),
  title: {
    default: "Portfolio – Mohamed Matar Diop | Full‑Stack & Data",
    template: "%s | M. M. Diop"
  },
  description: "Développeur Full‑Stack & Data Analyst à Dakar. Next.js, Node.js, Python, ML. Disponible freelance/CDI.",
  keywords: ["Next.js", "React", "Full‑Stack", "Data Analyst", "Dakar", "Sénégal", "Portfolio"],
  openGraph: {
    title: "Portfolio – Mohamed Matar Diop",
    description: "Transformant les données en solutions web innovantes.",
    type: "website",
    url: "https://matar-portfolio.example.com",
    images: ["/og-image.png"]
  },
  icons: { icon: "/favicon.png" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
