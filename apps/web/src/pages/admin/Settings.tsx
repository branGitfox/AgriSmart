import { useState } from 'react'
import {
  Bell,
  Check,
  LockKeyhole,
  Save,
  UserRound,
} from 'lucide-react'
import { Link } from 'react-router'
import { useForm, useWatch } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { CARD } from '../../components/ui/agriShared'
import { Toggle } from '../../components/ui/UiPrimitives'
import { settingsSchema } from '../../helpers/formSchemas'
import type { SettingsFormValues } from '../../types/forms'

const inputClass =
  'h-11 w-full rounded-xl border border-black/10 bg-white/70 px-3.5 text-[13px] text-[#161616] outline-none transition-colors placeholder:text-neutral-400 focus:border-[var(--primary-border)] focus:ring-2 focus:ring-[var(--primary-soft)]'

export default function SettingsPage() {
  const [saved, setSaved] = useState(false)
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<SettingsFormValues>({
    defaultValues: {
      name: 'Ravomanana B.F',
      email: 'ravomanana@agrismart.ga',
      phone: '+241 06 00 00 00',
      emailAlerts: true,
      criticalAlerts: true,
      weeklyReport: false,
    },
    resolver: yupResolver(settingsSchema),
  })
  const emailAlerts = useWatch({ control, name: 'emailAlerts' })
  const criticalAlerts = useWatch({ control, name: 'criticalAlerts' })
  const weeklyReport = useWatch({ control, name: 'weeklyReport' })

  const saveSettings = () => {
    setSaved(true)
    window.setTimeout(() => setSaved(false), 3000)
  }

  return (
    <main className="px-4 pb-10 pt-5 md:px-6 md:pt-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-[#161616] md:text-[28px]">Paramètres</h1>
        <p className="mt-1 text-sm text-[#4b5563]">
          Gérez les informations du compte et les préférences de votre exploitation.
        </p>
      </div>

      <form
        className="mx-auto flex max-w-[920px] flex-col gap-4"
        noValidate
        onSubmit={handleSubmit(saveSettings)}
      >
        <section className={`${CARD} p-5 md:p-6`}>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary-text)]">
              <UserRound size={18} />
            </span>
            <div>
              <h2 className="text-base font-semibold text-[#161616]">Profil du compte</h2>
              <p className="text-xs text-[#6b7280]">Informations de contact de l’exploitation</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#374151]">
              Nom et prénom
              <input {...register('name')} className={inputClass} aria-invalid={!!errors.name} />
              {errors.name && <span role="alert" className="text-[11px] font-normal text-red-600">{errors.name.message}</span>}
            </label>
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#374151]">
              Adresse e-mail
              <input
                type="email"
                {...register('email')}
                aria-invalid={!!errors.email}
                className={inputClass}
              />
              {errors.email && <span role="alert" className="text-[11px] font-normal text-red-600">{errors.email.message}</span>}
            </label>
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#374151]">
              Téléphone
              <input
                type="tel"
                {...register('phone')}
                aria-invalid={!!errors.phone}
                className={inputClass}
              />
              {errors.phone && <span role="alert" className="text-[11px] font-normal text-red-600">{errors.phone.message}</span>}
            </label>
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-[#374151]">
              Exploitation
              <input value="Exploitation de Mouila" readOnly className={`${inputClass} text-[#6b7280]`} />
            </label>
          </div>
        </section>

        <section className={`${CARD} p-5 md:p-6`}>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary-text)]">
              <Bell size={18} />
            </span>
            <div>
              <h2 className="text-base font-semibold text-[#161616]">Notifications</h2>
              <p className="text-xs text-[#6b7280]">Choisissez les informations à recevoir</p>
            </div>
          </div>
          <div className="divide-y divide-black/[0.06]">
            <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
              <div>
                <p className="text-sm font-semibold text-[#161616]">Alertes par e-mail</p>
                <p className="mt-0.5 text-xs text-[#6b7280]">Recevoir les alertes et mises à jour importantes</p>
              </div>
              <Toggle
                on={emailAlerts}
                onChange={(value) => setValue('emailAlerts', value, { shouldDirty: true })}
                label="Alertes par e-mail"
              />
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="text-sm font-semibold text-[#161616]">Alertes critiques</p>
                <p className="mt-0.5 text-xs text-[#6b7280]">Être prévenu immédiatement en cas de risque élevé</p>
              </div>
              <Toggle
                on={criticalAlerts}
                onChange={(value) => setValue('criticalAlerts', value, { shouldDirty: true })}
                label="Alertes critiques"
              />
            </div>
            <div className="flex items-center justify-between gap-4 py-3 last:pb-0">
              <div>
                <p className="text-sm font-semibold text-[#161616]">Bilan hebdomadaire</p>
                <p className="mt-0.5 text-xs text-[#6b7280]">Recevoir un résumé des mesures chaque semaine</p>
              </div>
              <Toggle
                on={weeklyReport}
                onChange={(value) => setValue('weeklyReport', value, { shouldDirty: true })}
                label="Bilan hebdomadaire"
              />
            </div>
          </div>
        </section>

        <section className={`${CARD} p-5 md:p-6`}>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary-text)]">
              <LockKeyhole size={18} />
            </span>
            <div>
              <h2 className="text-base font-semibold text-[#161616]">Sécurité du compte</h2>
              <p className="text-xs text-[#6b7280]">Protégez l’accès à votre espace AgriSmart</p>
            </div>
          </div>
          <p className="text-[13px] leading-relaxed text-[#4b5563]">
            Pour modifier votre mot de passe, utilisez la page de réinitialisation sécurisée.
          </p>
          <Link
            to="/mot-de-passe-oublie"
            className="mt-3 inline-flex text-xs font-semibold text-[var(--primary-text)] underline underline-offset-4"
          >
            Réinitialiser le mot de passe
          </Link>
        </section>

        <div className="flex flex-wrap items-center justify-end gap-3">
          {saved && (
            <span role="status" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary-text)]">
              <Check size={14} /> Préférences enregistrées pour cette session
            </span>
          )}
          <button
            type="submit"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-[13px] font-semibold text-white shadow-[0_8px_24px_var(--primary-glow)] transition-colors hover:bg-[var(--primary-hover)]"
          >
            <Save size={15} />
            Enregistrer les modifications
          </button>
        </div>
      </form>
    </main>
  )
}
