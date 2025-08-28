export default function Footer() {
  return (
    <footer className="border-t border-slate-800/70 py-10">
      <div className="container flex flex-col items-center justify-between gap-4 text-center text-sm text-slate-400 md:flex-row">
        <p>© {new Date().getFullYear()} Mohamed Matar Diop. Tous droits réservés.</p>
        <div className="flex items-center gap-4">
          <a href="#home" className="hover:text-white">{require("@/lib/i18n").dictionaries.fr.footer.backToTop}</a>
          <a href="#portfolio" className="hover:text-white">Portfolio</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </div>
    </footer>
  );
}
