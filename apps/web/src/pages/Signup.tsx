import { useState, type ReactNode } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link, useNavigate } from "react-router"
import {
  ArrowLeft,
  Eye,
  EyeOff,
  ChevronDown,
  CheckCircle2,
  ArrowRight,
  Loader2,
} from "lucide-react"
import landscape from "../assets/landscape.png"

const INK = "#161616"
const LIME = "#c6f26b"
const FOREST = "#1f4d36"
const EASE = [0.22, 1, 0.36, 1] as const

type FieldError = Record<string, string>

interface StepProps {
  errors: FieldError
  onChange: (key: string, value: string) => void
  values: Record<string, string>
}

const SECTORS = [
  "Maraîchage",
  "Céréales",
  "Élevage",
  "Arboriculture",
  "Cultures vivrières",
  "Agropastoralisme",
  "Autre",
]

const SIZES = ["Moins de 5 ha", "5 – 20 ha", "20 – 100 ha", "Plus de 100 ha"]

const COUNTRIES = [
  "Gabon",
  "Cameroun",
  "Congo",
  "Côte d'Ivoire",
  "Sénégal",
  "Mali",
  "Burkina Faso",
  "Autre",
]

const PLANS = [
  {
    id: "starter",
    label: "Starter",
    price: "Gratuit",
    desc: "Jusqu'à 3 parcelles, données quotidiennes.",
  },
  {
    id: "pro",
    label: "Pro",
    price: "9 900 FCFA / mois",
    desc: "Parcelles illimitées, temps réel, IA & recommandations.",
    recommended: true,
  },
  {
    id: "enterprise",
    label: "Entreprise",
    price: "Sur devis",
    desc: "Multi-org, API dédiée, account manager.",
  },
]

const inputClass =
  "h-12 w-full rounded-full border border-black/10 bg-white px-5 text-[14px] outline-none transition-colors placeholder:text-neutral-400 focus:border-black/30 focus-visible:ring-2 focus-visible:ring-[#c6f26b] disabled:opacity-50"

const inputErrorClass =
  "h-12 w-full rounded-full border border-red-400 bg-white px-5 text-[14px] outline-none transition-colors placeholder:text-neutral-400 focus:border-red-400 focus-visible:ring-2 focus-visible:ring-red-200"

function FieldLabel({ children, htmlFor }: { children: ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-[13px] font-medium" style={{ color: "#3a3a3a" }}>
      {children}
    </label>
  )
}

function FieldMsg({ msg }: { msg?: string }) {
  if (!msg) return null
  return <p className="mt-1.5 pl-4 text-[12px] text-red-500">{msg}</p>
}

function TextInput({
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  autoFocus,
}: {
  id: string
  type?: string
  placeholder?: string
  value: string
  onChange: (v: string) => void
  error?: string
  autoFocus?: boolean
}) {
  const [show, setShow] = useState(false)
  const isPass = type === "password"
  return (
    <div className="relative">
      <input
        id={id}
        type={isPass && show ? "text" : type}
        placeholder={placeholder}
        value={value}
        autoFocus={autoFocus}
        autoComplete="off"
        onChange={(e) => onChange(e.target.value)}
        className={error ? inputErrorClass : inputClass}
        style={{ color: INK }}
      />
      {isPass && (
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setShow((v) => !v)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      )}
    </div>
  )
}

function SelectInput({
  id,
  value,
  onChange,
  options,
  placeholder,
  error,
}: {
  id: string
  value: string
  onChange: (v: string) => void
  options: string[]
  placeholder?: string
  error?: string
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${error ? inputErrorClass : inputClass} appearance-none pr-10 ${value === "" ? "text-neutral-400" : ""}`}
        style={{ color: value === "" ? undefined : INK }}
      >
        {placeholder && (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        )}
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
    </div>
  )
}

function StepOrganisation({ values, onChange, errors }: StepProps) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <FieldLabel htmlFor="orgName">Nom de l'organisation</FieldLabel>
        <TextInput
          id="orgName"
          placeholder="Ex : Coopérative AgriMouila"
          value={values.orgName ?? ""}
          onChange={(v) => onChange("orgName", v)}
          error={errors.orgName}
          autoFocus
        />
        <FieldMsg msg={errors.orgName} />
      </div>
      <div>
        <FieldLabel htmlFor="sector">Secteur agricole</FieldLabel>
        <SelectInput
          id="sector"
          placeholder="Sélectionner un secteur"
          value={values.sector ?? ""}
          onChange={(v) => onChange("sector", v)}
          options={SECTORS}
          error={errors.sector}
        />
        <FieldMsg msg={errors.sector} />
      </div>
      <div>
        <FieldLabel htmlFor="size">Taille de l'exploitation</FieldLabel>
        <SelectInput
          id="size"
          placeholder="Superficie approximative"
          value={values.size ?? ""}
          onChange={(v) => onChange("size", v)}
          options={SIZES}
          error={errors.size}
        />
        <FieldMsg msg={errors.size} />
      </div>
    </div>
  )
}

function StepAccount({ values, onChange, errors }: StepProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <FieldLabel htmlFor="firstName">Prénom</FieldLabel>
          <TextInput
            id="firstName"
            placeholder="Jean"
            value={values.firstName ?? ""}
            onChange={(v) => onChange("firstName", v)}
            error={errors.firstName}
            autoFocus
          />
          <FieldMsg msg={errors.firstName} />
        </div>
        <div>
          <FieldLabel htmlFor="lastName">Nom</FieldLabel>
          <TextInput
            id="lastName"
            placeholder="Moukala"
            value={values.lastName ?? ""}
            onChange={(v) => onChange("lastName", v)}
            error={errors.lastName}
          />
          <FieldMsg msg={errors.lastName} />
        </div>
      </div>
      <div>
        <FieldLabel htmlFor="email">Adresse e-mail</FieldLabel>
        <TextInput
          id="email"
          type="email"
          placeholder="jean@agrimouila.ga"
          value={values.email ?? ""}
          onChange={(v) => onChange("email", v)}
          error={errors.email}
        />
        <FieldMsg msg={errors.email} />
      </div>
      <div>
        <FieldLabel htmlFor="password">Mot de passe</FieldLabel>
        <TextInput
          id="password"
          type="password"
          placeholder="8 caractères minimum"
          value={values.password ?? ""}
          onChange={(v) => onChange("password", v)}
          error={errors.password}
        />
        <FieldMsg msg={errors.password} />
      </div>
    </div>
  )
}

function StepLocation({ values, onChange, errors }: StepProps) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <FieldLabel htmlFor="country">Pays</FieldLabel>
        <SelectInput
          id="country"
          placeholder="Sélectionner un pays"
          value={values.country ?? ""}
          onChange={(v) => onChange("country", v)}
          options={COUNTRIES}
          error={errors.country}
        />
        <FieldMsg msg={errors.country} />
      </div>
      <div>
        <FieldLabel htmlFor="city">Ville / Région</FieldLabel>
        <TextInput
          id="city"
          placeholder="Ex : Mouila, Ngounié"
          value={values.city ?? ""}
          onChange={(v) => onChange("city", v)}
          error={errors.city}
          autoFocus
        />
        <FieldMsg msg={errors.city} />
      </div>
      <div>
        <FieldLabel htmlFor="plotCount">Nombre de parcelles estimé</FieldLabel>
        <TextInput
          id="plotCount"
          type="number"
          placeholder="Ex : 4"
          value={values.plotCount ?? ""}
          onChange={(v) => onChange("plotCount", v)}
          error={errors.plotCount}
        />
        <FieldMsg msg={errors.plotCount} />
      </div>
    </div>
  )
}

function StepPlan({ values, onChange }: StepProps) {
  const selected = values.plan ?? "pro"
  return (
    <div className="flex flex-col gap-3">
      {PLANS.map((plan) => {
        const active = selected === plan.id
        return (
          <button
            key={plan.id}
            type="button"
            onClick={() => onChange("plan", plan.id)}
            className={`relative w-full rounded-2xl border px-5 py-4 text-left transition-all duration-200 ${
              active
                ? "border-[#1f4d36] bg-[#f3faf3] shadow-[0_0_0_2px_rgba(31,77,54,0.10)]"
                : "border-black/10 bg-white hover:border-black/20"
            }`}
          >
            {plan.recommended && (
              <span
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                style={{ backgroundColor: LIME, color: INK }}
              >
                Recommandé
              </span>
            )}
            <div className="flex items-center gap-3">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                  active ? "border-[#1f4d36]" : "border-black/20"
                }`}
              >
                {active && (
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: FOREST }} />
                )}
              </span>
              <div>
                <p className="text-[14px] font-semibold" style={{ color: INK }}>
                  {plan.label}
                  <span className="ml-2 text-[13px] font-normal" style={{ color: FOREST }}>
                    — {plan.price}
                  </span>
                </p>
                <p className="text-[12px] text-neutral-400">{plan.desc}</p>
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}

const STEPS = [
  { label: "Organisation" },
  { label: "Compte" },
  { label: "Localisation" },
  { label: "Offre" },
]

const STEP_TITLES = [
  "Votre organisation",
  "Créez votre compte",
  "Où êtes-vous situé ?",
  "Choisissez votre offre",
]

const STEP_SUBTITLES = [
  "Dites-nous en un peu plus sur votre exploitation.",
  "Ces informations serviront à sécuriser votre accès.",
  "Pour personnaliser vos données météo et sol.",
  "Commencez gratuitement, upgradez à tout moment.",
]

function validateStep(step: number, values: Record<string, string>): FieldError {
  const e: FieldError = {}
  if (step === 0) {
    if (!values.orgName?.trim()) e.orgName = "Ce champ est requis"
    if (!values.sector) e.sector = "Sélectionnez un secteur"
    if (!values.size) e.size = "Sélectionnez une taille"
  }
  if (step === 1) {
    if (!values.firstName?.trim()) e.firstName = "Requis"
    if (!values.lastName?.trim()) e.lastName = "Requis"
    if (!values.email?.includes("@")) e.email = "Adresse e-mail invalide"
    if ((values.password ?? "").length < 8) e.password = "8 caractères minimum"
  }
  if (step === 2) {
    if (!values.country) e.country = "Sélectionnez un pays"
    if (!values.city?.trim()) e.city = "Ce champ est requis"
  }
  return e
}

export default function Signup() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [values, setValues] = useState<Record<string, string>>({ plan: "pro" })
  const [errors, setErrors] = useState<FieldError>({})
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const isLast = step === STEPS.length - 1

  function handleChange(key: string, value: string) {
    setValues((v) => ({ ...v, [key]: value }))
    setErrors((e) => ({ ...e, [key]: "" }))
  }

  function goNext() {
    const errs = validateStep(step, values)
    if (Object.keys(errs).length) { setErrors(errs); return }
    if (isLast) {
      setLoading(true)
      setTimeout(() => { setLoading(false); setDone(true) }, 1200)
      return
    }
    setDirection(1)
    setStep((s) => s + 1)
    setErrors({})
  }

  function goBack() {
    if (step === 0) { navigate("/"); return }
    setDirection(-1)
    setStep((s) => s - 1)
    setErrors({})
  }

  const stepProps: StepProps = { values, onChange: handleChange, errors }

  const variants = {
    enter:  (d: number) => ({ x: d > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:   (d: number) => ({ x: d > 0 ? -40 : 40, opacity: 0 }),
  }

  return (
    <div
      className="min-h-[100svh] bg-white antialiased"
      style={{ fontFamily: "'Manrope','Inter',ui-sans-serif,system-ui,sans-serif", color: INK }}
    >
      <div className="h-[2px] w-full" style={{ backgroundColor: INK }} />

      <div className="grid min-h-[calc(100svh-2px)] lg:grid-cols-2">

        <div className="flex flex-col px-6 md:px-14">
          <header className="flex h-[64px] items-center justify-between">
            <a href="/" aria-label="Accueil AgriSmart" className="flex h-full items-center">
              <img src="/logo-agrismart.png" alt="AgriSmart" className="block h-14 w-auto" />
            </a>
            <button
              type="button"
              onClick={goBack}
              className="flex items-center gap-1.5 text-[13px] text-neutral-400 transition-colors hover:text-neutral-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              {step === 0 ? "Retour à l'accueil" : "Précédent"}
            </button>
          </header>

          <main className="flex flex-1 flex-col justify-center py-10">
            {done ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="mx-auto w-full max-w-[420px] text-center"
              >
                <span
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
                  style={{ backgroundColor: LIME }}
                >
                  <CheckCircle2 className="h-8 w-8" style={{ color: FOREST }} strokeWidth={2} />
                </span>
                <h2 className="mt-7 text-[26px] font-semibold tracking-tight" style={{ color: "#262626" }}>
                  Votre compte est créé !
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-neutral-400">
                  Bienvenue sur AgriSmart. Votre espace est prêt — commencez à configurer vos parcelles.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/admin")}
                  className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[14px] font-semibold shadow-[0_6px_16px_rgba(120,170,30,0.30)] transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: LIME, color: INK }}
                >
                  Accéder au tableau de bord
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                </button>
              </motion.div>
            ) : (
              <div className="mx-auto w-full max-w-[420px]">

                <div className="mb-10">
                  <div className="flex items-center">
                    {STEPS.map((s, i) => (
                      <div key={s.label} className="flex flex-1 items-center">
                        <div className="flex flex-col items-center">
                          <span
                            className={`flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-semibold transition-all duration-300 ${
                              i < step
                                ? "text-white"
                                : i === step
                                ? "text-white"
                                : "text-neutral-400"
                            }`}
                            style={{
                              backgroundColor:
                                i < step ? FOREST : i === step ? LIME : "#f0f0f0",
                              color: i < step ? "white" : i === step ? INK : undefined,
                            }}
                          >
                            {i < step ? (
                              <CheckCircle2 className="h-4 w-4" strokeWidth={2.5} />
                            ) : (
                              i + 1
                            )}
                          </span>
                          <span
                            className={`mt-1.5 text-[11px] font-medium whitespace-nowrap transition-colors duration-300 ${
                              i === step ? "text-neutral-700" : "text-neutral-400"
                            }`}
                          >
                            {s.label}
                          </span>
                        </div>
                        {i < STEPS.length - 1 && (
                          <div
                            className="mx-2 mb-5 h-[2px] flex-1 rounded-full transition-all duration-500"
                            style={{ backgroundColor: i < step ? FOREST : "#e8e8e8" }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={step}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.26, ease: EASE }}
                  >
                    <h1
                      className="text-[clamp(1.9rem,3.8vw,2.6rem)] font-normal leading-[1.08] tracking-[-0.03em]"
                      style={{ color: "#262626" }}
                    >
                      {STEP_TITLES[step]}
                    </h1>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-neutral-400">
                      {STEP_SUBTITLES[step]}
                    </p>

                    <div className="mt-8">
                      {step === 0 && <StepOrganisation {...stepProps} />}
                      {step === 1 && <StepAccount {...stepProps} />}
                      {step === 2 && <StepLocation {...stepProps} />}
                      {step === 3 && <StepPlan {...stepProps} />}
                    </div>

                    <button
                      type="button"
                      onClick={goNext}
                      disabled={loading}
                      className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[14px] font-semibold shadow-[0_6px_16px_rgba(120,170,30,0.30)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(120,170,30,0.38)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                      style={{ backgroundColor: LIME, color: INK }}
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                          Création en cours…
                        </>
                      ) : isLast ? (
                        <>
                          Créer mon compte
                          <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                        </>
                      ) : (
                        <>
                          Continuer
                          <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                        </>
                      )}
                    </button>
                  </motion.div>
                </AnimatePresence>

                <p className="mt-7 text-center text-[13px] text-neutral-400">
                  Déjà un compte ?{" "}
                  <Link
                    to="/login"
                    className="font-medium underline underline-offset-4 transition-opacity hover:opacity-60"
                    style={{ color: INK }}
                  >
                    Se connecter
                  </Link>
                </p>
              </div>
            )}
          </main>
        </div>

        <div className="hidden p-4 lg:block">
          <div
            className="relative h-full w-full overflow-hidden rounded-[28px]"
            style={{ backgroundColor: "#7a8b4a" }}
          >
            <img
              src={landscape}
              alt="Rangs de cultures s'étendant vers une ligne d'arbres à l'heure dorée"
              decoding="async"
              draggable={false}
              className="h-full w-full object-cover object-bottom"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1/3"
              style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.55), rgba(255,255,255,0))" }}
            />
            <p
              className="absolute inset-x-0 bottom-0 px-10 pb-10 pt-24 text-[22px] font-normal leading-[1.25] tracking-[-0.02em] text-white"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0))" }}
            >
              Une agriculture plus intelligente.
              <br />
              De meilleures décisions.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}
