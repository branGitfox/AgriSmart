import { useState, type FormEvent } from "react";
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import landscape from "../assets/landscape.png";

const INK = "#161616";
const LIME = "#c6f26b";


export default function Login({
  onLogin,
}: {
  onLogin?: (data: {
    email: string;
    password: string;
    remember: boolean;
  }) => Promise<void> | void;
}) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [remember, setRemember] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)

    if (!email.trim() || !password) {
      setError("Veuillez renseigner votre adresse e-mail et votre mot de passe.")
      return;
    }

    try {
      setLoading(true);
      await onLogin?.({ email: email.trim(), password, remember })
    } catch {
      setError("Adresse e-mail ou mot de passe incorrect.")
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "h-12 w-full rounded-full border border-black/10 bg-white px-5 text-[14px] outline-none transition-colors placeholder:text-neutral-400 focus:border-black/40 focus-visible:ring-2 focus-visible:ring-[#c6f26b]";

  return (
    <div
      className="min-h-[100svh] bg-white antialiased"
      style={{
        fontFamily:
          "'Manrope','Inter',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif",
        color: INK,
      }}
    >

      <div className="h-[2px] w-full" style={{ backgroundColor: INK }} />

      <div className="grid min-h-[calc(100svh-2px)] lg:grid-cols-2">
      
        <div className="flex flex-col px-6 md:px-16">
          <header className="flex h-[56px] items-center justify-between">
            <a href="/" aria-label="Accueil AgriSmart" className="flex h-full items-center">
              <img
                src="/logo-agrismart.png"
                alt="AgriSmart"
                className="block h-15 w-auto"
              />
            </a>
            <a
              href="/"
              className="flex items-center gap-1.5 text-[13px] leading-none transition-opacity hover:opacity-60"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              Retour à l'accueil
            </a>
          </header>

          <main className="flex flex-1 items-center justify-center py-16">
            <div className="w-full max-w-[400px]">
              <h1
                className="text-[clamp(2.2rem,4.4vw,3.4rem)] font-normal leading-[1.05] tracking-[-0.035em]"
                style={{ color: "#262626" }}
              >
                Content de
                <br />
                vous revoir.
              </h1>
              <p className="mt-5 text-[15px] leading-[1.55] text-neutral-400">
                Connectez-vous pour suivre vos parcelles, l'humidité de vos sols
                et vos recommandations.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-5">
                <div>
                  <label htmlFor="email" className="mb-2 block text-[13px] font-medium">
                    Adresse e-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="vous@exploitation.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={!!error}
                    className={inputClass}
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="password" className="text-[13px] font-medium">
                      Mot de passe
                    </label>
                    <a
                      href="/mot-de-passe-oublie"
                      className="text-[13px] text-neutral-400 transition-colors hover:text-neutral-800"
                    >
                      Mot de passe oublié ?
                    </a>
                  </div>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      aria-invalid={!!error}
                      className={`${inputClass} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={
                        showPassword
                          ? "Masquer le mot de passe"
                          : "Afficher le mot de passe"
                      }
                      aria-pressed={showPassword}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 transition-colors hover:text-neutral-800"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-neutral-500">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 rounded border-black/20 accent-[#1f4d36]"
                  />
                  Rester connecté
                </label>

                {error && (
                  <p
                    role="alert"
                    className="rounded-2xl bg-red-50 px-4 py-3 text-[13px] text-red-700"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[14px] font-medium shadow-[0_6px_16px_rgba(120,170,30,0.30)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                  style={{ backgroundColor: LIME, color: INK }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                      Connexion…
                    </>
                  ) : (
                    "Se connecter"
                  )}
                </button>
              </form>

              <p className="mt-8 text-center text-[13px] text-neutral-400">
                Pas encore de compte ?{" "}
                <a
                  href="/#top"
                  className="font-medium underline underline-offset-4 transition-opacity hover:opacity-60"
                  style={{ color: INK }}
                >
                  Demander une démo
                </a>
              </p>
            </div>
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
              style={{
                background:
                  "linear-gradient(to bottom, rgba(255,255,255,0.55), rgba(255,255,255,0))",
              }}
            />
            <p
              className="absolute inset-x-0 bottom-0 px-10 pb-10 pt-24 text-[22px] font-normal leading-[1.25] tracking-[-0.02em] text-white"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0))",
              }}
            >
              Une agriculture plus intelligente.
              <br />
              De meilleures décisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}