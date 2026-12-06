import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CloudRain, Droplets, Gauge } from "lucide-react";

const ITEMS = [
  {
    icon: Droplets,
    problem: "Arrosage à l'aveugle et gaspillage d'eau",
    solution: "Pilotage précis selon l'humidité mesurée à 20 cm.",
  },
  {
    icon: CloudRain,
    problem: "Pertes liées aux aléas météo imprévus",
    solution: "Alertes locales gel et averses 48 h à l'avance.",
  },
  {
    icon: Gauge,
    problem: "Données dispersées sur plusieurs outils",
    solution: "Une seule vue claire pour décider en quelques secondes.",
  },
];

export default function ProblemSolution() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Problèmes résolus"
      className="relative px-6 py-20 md:py-28"
      style={{ background: "linear-gradient(180deg, #f6f9f0 0%, #ffffff 100%)" }}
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
            De la contrainte à la maîtrise
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-semibold tracking-tight text-[#161616]">
            Moins d&apos;incertitude, plus de sérénité.
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {ITEMS.map(({ icon: Icon, problem, solution }, idx) => (
            <motion.article
              key={problem}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-[22px] p-6 flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary-soft)] text-[var(--primary-dark)] border border-[var(--primary-border)]">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Problème
                </p>
                <h3 className="mt-1 text-base font-semibold text-[#161616]">{problem}</h3>
              </div>

              <div className="mt-5 border-t border-black/8 pt-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--primary-dark)]">
                  <ArrowRight className="h-3.5 w-3.5" /> Solution AgriSmart
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{solution}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
