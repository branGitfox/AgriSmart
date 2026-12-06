import { motion, useReducedMotion } from "framer-motion";

const STEPS = [
  {
    num: "01",
    title: "Délimitez vos parcelles",
    text: "Créez votre exploitation et tracez vos zones cultivées sur la carte en deux minutes.",
  },
  {
    num: "02",
    title: "Connectez vos capteurs",
    text: "Associez vos sondes d'humidité et stations météo pour recevoir les mesures en continu.",
  },
  {
    num: "03",
    title: "Agissez au bon moment",
    text: "Suivez nos recommandations claires pour irriguer, fertiliser et protéger vos récoltes.",
  },
];

export default function HowItWorks() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Comment ça marche"
      className="bg-white px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1100px]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary-dark)]">
            Comment ça marche
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-semibold tracking-tight text-[#161616]">
            Opérationnel en trois étapes.
          </h2>
        </motion.div>

        <div className="relative mt-16 grid gap-8 md:grid-cols-3">
          <div
            className="pointer-events-none absolute top-7 left-[16%] right-[16%] hidden h-[2px] bg-gradient-to-r from-[var(--primary)] via-[var(--primary-dark)]/40 to-[var(--primary)] md:block"
            aria-hidden
          />

          {STEPS.map((s, idx) => (
            <motion.div
              key={s.num}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center text-center"
            >
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)] text-base font-bold text-white shadow-[0_8px_24px_var(--primary-glow)] ring-4 ring-white kpi-num">
                {s.num}
              </span>
              <h3 className="mt-6 text-lg font-semibold text-[#161616]">{s.title}</h3>
              <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-neutral-600">
                {s.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
