import { useState } from "react"
import { Link, useLocation } from "react-router"
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react"
import { useForm, useWatch } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import landscape from "../assets/landscape.png"
import type { VerificationNavigationState } from "../types/auth"
import { otpSchema } from "../helpers/formSchemas"
import type { OtpFormValues } from "../types/forms"

const INK = "#161616"

export default function VerifyOtp() {
  const location = useLocation()
  const navigationState = location.state as VerificationNavigationState | null
  const email = navigationState?.email ?? ""
  const [message, setMessage] = useState("")
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<OtpFormValues>({
    defaultValues: { code: "" },
    resolver: yupResolver(otpSchema),
  })
  const codeValue = useWatch({ control, name: "code" })
  const code = Array.from({ length: 6 }, (_, index) => codeValue[index] ?? "")

  const updateCode = (index: number, digits: string) => {
    const next = [...code]
    if (!digits) next[index] = ""
    digits.split("").forEach((value, offset) => {
      if (index + offset < 6) next[index + offset] = value
    })
    setValue("code", next.join(""), { shouldDirty: true })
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
              to="/signup"
              className="flex items-center gap-1.5 text-[13px] text-neutral-400 transition-colors hover:text-neutral-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              Retour à l’inscription
            </Link>
          </header>

          <main className="flex flex-1 items-center justify-center py-16">
            <div className="w-full max-w-[400px]">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#f2f6ed] text-[#1f4d36]">
                <LockKeyhole className="h-6 w-6" aria-hidden />
              </span>
              <h1 className="mt-7 text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.05] tracking-[-0.035em]">
                Vérifiez votre adresse
              </h1>
              <p className="mt-5 text-[15px] leading-[1.55] text-neutral-500">
                Saisissez le code à 6 chiffres envoyé après votre inscription
                {email ? <> à <strong className="font-semibold text-neutral-700">{email}</strong></> : "."}
              </p>

              <form
                className="mt-9 space-y-5"
                noValidate
                onSubmit={handleSubmit(() => {
                  setMessage("La vérification du code n’est pas encore reliée au service d’authentification.")
                })}
              >
                <fieldset>
                  <legend className="mb-2 text-[13px] font-medium">
                    Code de vérification
                  </legend>
                  <div className="grid grid-cols-6 gap-2 sm:gap-3">
                    {code.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        autoComplete={index === 0 ? "one-time-code" : "off"}
                        maxLength={1}
                        aria-label={`Chiffre ${index + 1} sur 6`}
                        value={digit}
                        onChange={(event) => {
                          const entered = event.target.value.replace(/\D/g, "")
                          if (!entered) {
                            updateCode(index, "")
                            setMessage("")
                            return
                          }

                          const enteredDigits = entered.slice(0, 6 - index).split("")
                          updateCode(index, enteredDigits.join(""))
                          setMessage("")

                          const nextIndex = index + enteredDigits.length
                          if (nextIndex < 6) {
                            document.getElementById(`otp-${nextIndex}`)?.focus()
                          }
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "Backspace" && !digit && index > 0) {
                            event.preventDefault()
                            updateCode(index - 1, "")
                            setMessage("")
                            document.getElementById(`otp-${index - 1}`)?.focus()
                          }
                          if (event.key === "ArrowLeft" && index > 0) {
                            document.getElementById(`otp-${index - 1}`)?.focus()
                          }
                          if (event.key === "ArrowRight" && index < 5) {
                            document.getElementById(`otp-${index + 1}`)?.focus()
                          }
                        }}
                        onPaste={(event) => {
                          const pasted = event.clipboardData
                            .getData("text")
                            .replace(/\D/g, "")
                            .slice(0, 6 - index)
                          if (!pasted) return

                          event.preventDefault()
                          const pastedDigits = pasted.split("")
                          updateCode(index, pastedDigits.join(""))
                          setMessage("")

                          const nextIndex = index + pastedDigits.length
                          document.getElementById(`otp-${Math.min(nextIndex, 5)}`)?.focus()
                        }}
                        aria-invalid={!!errors.code}
                        className="h-14 min-w-0 rounded-2xl border border-black/10 bg-white text-center text-[24px] font-semibold text-[#161616] outline-none transition-all placeholder:text-neutral-300 focus:border-[#1f4d36] focus:ring-2 focus:ring-[#c6f26b] focus:ring-offset-2"
                      />
                    ))}
                  </div>
                  {errors.code && <p role="alert" className="mt-2 pl-1 text-[12px] text-red-500">{errors.code.message}</p>}
                </fieldset>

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
                  Vérifier le code
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </form>

              <button
                type="button"
                onClick={() => setMessage("L’envoi d’un nouveau code sera disponible lorsque le service d’authentification sera connecté.")}
                className="mt-6 w-full text-center text-[13px] text-neutral-500 underline underline-offset-4 transition-colors hover:text-neutral-800"
              >
                Renvoyer le code
              </button>

              <p className="mt-8 text-center text-[13px] text-neutral-400">
                Vous avez déjà un compte ?{" "}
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
