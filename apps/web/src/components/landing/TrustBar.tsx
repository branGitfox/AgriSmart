import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const STATS = [
  { prefix: "+", value: 500, suffix: "", label: "parcelles suivies" },
  { prefix: "", value: 98, suffix: " %", label: "de précision" },
  { prefix: "−", value: 30, suffix: " %", label: "d'eau consommée" },
];

const PARTNERS = [
  "Coopérative Ngounié",
  "AgriGabon Labs",
  "Territoire Vert",
  "Semeurs Unis",
  "HydroTech Afrique",
];

function CountUp({ target, prefix, suffix }: { target: number; prefix: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!inView || reduce) {
      setVal(target);
      return;
    }
    const duration = 1100;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, target]);

  return (
    <span ref={ref} className="kpi-num">
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

export default function TrustBar() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Chiffres clés et partenaires"
      className="relative px-6 py-16 md:py-20"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f6f9f0 100%)" }}
    >
      <div className="mx-auto max-w-[1100px]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel rounded-[24px] p-8 md:p-10"
        >
          <div className="grid gap-8 text-center md:grid-cols-3 md:divide-x md:divide-black/10">
            {STATS.map((s) => (
              <div key={s.label} className="px-4">
                <p className="text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--primary-dark)]">
                  <CountUp target={s.value} prefix={s.prefix} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-sm font-medium text-neutral-600">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-black/8 pt-7">
            <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500">
              Ils font confiance à AgriSmart
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {PARTNERS.map((name) => (
                <span
                  key={name}
                  className="text-sm font-semibold tracking-tight text-neutral-500 grayscale opacity-75 transition-opacity duration-200 hover:opacity-100"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
