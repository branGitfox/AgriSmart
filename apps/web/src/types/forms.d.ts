import type { ReactNode } from 'react'
import type { FieldErrors, UseFormRegister, UseFormSetValue } from 'react-hook-form'

export interface LoginFormValues {
  email: string
  password: string
  remember: boolean
}

export interface LoginProps {
  onLogin?: (data: LoginFormValues) => Promise<void> | void
}

export interface SignupFormValues {
  orgName: string
  sector: string
  size: string
  firstName: string
  lastName: string
  email: string
  password: string
  country: string
  city: string
  plotCount: string
  plan: string
}

export type SignupFieldName = keyof SignupFormValues

export interface SignupStepProps {
  errors: FieldErrors<SignupFormValues>
  register: UseFormRegister<SignupFormValues>
}

export interface SignupFieldLabelProps {
  children: ReactNode
  htmlFor?: string
}

export interface SignupTextInputProps {
  id: SignupFieldName
  type?: string
  placeholder?: string
  register: UseFormRegister<SignupFormValues>
  error?: string
  autoFocus?: boolean
}

export interface SignupSelectInputProps {
  id: SignupFieldName
  register: UseFormRegister<SignupFormValues>
  options: string[]
  placeholder?: string
  error?: string
}

export interface OtpFormValues {
  code: string
}

export interface ForgotPasswordFormValues {
  email: string
}

export interface SettingsFormValues {
  name: string
  email: string
  phone: string
  emailAlerts: boolean
  criticalAlerts: boolean
  weeklyReport: boolean
}

export interface DemoRequestFormValues {
  name: string
  email: string
  size: string
}

export interface CreatePlotFormValues {
  name: string
  note: string
  soil: string
  area: string
  hum: string
  harvest: string
}

export interface TeamMemberFormValues {
  name: string
  role: string
  zone: string
}

export interface FarmInfoFormValues {
  name: string
  location: string
  type: string
  certification: string
  waterSource: string
  totalCapacityHa: string
}

export interface MapParcelFormValues {
  name: string
  soil: string
  tone: 'green' | 'red' | 'blue'
}

export interface ChatFormValues {
  message: string
}

export interface SignupStepPlanProps extends SignupStepProps {
  selected: string
  setValue: UseFormSetValue<SignupFormValues>
}
