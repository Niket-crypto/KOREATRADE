export type NavLink = {
  href: string
  label: string
}

export type Car = {
  id: string
  name: string
  price: string
  year: number
  mileage: string
  engine: string
  fuel: string
  badge?: string
  images: readonly string[]
}

export type BenefitIcon = "percent" | "gauge" | "shield" | "sparkles"

export type Benefit = {
  id: string
  accent: string
  title: string
  description: string
  icon: BenefitIcon
}

export type WorkStage = {
  number: string
  title: string
  paragraphs: readonly string[]
}

export type Review = {
  id: string
  author: string
  date: string
  rating: number
  car?: string
  text: string
}

export type LeadPayload = {
  name: string
  phone: string
  source: string
  carModel?: string
  comment?: string
}

export type LeadModalState = {
  isOpen: boolean
  source: string
  carModel?: string
}