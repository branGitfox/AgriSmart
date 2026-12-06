import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="border-t border-black/8 bg-white px-6 py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#top" aria-label="Accueil AgriSmart" className="inline-block">
            <img src="/logo-agrismart.png" alt="AgriSmart" className="h-11 w-auto object-contain" loading="lazy" />
          </a>
          <p className="mt-2 text-xs text-neutral-500">
            Surveillance parcellaire et agriculture de précision en temps réel.
          </p>
        </div>

        <nav aria-label="Liens de pied de page" className="flex flex-wrap gap-6 text-sm text-neutral-600">
          <a href="#platform" className="hover:text-[var(--primary-dark)] transition-colors">
            Plateforme
          </a>
          <a href="#solutions" className="hover:text-[var(--primary-dark)] transition-colors">
            Solutions
          </a>
          <a href="#features" className="hover:text-[var(--primary-dark)] transition-colors">
            Fonctionnalités
          </a>
          <a href="#technology" className="hover:text-[var(--primary-dark)] transition-colors">
            Technologie
          </a>
          <Link to="/login" className="hover:text-[var(--primary-dark)] transition-colors">
            Se connecter
          </Link>
        </nav>

        <div className="flex items-center gap-4 text-xs font-medium text-neutral-500">
          <a href="#demo" className="hover:text-[var(--primary-dark)] transition-colors">
            LinkedIn
          </a>
          <a href="#demo" className="hover:text-[var(--primary-dark)] transition-colors">
            X / Twitter
          </a>
          <a href="#demo" className="hover:text-[var(--primary-dark)] transition-colors">
            Instagram
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1200px] flex-col justify-between gap-3 border-t border-black/6 pt-6 text-xs text-neutral-500 sm:flex-row">
        <p>© {new Date().getFullYear()} AgriSmart. Tous droits réservés.</p>
        <div className="flex gap-5">
          <a href="#top" className="hover:text-neutral-800">
            Mentions légales
          </a>
          <a href="#top" className="hover:text-neutral-800">
            Confidentialité
          </a>
        </div>
      </div>
    </footer>
  );
}
