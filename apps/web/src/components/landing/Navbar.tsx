import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-router";

const NAV_LINKS = [
  { id: "platform", label: "Plateforme", href: "#platform" },
  { id: "solutions", label: "Solutions", href: "#solutions" },
  { id: "features", label: "Fonctionnalités", href: "#features" },
  { id: "technology", label: "Technologie", href: "#technology" },
  { id: "about", label: "À propos", href: "#about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("platform");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const offset = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= offset) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 md:px-6">
        <nav
          aria-label="Navigation principale"
          className={`pointer-events-auto flex w-full items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] transition-all duration-300 ease-out ${
            scrolled || open
              ? "mt-3 h-[64px] max-w-[1060px] rounded-full border border-white/80 bg-white/70 px-5 shadow-[0_8px_32px_rgba(0,0,0,0.09),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl md:h-[68px] md:px-7"
              : "h-[72px] max-w-[1400px] rounded-none border border-transparent bg-transparent px-1 md:h-[84px] md:px-8"
          }`}
        >
          <a
            href="#top"
            aria-label="Accueil AgriSmart"
            className="flex items-center justify-self-start rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6f26b]"
          >
            <img
              src="/logo-agrismart.png"
              alt="AgriSmart"
              className={`block w-auto object-contain transition-all duration-300 ${
                scrolled || open ? "h-9 md:h-11" : "h-10 md:h-13"
              }`}
            />
          </a>

          <ul className="hidden items-center justify-center justify-self-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id} className="flex items-center">
                  <a
                    href={item.href}
                    onClick={() => setActiveId(item.id)}
                    className={`relative whitespace-nowrap py-1.5 text-[14.5px] font-medium leading-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c6f26b] ${
                      active ? "text-[var(--primary-dark)] font-semibold" : "text-[#161616]/80 hover:text-[var(--primary-dark)]"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[var(--primary-dark)]" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center justify-self-end gap-2.5 md:flex">
            <Link
              to="/login"
              className="inline-flex h-10 items-center whitespace-nowrap rounded-full px-4 text-[14px] font-semibold text-[#161616] transition-colors duration-200 hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6f26b]"
            >
              Se connecter
            </Link>
            <Link
              to="/signup"
              className="btn-primary-glass inline-flex h-10 items-center whitespace-nowrap rounded-full px-5 text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f4d36]"
            >
              Demander une démo
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 border border-black/10 text-[#161616] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6f26b]"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 top-[72px] z-[55] bg-black/35 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed right-0 top-[72px] bottom-0 z-[60] flex w-72 flex-col justify-between border-l border-black/10 bg-white/95 p-6 shadow-2xl backdrop-blur-2xl md:hidden"
            >
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => {
                        setActiveId(item.id);
                        setOpen(false);
                      }}
                      className={`block rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors duration-200 ${
                        activeId === item.id
                          ? "bg-[var(--primary-soft)] text-[var(--primary-dark)] font-semibold"
                          : "text-[#161616] hover:bg-black/5"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3 border-t border-black/10 pt-6">
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="btn-secondary-glass inline-flex h-11 items-center justify-center rounded-full text-[14px] font-semibold"
                >
                  Se connecter
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="btn-primary-glass inline-flex h-11 items-center justify-center rounded-full text-[14px] font-semibold"
                >
                  Demander une démo
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
