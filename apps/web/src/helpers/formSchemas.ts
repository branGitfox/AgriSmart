import * as yup from 'yup'
import type {
  ChatFormValues,
  CreatePlotFormValues,
  DemoRequestFormValues,
  FarmInfoFormValues,
  ForgotPasswordFormValues,
  LoginFormValues,
  MapParcelFormValues,
  OtpFormValues,
  SettingsFormValues,
  SignupFormValues,
  TeamMemberFormValues,
} from '../types/forms'

export const loginSchema: yup.ObjectSchema<LoginFormValues> = yup.object({
  email: yup.string().trim().email('Adresse e-mail invalide').required('Adresse e-mail requise'),
  password: yup.string().required('Mot de passe requis'),
  remember: yup.boolean().required(),
})

export const signupSchema: yup.ObjectSchema<SignupFormValues> = yup.object({
  orgName: yup.string().default('').when('$step', {
    is: 0,
    then: (schema) => schema.trim().required('Ce champ est requis'),
  }),
  sector: yup.string().default('').when('$step', {
    is: 0,
    then: (schema) => schema.required('Sélectionnez un secteur'),
  }),
  size: yup.string().default('').when('$step', {
    is: 0,
    then: (schema) => schema.required('Sélectionnez une taille'),
  }),
  firstName: yup.string().default('').when('$step', {
    is: 1,
    then: (schema) => schema.trim().required('Le prénom est requis'),
  }),
  lastName: yup.string().default('').when('$step', {
    is: 1,
    then: (schema) => schema.trim().required('Le nom est requis'),
  }),
  email: yup.string().default('').when('$step', {
    is: 1,
    then: (schema) => schema.trim().email('Adresse e-mail invalide').required('Adresse e-mail requise'),
  }),
  password: yup.string().default('').when('$step', {
    is: 1,
    then: (schema) => schema.min(8, '8 caractères minimum').required('Mot de passe requis'),
  }),
  country: yup.string().default('').when('$step', {
    is: 2,
    then: (schema) => schema.required('Sélectionnez un pays'),
  }),
  city: yup.string().default('').when('$step', {
    is: 2,
    then: (schema) => schema.trim().required('Ce champ est requis'),
  }),
  plotCount: yup.string().default('').test(
    'plot-count',
    'Le nombre de parcelles doit être positif',
    (value) => !value || Number(value) > 0
  ),
  plan: yup.string().default('pro').when('$step', {
    is: 3,
    then: (schema) => schema.required('Sélectionnez une offre'),
  }),
})

export const otpSchema: yup.ObjectSchema<OtpFormValues> = yup.object({
  code: yup.string().length(6, 'Saisissez les 6 chiffres du code reçu').required('Code de vérification requis'),
})

export const forgotPasswordSchema: yup.ObjectSchema<ForgotPasswordFormValues> = yup.object({
  email: yup.string().trim().email('Adresse e-mail invalide').required('Adresse e-mail requise'),
})

export const settingsSchema: yup.ObjectSchema<SettingsFormValues> = yup.object({
  name: yup.string().trim().required('Le nom est requis'),
  email: yup.string().trim().email('Adresse e-mail invalide').required('Adresse e-mail requise'),
  phone: yup.string().trim().required('Le téléphone est requis'),
  emailAlerts: yup.boolean().required(),
  criticalAlerts: yup.boolean().required(),
  weeklyReport: yup.boolean().required(),
})

export const demoRequestSchema: yup.ObjectSchema<DemoRequestFormValues> = yup.object({
  name: yup.string().trim().required('Le nom est requis'),
  email: yup.string().trim().email('Adresse e-mail invalide').required('Adresse e-mail requise'),
  size: yup.string().required('Sélectionnez la taille de l’exploitation'),
})

export const createPlotSchema: yup.ObjectSchema<CreatePlotFormValues> = yup.object({
  name: yup.string().trim().required('La culture principale est requise'),
  note: yup.string().default(''),
  soil: yup.string().required('Sélectionnez un type de sol'),
  area: yup.string().test('positive-area', 'La surface doit être positive', (value) => {
    if (!value) return true
    const area = Number(value.replace(',', '.'))
    return Number.isFinite(area) && area > 0
  }).required('La surface est requise'),
  hum: yup.string().test('humidity-range', 'L’humidité doit être comprise entre 5 et 95 %', (value) => {
    if (!value) return true
    const humidity = Number(value)
    return Number.isFinite(humidity) && humidity >= 5 && humidity <= 95
  }).required('L’humidité est requise'),
  harvest: yup.string().default(''),
})

export const teamMemberSchema: yup.ObjectSchema<TeamMemberFormValues> = yup.object({
  name: yup.string().trim().required('Le nom est requis'),
  role: yup.string().trim().required('Le rôle est requis'),
  zone: yup.string().default(''),
})

export const farmInfoSchema: yup.ObjectSchema<FarmInfoFormValues> = yup.object({
  name: yup.string().trim().required('Le nom de l’exploitation est requis'),
  location: yup.string().trim().required('La localisation est requise'),
  type: yup.string().trim().required('L’orientation culturale est requise'),
  certification: yup.string().trim().required('La certification est requise'),
  waterSource: yup.string().trim().required('La source d’irrigation est requise'),
  totalCapacityHa: yup.string().trim().required('La capacité est requise'),
})

export const mapParcelSchema: yup.ObjectSchema<MapParcelFormValues> = yup.object({
  name: yup.string().trim().required('La culture est requise'),
  soil: yup.string().required('Sélectionnez un type de sol'),
  tone: yup.mixed<MapParcelFormValues['tone']>().oneOf(['green', 'red', 'blue']).required(),
})

export const chatSchema: yup.ObjectSchema<ChatFormValues> = yup.object({
  message: yup.string().trim().required(),
})
