import { motion, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import farmerImg from "../../assets/famer.webp";

export default function Testimonial() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Témoignage d'un agriculteur"
      className="relative overflow-hidden px-6 py-24 md:py-32"
      style={{ background: "linear-gradient(180deg, #f6f9f0 0%, #ffffff 100%)" }}
    >
      <div className="mx-auto max-w-[1000px]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel grid items-center gap-8 rounded-[28px] p-7 md:grid-cols-[260px_1fr] md:p-10"
        >
          <div className="aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-[#6f7f45]">
            <img
              src={farmerImg}
              alt="Jean-Baptiste Moukala sur son exploitation à Mouila"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)] text-white">
              <Quote className="h-4 w-4" />
            </span>
            <blockquote className="mt-5 text-[18px] font-medium leading-relaxed text-[#161616] md:text-[21px]">
              &ldquo;Avant AgriSmart, nous irriguions au ressenti. Aujourd&apos;hui, nous économisons près d&apos;un tiers de notre eau sur le manioc et le maïs tout en sécurisant nos rendements.&rdquo;
            </blockquote>
            <div className="mt-6">
              <p className="text-base font-semibold text-[#161616]">Jean-Baptiste Moukala</p>
              <p className="text-sm text-[var(--primary-dark)] font-medium">
                Exploitation Agropastorale de Mouila · 12,5 ha
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
