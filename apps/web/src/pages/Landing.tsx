import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import landscape from "../assets/landscape.webp";
import irrigation from "../assets/irrigation.webp";
import farmer from "../assets/famer.webp";
import ctafield from "../assets/cta-field.webp";
import {
  Activity,
  ArrowUpRight,
  LineChart,
  CloudSun,
  Droplets,
  Lightbulb,
  Menu,
  Radio,
  Sprout,
  X,
} from "lucide-react";
import { Link } from "react-router";

const HERO_IMAGE = landscape;
const PLATFORM_IMAGE = irrigation;
const ABOUT_IMAGE = farmer;
const CTA_IMAGE = ctafield;

const INK = "#161616";
const LIME = "#c6f26b";
const LIME_TEXT = "#4d7c0f";

const NAV = [
  { label: "Plateforme", href: "#platform" },
  { label: "Solutions", href: "#solutions" },
  { label: "À propos", href: "#about" },
  { label: "Technologie", href: "#technology" },
];


const SOLUTIONS = [
  {
    icon: Sprout, // culture / croissance des parcelles
    title: "Suivi des parcelles",
    text: "Suivez la santé et la croissance de chaque parcelle depuis une seule vue, claire et apaisante.",
  },
  {
    icon: Droplets, // eau dans le sol
    title: "Humidité du sol",
    text: "Sachez précisément quelle quantité d'eau retient chaque champ, à chaque profondeur.",
  },
  {
    icon: CloudSun, // conditions météo
    title: "Suivi météo",
    text: "Conditions locales et prévisions, mesurées au plus près de la culture.",
  },
  {
    icon: Lightbulb, // idées / conseils
    title: "Recommandations intelligentes",
    text: "Des conseils clairs sur le bon moment pour irriguer, traiter ou récolter.",
  },
];

const TECH = [
  {
    icon: Radio, 
    title: "Capteurs de terrain",
    text: "Des sondes à faible consommation mesurent l'humidité du sol, la température et les précipitations directement dans la parcelle.",
  },
  {
    icon: Activity, 
    title: "Données en temps réel",
    text: "Les mesures arrivent sur votre tableau de bord en quelques minutes, où que soient vos champs.",
  },
  {
    icon: LineChart,
    title: "Analyse par IA",
    text: "Des modèles transforment les mesures brutes en tendances, alertes et conseils pratiques.",
  },
];


/* ------------------------------------------------------------------ */
/* ParticleNetwork — canvas animation (green network graph)           */
/* ------------------------------------------------------------------ */
interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
}

function ParticleNetwork({
  nodeCount = 22,
  maxDist = 160,
  className = "",
}: {
  nodeCount?: number
  maxDist?: number
  className?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const W = canvas.offsetWidth
    const H = canvas.offsetHeight
    canvas.width = W
    canvas.height = H

    // Seed particles
    const particles: Particle[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 2 + Math.random() * 3,
    }))

    if (reduce) {
      // Static render only
      draw()
      return
    }

    let raf = 0

    function draw() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw edges
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.35
            ctx.strokeStyle = `rgba(101,163,13,${alpha.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      // Draw nodes
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(198,242,107,0.75)"
        ctx.fill()
        // subtle glow ring
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r + 2, 0, Math.PI * 2)
        ctx.strokeStyle = "rgba(198,242,107,0.22)"
        ctx.lineWidth = 1.5
        ctx.stroke()
      }
    }

    function step() {
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > W) p.vx *= -1
        if (p.y < 0 || p.y > H) p.vy *= -1
      }
      draw()
      raf = requestAnimationFrame(step)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  return (
    <canvas
      ref={canvasRef}
      className={`h-full w-full ${className}`}
      aria-hidden
    />
  )
}

function Photo({
  src,
  alt,
  className = "",
 
  position = "object-center",
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  position?: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
    //   loading={eager ? "eager" : "lazy"}
    //   decoding="async"
      draggable={false}
      className={`h-full w-full object-cover ${position} ${className}`}
    />
  );
}

function Logo() {
  return (
    <a
      href="#top"
      className="flex h-full items-center"
      style={{ color: INK }}
      aria-label="Accueil AgriSmart"
    >
      <img
        src="/logo-agrismart.png"
        alt="AgriSmart"
        className="block h-12 w-auto object-contain md:h-16"
      />
    </a>
  );
}

function PillButton({
  children,
  href = "#",
  to,
}: {
  children: ReactNode;
  href?: string;
  to?: string;
}) {
  if (to) {
    return (
      <Link
        to={to}
        className="btn-primary-glass inline-flex h-11 items-center rounded-full px-6 text-[15px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {children}
      </Link>
    )
  }
  return (
    <a
      href={href}
      className="btn-primary-glass inline-flex h-11 items-center rounded-full px-6 text-[15px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      {children}
    </a>
  )
}

function ExploreButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="glass-chip group inline-flex items-center gap-5 rounded-full py-2.5 pl-6 pr-2.5 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 md:text-base"
      style={{ color: INK }}
    >
      {children}
      <span
        className="flex h-9 w-9 items-center justify-center rounded-full shadow-[0_4px_14px_var(--primary-glow)] transition-transform duration-300 group-hover:rotate-45"
        style={{ backgroundColor: LIME }}
        aria-hidden
      >
        <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
      </span>
    </a>
  );
}


function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-white/70 border-b border-white/60 shadow-[0_8px_32px_rgba(22,22,22,0.06)] backdrop-blur-xl"
          : "bg-white/25 backdrop-blur-sm"
      }`}
    >
      <div className="h-[2px] w-full" style={{ backgroundColor: INK }} />
      <nav
        aria-label="Navigation principale"
        className="mx-auto grid h-[76px] max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-6 py-2 md:h-[88px] md:px-16"
      >
        <div className="flex h-full items-center justify-self-start">
          <Logo />
        </div>

        <ul className="hidden items-center justify-center gap-10 md:flex">
          {NAV.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="block text-[15px] font-medium leading-none transition-opacity hover:opacity-60"
                style={{ color: INK }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="col-start-3 flex h-full items-center justify-end gap-7">
          <Link
            to="/login"
            className="hidden text-[15px] font-medium leading-none transition-opacity hover:opacity-60 md:block"
            style={{ color: INK }}
          >
            Se connecter
          </Link>
          <div className="hidden md:flex md:items-center">
            <PillButton to="/signup">Demander une démo</PillButton>
          </div>
          <button
            type="button"
            className="flex items-center md:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-black/5 bg-white px-6 pb-6 pt-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {NAV.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base"
                  style={{ color: INK }}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#" className="text-base" style={{ color: INK }}>
                Se connecter
              </a>
            </li>
          </ul>
          <div className="mt-5">
            <PillButton to="/signup">Demander une démo</PillButton>
          </div>
        </div>
      )}
    </header>
  );
}


function Hero() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-white"
    >
      {/* Particle network — left side */}
      <div
        className="pointer-events-none absolute left-0 top-0 hidden lg:block"
        style={{ width: 400, height: 460, zIndex: 1 }}
      >
        <ParticleNetwork nodeCount={20} maxDist={150} />
      </div>

      {/* Particle network — right side */}
      <div
        className="pointer-events-none absolute right-0 top-0 hidden lg:block"
        style={{ width: 400, height: 460, zIndex: 1 }}
      >
        <ParticleNetwork nodeCount={20} maxDist={150} />
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-col items-center px-6 pt-[168px] text-center md:pt-[192px]">
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="text-[clamp(2.4rem,6.4vw,5rem)] font-normal leading-[1.02] tracking-[-0.035em]"
          style={{ color: "#262626" }}
        >
            Agriculture intelligente.
          <br />
          Meilleure decision.
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          className="mt-8 max-w-[780px] text-[15px] leading-[1.55] text-neutral-600 md:text-[16px]"
        >
          Découvrez une façon plus intelligente de gérer vos parcelles agricoles
          grâce aux données en temps réel, à la surveillance intelligente et à
          des outils de précision conçus pour chaque parcelle.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          className="mt-10"
        >
          <ExploreButton href="#solutions">Explorer les solutions</ExploreButton>
        </motion.div>
      </div>


      <div
        className="relative -mt-6 min-h-[34vh] flex-1"
        style={{ backgroundColor: "#7a8b4a" }}
      >
        <div className="absolute inset-0">
          <Photo
            src={HERO_IMAGE}
            alt="Rangs de cultures s'étendant vers une ligne d'arbres à l'heure dorée"
            eager
            position="object-bottom"
          />
        </div>
        
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[55%]"
          style={{
            background:
              "linear-gradient(to bottom, #fff 0%, rgba(255,255,255,0.85) 18%, rgba(255,255,255,0) 100%)",
          }}
        />
      </div>
    </section>
  );
}


const SCROLL_EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;

function SectionTitle({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <h2
      className={`text-[clamp(2rem,4.6vw,3.6rem)] font-normal leading-[1.05] tracking-[-0.03em] ${className}`}
      style={{ color: "#262626" }}
    >
      {children}
    </h2>
  );
}

function Platform() {
  const reduce = useReducedMotion();

  return (
    <section id="platform" className="bg-white px-6 py-28 md:py-40">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.7, ease: SCROLL_EASE }}
        className="mx-auto max-w-[1100px] text-center"
      >
        <SectionTitle>
          Une seule plateforme
          <br />
          pour chaque champ cultivé.
        </SectionTitle>
        <p className="mx-auto mt-8 max-w-[560px] text-[16px] leading-[1.6] text-neutral-600">
          AgriSmart réunit capteurs, météo et données satellites pour vous
          permettre de voir clairement vos parcelles, de comprendre ce qui a
          changé et d'agir au bon moment.
        </p>
      </motion.div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 32, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.8, delay: 0.1, ease: SCROLL_EASE }}
        className="mx-auto mt-16 max-w-[1400px] glass-panel p-2.5 rounded-[34px]"
      >
        <div
          className="aspect-[16/8] w-full overflow-hidden rounded-[26px]"
          style={{ backgroundColor: "#8a9a5b" }}
        >
          <Photo
            src={PLATFORM_IMAGE}
            alt="Système d'irrigation dans un champ cultivé"
          />
        </div>
      </motion.div>
    </section>
  );
}

function Solutions() {
  const reduce = useReducedMotion();

  return (
    <section
      id="solutions"
      className="relative overflow-hidden px-6 py-20 pb-28 md:pb-36"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f5f9ee 100%)" }}
    >
      <div
        className="pointer-events-none absolute -top-10 left-[12%] h-[360px] w-[360px] rounded-full blur-[110px] opacity-55"
        style={{ background: "radial-gradient(circle, rgba(198,242,107,0.6) 0%, transparent 72%)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 right-[10%] h-[380px] w-[380px] rounded-full blur-[110px] opacity-45"
        style={{ background: "radial-gradient(circle, rgba(198,242,107,0.5) 0%, transparent 72%)" }}
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-[1100px]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: SCROLL_EASE }}
        >
          <SectionTitle className="text-center">
            Des solutions pensées
            <br />
            pour vos parcelles.
          </SectionTitle>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {SOLUTIONS.map(({ icon: Icon, title, text }, idx) => (
            <motion.div
              key={title}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: SCROLL_EASE }}
              className="glass-card rounded-[24px] p-7"
            >
              <span
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--primary-border)]"
                style={{ backgroundColor: "var(--primary-soft)", color: LIME_TEXT }}
              >
                <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
              </span>
              <h3
                className="mt-5 text-[21px] font-semibold tracking-[-0.02em]"
                style={{ color: INK }}
              >
                {title}
              </h3>
              <p className="mt-2.5 max-w-[420px] text-[15px] leading-[1.6] text-neutral-600">
                {text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Technology() {
  const reduce = useReducedMotion();

  return (
    <section
      id="technology"
      className="relative overflow-hidden px-6 py-28 md:py-40"
      style={{ background: "linear-gradient(135deg, #f4f8ed 0%, #eef5e3 50%, #f6f8f4 100%)" }}
    >
      <div
        className="pointer-events-none absolute top-10 right-[15%] h-[400px] w-[400px] rounded-full blur-[120px] opacity-55"
        style={{ background: "radial-gradient(circle, rgba(198,242,107,0.65) 0%, transparent 72%)" }}
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-[1100px]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: SCROLL_EASE }}
        >
          <SectionTitle className="max-w-[720px]">
            Du sol à votre écran, en quelques minutes.
          </SectionTitle>
        </motion.div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {TECH.map(({ icon: Icon, title, text }, idx) => (
            <motion.div
              key={title}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.65, delay: idx * 0.1, ease: SCROLL_EASE }}
              className="glass-card rounded-[24px] p-7"
            >
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full shadow-[0_6px_18px_var(--primary-glow)]"
                style={{ backgroundColor: LIME }}
                aria-hidden
              >
                <Icon
                  className="h-5 w-5"
                  strokeWidth={1.8}
                  style={{ color: INK }}
                />
              </span>
              <h3
                className="mt-6 text-[20px] font-semibold tracking-[-0.02em]"
                style={{ color: INK }}
              >
                {title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-neutral-600">
                {text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="bg-white px-6 py-28 md:py-40">
      <div className="mx-auto grid max-w-[1100px] items-center gap-14 md:grid-cols-2">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: SCROLL_EASE }}
        >
          <SectionTitle>
            L'agriculture a toujours
            <br />
            été une affaire d'attention.
          </SectionTitle>
          <p className="mt-8 max-w-[460px] text-[16px] leading-[1.6] text-neutral-600">
            Nous avons créé AgriSmart pour rendre aux agriculteurs le temps et
            la certitude que procure la connaissance de leur terre. De meilleures
            données, des outils plus simples et des décisions fiables, saison
            après saison.
          </p>
        </motion.div>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.8, delay: 0.1, ease: SCROLL_EASE }}
          className="aspect-[4/5] w-full overflow-hidden rounded-[28px]"
          style={{ backgroundColor: "#6f7f45" }}
        >
          <Photo src={ABOUT_IMAGE} alt="Agriculteur travaillant dans son champ" />
        </motion.div>
      </div>
    </section>
  );
}

function FinalCta() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative isolate overflow-hidden px-6 py-32 text-center md:py-48"
      style={{ backgroundColor: "#5f7038" }}
    >
      <div className="absolute inset-0 -z-10">
        <Photo src={CTA_IMAGE} alt="" />
      </div>
      <div
        className="absolute inset-x-0 top-0 -z-10 h-1/2"
        style={{
          background: "linear-gradient(to bottom, #fff, rgba(255,255,255,0))",
        }}
      />
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.7, ease: SCROLL_EASE }}
      >
        <h2
          className="text-[clamp(2.4rem,6vw,4.6rem)] font-normal leading-[1.02] tracking-[-0.035em]"
          style={{ color: "#262626" }}
        >
          Rendez chaque champ plus intelligent.
        </h2>
        <div className="mt-10 flex justify-center">
          <PillButton to="/signup">Demander une démo</PillButton>
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white px-6 py-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 text-[13px] text-neutral-500 md:flex-row md:px-10">
        <Logo />
        <p>© {new Date().getFullYear()} AgriSmart. Tous droits réservés.</p>
      </div>
    </footer>
  );
}

export default function Landing() {
 
  useEffect(() => {
    const el = document.documentElement
    const prev = el.style.scrollBehavior
    el.style.scrollBehavior = "smooth"
    return () => {
      el.style.scrollBehavior = prev
    };
  }, []);

  return (
    <div
      className="bg-white antialiased"
      style={{
        fontFamily:
          "'Manrope','Inter',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif",
      }}
    >
      <Navbar />
      <main>
        <Hero />
        <Platform />
        <Solutions />
        <Technology />
        <About />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}