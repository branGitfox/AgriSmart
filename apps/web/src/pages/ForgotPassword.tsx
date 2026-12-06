import { useState } from "react"
import { Link } from "react-router"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import landscape from "../assets/landscape.png"
import { forgotPasswordSchema } from "../helpers/formSchemas"
import type { ForgotPasswordFormValues } from "../types/forms"

const INK = "#161616"

export default function ForgotPassword() {
  const [message, setMessage] = useState("")
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    defaultValues: { email: "" },
    resolver: yupResolver(forgotPasswordSchema),
  })

  const submitResetRequest = () => {
    setMessage("La réinitialisation n’est pas encore reliée au service d’authentification.")
  }

  return (
    <div
      className="min-h-[100svh] bg-white antialiased"
      style={{
        fontFamily: "'Manrope','Inter',ui-sans-serif,system-ui,sans-serif",
        color: INK,
      }}
    >
      <div className="h-[2px] w-full" style={{ backgroundColor: INK }} />
      <div className="grid min-h-[calc(100svh-2px)] lg:grid-cols-2">
        <div className="flex flex-col px-6 md:px-14">
          <header className="flex h-[64px] items-center justify-between">
            <Link to="/" aria-label="Accueil AgriSmart" className="flex h-full items-center">
              <img src="/logo-agrismart.png" alt="AgriSmart" className="block h-14 w-auto" />
            </Link>
            <Link
              to="/login"
              className="flex items-center gap-1.5 text-[13px] text-neutral-400 transition-colors hover:text-neutral-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              Retour à la connexion
            </Link>
          </header>

          <main className="flex flex-1 items-center justify-center py-16">
            <div className="w-full max-w-[400px]">
              <h1 className="text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.05] tracking-[-0.035em]">
                Mot de passe oublié ?
              </h1>
              <p className="mt-5 text-[15px] leading-[1.55] text-neutral-500">
                Indiquez l’adresse e-mail associée à votre compte pour recevoir les instructions de réinitialisation.
              </p>

              <form
                className="mt-9 space-y-5"
                noValidate
                onSubmit={handleSubmit(submitResetRequest)}
              >
                <div>
                  <label htmlFor="email" className="mb-2 block text-[13px] font-medium">
                    Adresse e-mail
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="vous@exploitation.com"
                    {...register("email", { onChange: () => setMessage("") })}
                    aria-invalid={!!errors.email}
                    className="h-12 w-full rounded-full border border-black/10 bg-white px-5 text-[14px] outline-none transition-colors placeholder:text-neutral-400 focus:border-[#1f4d36] focus-visible:ring-2 focus-visible:ring-[#c6f26b]"
                  />
                  {errors.email && <p role="alert" className="mt-1.5 pl-4 text-[12px] text-red-500">{errors.email.message}</p>}
                </div>

                {message && (
                  <p role="alert" className="rounded-2xl bg-amber-50 px-4 py-3 text-[13px] leading-relaxed text-amber-800">
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[14px] font-semibold shadow-[0_6px_16px_rgba(120,170,30,0.3)] transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: "var(--primary)", color: "var(--primary-ink)" }}
                >
                  Envoyer les instructions
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </form>

              <p className="mt-8 text-center text-[13px] text-neutral-400">
                Vous vous souvenez de votre mot de passe ?{" "}
                <Link to="/login" className="font-medium text-[#161616] underline underline-offset-4">
                  Se connecter
                </Link>
              </p>
            </div>
          </main>
        </div>

        <div className="hidden p-4 lg:block">
          <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-[#7a8b4a]">
            <img
              src={landscape}
              alt="Cultures agricoles à l’heure dorée"
              className="h-full w-full object-cover object-bottom"
            />
            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent px-10 pb-10 pt-24 text-[22px] leading-[1.25] tracking-[-0.02em] text-white">
              Une agriculture mieux maîtrisée.
              <br />
              De meilleures décisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
