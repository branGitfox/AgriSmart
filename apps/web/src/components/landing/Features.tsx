import { motion, useReducedMotion } from "framer-motion";
import { BellRing, Droplet, Map, Radio, ThermometerSun } from "lucide-react";

export default function Features() {
  const reduce = useReducedMotion();

  return (
    <section
      id="features"
      className="relative overflow-hidden px-6 py-24 md:py-32"
      style={{ background: "linear-gradient(135deg, #ffffff 0%, #f4f8ec 55%, #ffffff 100%)" }}
    >
      <div
        className="pointer-events-none absolute top-16 left-[8%] h-[360px] w-[360px] rounded-full blur-[110px] opacity-55"
        style={{ background: "radial-gradient(circle, rgba(198,242,107,0.55) 0%, transparent 72%)" }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-[1100px]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary-dark)]">
            Fonctionnalités clés
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-semibold tracking-tight text-[#161616]">
            Des outils conçus pour le terrain.
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-6">
          <motion.article
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-[24px] p-6 md:col-span-4 flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary)] text-white shadow-[0_6px_18px_var(--primary-glow)]">
                <Map className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-[#161616]">
                Cartographie satellite &amp; délimitation
              </h3>
              <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-neutral-600">
                Tracez vos parcelles directement sur vue satellite, calculez les surfaces automatiquement et suivez chaque zone.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2.5 rounded-2xl bg-white/60 p-3 border border-white/75 text-xs">
              <div className="rounded-xl bg-[var(--primary-soft)] p-2.5 font-semibold text-[var(--primary-dark)]">
                Parcelle A · 3,5 ha
              </div>
              <div className="rounded-xl bg-white/80 p-2.5 font-semibold text-[#161616]">
                Parcelle B · 2,0 ha
              </div>
              <div className="rounded-xl bg-white/80 p-2.5 font-semibold text-[#161616]">
                Parcelle C · 4,2 ha
              </div>
            </div>
          </motion.article>

          <motion.article
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-[24px] p-6 md:col-span-2 flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary-soft)] text-[var(--primary-dark)] border border-[var(--primary-border)]">
                <Droplet className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-[#161616]">Irrigation pilotée</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                Déclenchez ou reportez l&apos;arrosage selon l&apos;humidité réelle.
              </p>
            </div>
            <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-black/10">
              <div className="h-full w-[62%] rounded-full bg-[var(--primary)]" />
            </div>
          </motion.article>

          <motion.article
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-[24px] p-6 md:col-span-2"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary-soft)] text-[var(--primary-dark)] border border-[var(--primary-border)]">
              <Radio className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-[#161616]">Sondes LoRaWAN</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Remontées automatiques toutes les 15 minutes avec autonomie solaire.
            </p>
          </motion.article>

          <motion.article
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-[24px] p-6 md:col-span-2"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary-soft)] text-[var(--primary-dark)] border border-[var(--primary-border)]">
              <BellRing className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-[#161616]">Alertes critiques</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Soyez averti dès qu&apos;un seuil de stress hydrique ou de gel approche.
            </p>
          </motion.article>

          <motion.article
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-[24px] p-6 md:col-span-2"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary-soft)] text-[var(--primary-dark)] border border-[var(--primary-border)]">
              <ThermometerSun className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <h3 className="mt-5 text-lg font-semibold text-[#161616]">Météo hyperlocale</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Prévisions de pluie, vent et évapotranspiration adaptées à vos champs.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
