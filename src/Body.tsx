import { useState } from "react"
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  Gauge,
  Percent,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import { CARS, KOREA_BENEFITS, WORK_STAGES } from "./data"
import { CarCard } from "./HeaderHero"
import { Reveal } from "./Reveal"
import type { BenefitIcon } from "./types"

type LeadTriggerProps = {
  onOpenLead: (source: string, carModel?: string) => void
}

// ============================================================================
// 1. КАТАЛОГ «БЕСТСЕЛЕРИ»
// ============================================================================

export function Catalog({ onOpenLead }: LeadTriggerProps) {
  return (
    <section id="catalog" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <Reveal direction="left">
            <p className="font-display mb-2 text-xs font-bold uppercase italic tracking-[0.2em] text-[var(--gold-accent)]">
              Популярні моделі
            </p>
            <h2 className="text-3xl font-extrabold italic tracking-tight text-white sm:text-4xl">
              Бестселери
            </h2>
          </Reveal>

          <Reveal direction="right" delay={100} className="max-w-xl">
            <p className="text-sm leading-relaxed text-white">
              Вартість вказано з урахуванням всіх витрат «під ключ» до постановки
              на облік.
            </p>

            <div className="mt-3 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
              <p className="text-sm font-medium text-white">
                Підберемо авто згідно Ваших побажань
              </p>

              <button
                type="button"
                onClick={() => onOpenLead("Каталог — Підібрати авто")}
                className="btn-gold-primary inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 text-sm font-semibold transition-all active:scale-95"
              >
                <span>Підібрати</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARS.map((car, idx) => (
            <Reveal
              key={car.id}
              direction="fade"
              delay={(idx % 3) * 90}
              className="flex"
            >
              <CarCard
                car={car}
                onSelectCar={(carName) => onOpenLead("Каталог авто", carName)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 2. АКЦЕНТНИЙ БАНЕР 1: «ПРОЗОРА ВАРТІСТЬ» (текст зліва / фото справа)
// ============================================================================

// Встав сюди пряме посилання з Unsplash/Pexels або поклади файл у public/banner-fixed-price.png
const FIXED_PRICE_PHOTO = "/banner-fixed-price.png"

const FIXED_PRICE_POINTS = [
  "Прозора калькуляція до початку пошуку авто",
  "Офіційний договір без прихованих платежів",
  "100% повернення депозиту у разі зупинки пошуку",
] as const

export function BannerFixedPrice({ onOpenLead }: LeadTriggerProps) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <section aria-labelledby="fixed-price-title" className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--gold-accent-border)] bg-gradient-to-br from-[#161614] via-[#111110] to-[#0B0B0B]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-0">
            {/* Ліва частина: текст */}
            <Reveal
              direction="left"
              className="p-6 sm:p-10 lg:col-span-6 lg:p-12"
            >
              <span className="font-display mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--gold-accent-border)] bg-[var(--gold-accent-soft)] px-3.5 py-1 text-xs font-bold uppercase italic tracking-wider text-[var(--gold-accent)]">
                Без прихованих доплат
              </span>

              <h2
                id="fixed-price-title"
                className="mb-4 text-3xl font-extrabold italic leading-tight tracking-tight text-white sm:text-4xl"
              >
                Прозора вартість у договорі
              </h2>

              <p className="mb-6 text-sm leading-relaxed text-white sm:text-base">
                Ви заздалегідь отримуєте деталізований прорахунок авто з
                урахуванням логістики, розмитнення, сертифікації та інших
                супутніх оплат. Жодних несподіваних витрат.
              </p>

              <ul className="mb-8 space-y-2.5 text-sm text-white">
                {FIXED_PRICE_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold-icon)]"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">{point}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onOpenLead("Фіксована вартість")}
                className="btn-gold-primary inline-flex h-12 cursor-pointer items-center justify-center rounded-full px-8 text-sm font-semibold transition-all active:scale-95 sm:text-base"
              >
                Розрахувати вартість
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </button>
            </Reveal>

            {/* Права частина: фото + чітка UI-плашка без блюру */}
            <Reveal
              direction="right"
              delay={120}
              className="relative min-h-[600px] lg:col-span-6 lg:h-full"
            >
              {!imgFailed ? (
                <img
                  src={FIXED_PRICE_PHOTO}
                  alt="Робочий стіл із ноутбуком та перепискою у месенджері"
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="absolute inset-0 h-[150%] mx-auto object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#141412]"
                />
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-black/35 to-transparent lg:bg-gradient-to-r lg:from-[#111110] lg:via-black/25 lg:to-transparent"
              />

              {/* Декоративна UI-плашка поверх фото */}
              <div className="absolute z-10 flex h-full items-end justify-end bottom-[5%] right-[5%] p-8">
                <div className="w-full max-w-xs rounded-2xl border border-[var(--gold-accent-border)] bg-[var(--bg-base)] p-4 shadow-2xl">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--gold-accent)] bg-[#000000] text-[var(--gold-accent)]">
                        <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-white">
                          Договір KOREATRADE
                        </p>
                        <p className="text-[11px] text-white">
                          Інвойс напряму з Кореї
                        </p>
                      </div>
                    </div>
                    <span className="font-display tabular-nums rounded-full border border-[var(--gold-accent-border)] bg-[#000000] px-2.5 py-0.5 text-[11px] font-bold uppercase italic text-[var(--gold-accent)]">
                      0% доплат
                    </span>
                  </div>

                  <div className="space-y-1.5 border-t border-white/10 pt-3 text-xs">
                    <div className="flex items-center justify-between text-white">
                      <span>Огляди авто в Кореї</span>
                      <span className="font-semibold text-white">Включено</span>
                    </div>
                    <div className="flex items-center justify-between text-white">
                      <span>Зміна ціни в процесі</span>
                      <span className="font-semibold text-[var(--gold-accent)]">
                        Заборонено умовами
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 3. БЛОК «ЧОМУ АВТО З КОРЕЇ / НАШІ ПЕРЕВАГИ»
// ============================================================================

const BENEFIT_ICONS: Record<BenefitIcon, typeof Percent> = {
  percent: Percent,
  gauge: Gauge,
  shield: ShieldCheck,
  sparkles: Sparkles,
}

export function Benefits() {
  return (
    <section id="benefits" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="left" className="mb-10 max-w-2xl sm:mb-12">
          <p className="font-display mb-2 text-xs font-bold uppercase italic tracking-[0.2em] text-[var(--gold-accent)]">
            Наші переваги
          </p>
          <h2 className="text-3xl font-extrabold italic tracking-tight text-white sm:text-4xl">
            Чому авто з Південної Кореї
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KOREA_BENEFITS.map((item, idx) => {
            const Icon = BENEFIT_ICONS[item.icon]

            return (
              <Reveal
                key={item.id}
                direction="fade"
                delay={idx * 80}
                className="flex"
              >
                <article className="relative flex w-full flex-col rounded-3xl border border-[var(--gold-btn-stroke)] bg-[#161614] p-6">
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--gold-accent)] bg-[#000000] text-[var(--gold-icon)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display tabular-nums text-xl font-extrabold italic uppercase tracking-tight text-[var(--gold-accent)]">
                      {item.accent}
                    </span>
                  </div>

                  <h3 className="mb-2.5 text-lg font-extrabold italic leading-snug text-white">
                    {item.title}
                  </h3>

                  <p className="flex-1 text-sm leading-relaxed text-white">
                    {item.description}
                  </p>

                  <div
                    aria-hidden="true"
                    className="mt-6 h-[2px] w-full rounded-full bg-[var(--gold-accent)]"
                  />
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 4. БЛОК «ЕТАПИ РОБОТИ» (9 кроків — БЕЗ IntersectionObserver)
// ============================================================================

export function WorkStages() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const handleToggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx))
  }

  return (
    <section
      id="steps"
      aria-labelledby="steps-title"
      className="scroll-mt-24 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center sm:mb-14">
          <h2
            id="steps-title"
            className="text-2xl font-extrabold italic uppercase tracking-wide text-white sm:text-4xl"
          >
            Процес купівлі автомобіля з Південної Кореї
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-[var(--gold-accent)]"
          />
        </div>

        <ol className="flex flex-col gap-3">
          {WORK_STAGES.map((stage, idx) => {
            const isOpen = openIndex === idx
            const btnId = `stage-btn-${stage.number}`
            const panelId = `stage-panel-${stage.number}`

            return (
              <li
                key={stage.number}
                onClick={() => handleToggle(idx)}
                className={`relative cursor-pointer overflow-hidden rounded-2xl border transition-colors duration-300 ${isOpen
                    ? "border-[var(--gold-accent-border)] bg-[#161618]"
                    : "border-transparent bg-transparent hover:bg-white/[0.02]"
                  }`}
              >
                {/* Яскравий фоновий номер у JetBrains Mono (без приглушення) */}
                <span
                  aria-hidden="true"
                  className="font-step-number pointer-events-none absolute right-4 top-3.5 z-0 select-none text-6xl leading-none tracking-tighter text-[var(--gold-accent)] sm:right-6 sm:top-4 sm:text-7xl"
                >
                  {stage.number}
                </span>

                <div className="relative z-10 px-5 py-5 sm:px-7 sm:py-6">
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full cursor-pointer items-center gap-2.5 pr-24 text-left sm:pr-32"
                    >
                      <span className="text-base font-extrabold italic uppercase tracking-wide text-white sm:text-lg">
                        {stage.title}
                      </span>

                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${isOpen
                            ? "rotate-180 border-[var(--gold-accent)] bg-[#000000] text-[var(--gold-accent)]"
                            : "border-[var(--gold-btn-stroke)] text-white"
                          }`}
                      >
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>

                  {/* Плавне розкриття через grid-rows + opacity; pointer-events-none у закритому стані */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "pointer-events-none grid-rows-[0fr] opacity-0"
                      }`}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-2.5 pr-20 pt-4 text-sm leading-relaxed text-white sm:pr-28 sm:text-[15px]">
                        {stage.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Нижня лінія: помітно товща і завжди золотиста */}
                  <div
                    aria-hidden="true"
                    className="mt-5 h-[3px] w-full overflow-hidden rounded-full bg-transparent"
                  >
                    <div
                      className={`h-full rounded-full bg-[var(--gold-accent)] transition-[width] duration-500 ease-out ${isOpen ? "w-full" : "w-1/2"
                        }`}
                    />
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}