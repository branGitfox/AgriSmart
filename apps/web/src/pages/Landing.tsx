import { useEffect, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  CloudSun,
  Droplets,
  Lightbulb,
  LineChart,
  Radio,
  Sprout,
} from "lucide-react";
import irrigation from "../assets/irrigation.webp";
import farmer from "../assets/famer.webp";
import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import TrustBar from "../components/landing/TrustBar";
import ProblemSolution from "../components/landing/ProblemSolution";
import Features from "../components/landing/Features";
import HowItWorks from "../components/landing/HowItWorks";
import FinalCTA from "../components/landing/FinalCTA";
import Footer from "../components/landing/Footer";
import api from "../api/api";

const INK = "#161616";
const SCROLL_EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;

const SOLUTIONS = [
  {
    icon: Sprout,
    title: "Suivi des parcelles",
    text: "Suivez la santé et la croissance de chaque parcelle depuis une seule vue, claire et apaisante.",
  },
  {
    icon: Droplets,
    title: "Humidité du sol",
    text: "Sachez précisément quelle quantité d'eau retient chaque champ, à chaque profondeur.",
  },
  {
    icon: CloudSun,
    title: "Suivi météo",
    text: "Conditions locales et prévisions, mesurées au plus près de la culture.",
  },
  {
    
    icon: Lightbulb,
    title: "Conseils agronomiques",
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
    title: "Analyse des données",
    text: "Les mesures du terrain révèlent les tendances, alertes et actions utiles à chaque parcelle.",
  },
];

function SectionTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-[clamp(2rem,4.6vw,3.4rem)] font-semibold leading-[1.06] tracking-tight ${className}`}
      style={{ color: INK }}
    >
      {children}
    </h2>
  );
}

function Platform() {
  const reduce = useReducedMotion();

  return (
    <section id="platform" className="bg-white px-6 py-24 md:py-32">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.6, ease: SCROLL_EASE }}
        className="mx-auto max-w-[1100px] text-center"
      >
        <SectionTitle>
          Une seule plateforme
          <br />
          pour chaque champ cultivé.
        </SectionTitle>
        <p className="mx-auto mt-6 max-w-[60ch] text-[16px] leading-[1.6] text-neutral-600">
          AgriSmart réunit capteurs, météo et données satellites pour vous permettre de voir clairement vos parcelles, de comprendre ce qui a changé et d&apos;agir au bon moment.
        </p>
      </motion.div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 28, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.7, delay: 0.08, ease: SCROLL_EASE }}
        className="glass-panel mx-auto mt-14 max-w-[1280px] rounded-[32px] p-2.5"
      >
        <div className="aspect-[16/8] w-full overflow-hidden rounded-[24px] bg-[#8a9a5b]">
          <img
            src={irrigation}
            alt="Système d'irrigation dans un champ cultivé"
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover"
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
      className="relative overflow-hidden px-6 py-24 md:py-32"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f5f9ee 100%)" }}
    >
      <div className="relative z-10 mx-auto max-w-[1100px]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: SCROLL_EASE }}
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
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: SCROLL_EASE }}
              className="glass-card rounded-[24px] p-7"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--primary-border)] bg-[var(--primary-soft)] text-[var(--primary-dark)]">
                <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
              </span>
              <h3 className="mt-5 text-[21px] font-semibold tracking-tight text-[#161616]">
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
      className="relative overflow-hidden px-6 py-24 md:py-32"
      style={{ background: "linear-gradient(135deg, #f4f8ed 0%, #eef5e3 50%, #f6f8f4 100%)" }}
    >
      <div className="relative z-10 mx-auto max-w-[1100px]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: SCROLL_EASE }}
        >
          <SectionTitle className="max-w-[720px]">
            Du sol à votre écran, en quelques minutes.
          </SectionTitle>
        </motion.div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TECH.map(({ icon: Icon, title, text }, idx) => (
            <motion.div
              key={title}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: SCROLL_EASE }}
              className="glass-card rounded-[24px] p-7"
            >
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full shadow-[0_6px_18px_var(--primary-glow)]"
                style={{ backgroundColor: "var(--primary)" }}
                aria-hidden
              >
                <Icon className="h-5 w-5" strokeWidth={1.8} style={{ color: "var(--primary-ink)" }} />
              </span>
              <h3 className="mt-6 text-[20px] font-semibold tracking-tight text-[#161616]">
                {title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-neutral-600">{text}</p>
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
    <section id="about" className="bg-white px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-[1100px] items-center gap-14 md:grid-cols-2">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: SCROLL_EASE }}
        >
          <SectionTitle>
            L&apos;agriculture a toujours
            <br />
            été une affaire d&apos;attention.
          </SectionTitle>
          <p className="mt-6 max-w-[460px] text-[16px] leading-[1.6] text-neutral-600">
            Nous avons créé AgriSmart pour rendre aux agriculteurs le temps et la certitude que procure la connaissance de leur terre. De meilleures données, des outils plus simples et des décisions fiables, saison après saison.
          </p>
        </motion.div>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, delay: 0.08, ease: SCROLL_EASE }}
          className="aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-[#6f7f45]"
        >
          <img
            src={farmer}
            alt="Agriculteur travaillant dans son champ"
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default function Landing() {
  const checkHealth = async () => {
    try{
          await api.get('/').then((res) => {
            console.log(res.data)
          })    
    }catch(err){
      console.log(err)
    }
  }
  useEffect(() => {
    checkHealth()
  }, [])

  useEffect(() => {
    const el = document.documentElement;
    const prev = el.style.scrollBehavior;
    el.style.scrollBehavior = "smooth";
    return () => {
      el.style.scrollBehavior = prev;
    };
  }, []);

  return (
    <div className="bg-white antialiased">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <ProblemSolution />
        <Platform />
        <Solutions />
        <Features />
        <HowItWorks />
        <Technology />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
