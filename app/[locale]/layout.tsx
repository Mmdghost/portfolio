import type { Metadata } from "next";
import "../globals.css";
import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "next-themes";
import { I18nProvider } from "@/components/I18nProvider";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL("https://matar-portfolio.example.com"),
  title: {
    default: "Portfolio – Mohamed Matar Diop | Full‑Stack & Data",
    template: "%s | M. M. Diop"
  },
  description: "Développeur Full‑Stack & Data Analyst à Dakar. Next.js, Node.js, Python, ML. Disponible freelance/CDI.",
  icons: { icon: "/favicon.png" }
};

export default async function LocaleLayout({ children, params }: { children: React.ReactNode, params: { locale: Locale } }) {
  const dict = await getDictionary(params.locale);
  return (
    <html lang={params.locale} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <I18nProvider dict={dict}>
            {children}
          </I18nProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
