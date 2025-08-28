'use client';
import { Mail } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useI18n } from "./I18nProvider";

export default function Navbar() {
  const dict = useI18n<any>();
  const pathname = usePathname();
  const locale = pathname?.split('/')[1] || 'fr';
  const other = locale === 'fr' ? 'en' : 'fr';
  const swapPath = `/${other}` + (pathname?.split('/').slice(2).join('/') ? `/${pathname?.split('/').slice(2).join('/')}` : "");
  const links = [
    { href: "#home", label: dict.nav.home },
    { href: "#about", label: dict.nav.about },
    { href: "#portfolio", label: dict.nav.portfolio },
    { href: "#skills", label: dict.nav.skills },
    { href: "#blog", label: dict.nav.blog },
    { href: "#contact", label: dict.nav.contact }
  ];

  return (
    <div className="sticky top-0 z-50 w-full border-b border-slate-800/70 bg-slate-950/70 backdrop-blur supports-[backdrop-filter]:bg-slate-950/50">
      <div className="container flex items-center justify-between py-3">
        <a href="#home" className="text-sm font-semibold tracking-wide text-slate-200">Mohamed Matar <span className="text-indigo-400">Diop</span></a>
        <nav className="hidden gap-6 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-slate-300 transition hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={swapPath} className="rounded-full border border-slate-700/60 px-3 py-1.5 text-xs text-slate-300 hover:text-white">
            {other.toUpperCase()}
          </Link>
          <ThemeToggle />
          <a href="mailto:matar2822@gmail.com" className="group inline-flex items-center gap-2 rounded-full border border-indigo-600/40 bg-indigo-600/10 px-3 py-1.5 text-xs font-medium text-indigo-300 hover:bg-indigo-600/20">
            <Mail size={16} /> <span>{dict.nav.contactMe}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
