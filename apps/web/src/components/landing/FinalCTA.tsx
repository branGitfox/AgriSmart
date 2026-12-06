import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import ctaField from "../../assets/cta-field.webp";
import { demoRequestSchema } from "../../helpers/formSchemas";
import type { DemoRequestFormValues } from "../../types/forms";

const FARM_SIZES = ["Moins de 5 ha", "5 – 20 ha", "20 – 100 ha", "Plus de 100 ha"];

export default function FinalCTA() {
  const reduce = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<DemoRequestFormValues | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DemoRequestFormValues>({
    defaultValues: { name: "", email: "", size: "5 – 20 ha" },
    resolver: yupResolver(demoRequestSchema),
  });

  const submitRequest = (data: DemoRequestFormValues) => {
    setSubmittedRequest(data);
    setSubmitted(true);
  };

  return (
    <section
      id="demo"
      className="relative isolate overflow-hidden px-6 py-28 md:py-40"
      style={{ backgroundColor: "#5f7038" }}
    >
      <div className="absolute inset-0 -z-10">
        <img
          src={ctaField}
          alt=""
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>
      <div
        className="absolute inset-x-0 top-0 -z-10 h-1/2"
        style={{
          background: "linear-gradient(to bottom, #ffffff, rgba(255,255,255,0))",
        }}
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: "linear-gradient(to top, rgba(20,38,24,0.68) 0%, rgba(20,38,24,0.28) 55%, rgba(255,255,255,0) 100%)",
        }}
      />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto grid max-w-[1100px] items-center gap-12 lg:grid-cols-2"
      >
        <div className="text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            Passez à l&apos;action
          </p>
          <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.06] tracking-tight">
            Rendez chaque champ plus productif.
          </h2>
          <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-white/90">
            Planifiez une démonstration personnalisée avec notre équipe agronome et découvrez AgriSmart sur vos propres parcelles.
          </p>
        </div>

        <div className="rounded-[24px] border border-white/25 bg-[#12261a]/55 p-6 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.25)] md:p-8">
          {submitted ? (
            <div className="py-8 text-center text-white">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary)] text-white">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-xl font-semibold">Demande enregistrée</h3>
              <p className="mt-2 text-sm text-white/80">
                Merci {submittedRequest?.name}. Un conseiller vous contactera sous 24 h à l&apos;adresse {submittedRequest?.email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setSubmittedRequest(null);
                  reset();
                }}
                className="mt-5 text-xs font-semibold text-[var(--accent)] underline cursor-pointer"
              >
                Envoyer une autre demande
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(submitRequest)} noValidate className="flex flex-col gap-4">
              <div>
                <label htmlFor="demo-name" className="mb-1.5 block text-xs font-semibold text-white/90">
                  Nom complet
                </label>
                <input
                  id="demo-name"
                  type="text"
                  {...register("name")}
                  aria-invalid={!!errors.name}
                  placeholder="Ex : Jean Moukala"
                  className="h-11 w-full rounded-xl border border-white/25 bg-white/15 px-4 text-sm text-white placeholder:text-white/55 outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/40"
                />
                {errors.name && <p role="alert" className="mt-1 text-xs text-red-100">{errors.name.message}</p>}
              </div>

              <div>
                <label htmlFor="demo-email" className="mb-1.5 block text-xs font-semibold text-white/90">
                  Adresse e-mail
                </label>
                <input
                  id="demo-email"
                  type="email"
                  {...register("email")}
                  aria-invalid={!!errors.email}
                  placeholder="vous@exploitation.com"
                  className="h-11 w-full rounded-xl border border-white/25 bg-white/15 px-4 text-sm text-white placeholder:text-white/55 outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/40"
                />
                {errors.email && <p role="alert" className="mt-1 text-xs text-red-100">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="demo-size" className="mb-1.5 block text-xs font-semibold text-white/90">
                  Taille d&apos;exploitation
                </label>
                <select
                  id="demo-size"
                  {...register("size")}
                  aria-invalid={!!errors.size}
                  className="h-11 w-full rounded-xl border border-white/25 bg-white/15 px-4 text-sm text-white outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/40"
                >
                  {FARM_SIZES.map((s) => (
                    <option key={s} value={s} className="text-[#161616]">
                      {s}
                    </option>
                  ))}
                </select>
                {errors.size && <p role="alert" className="mt-1 text-xs text-red-100">{errors.size.message}</p>}
              </div>

              <button
                type="submit"
                className="btn-primary-glass mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold cursor-pointer"
              >
                <span>Demander une démo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
