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
import type { BenefitIcon } from "./types"
import { CarCard } from "./HeaderHero"

type LeadTriggerProps = {
  onOpenLead: (source: string, carModel?: string) => void
}

// ============================================================================
// 1. КАТАЛОГ «НАЙЧАСТІШЕ ЗАМОВЛЯЮТЬ»
// ============================================================================

export function Catalog({ onOpenLead }: LeadTriggerProps) {
  return (
    <section id="catalog" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-accent)]">
              Популярні моделі
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Найчастіше замовляють
            </h2>
          </div>

          <p className="max-w-md text-sm text-zinc-400">
            Орієнтовна вартість під ключ в Україні з урахуванням доставки та
            розмитнення. Підберемо точну комплектацію під ваш запит.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARS.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              onSelectCar={(carName) => onOpenLead("Каталог авто", carName)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 2. АКЦЕНТНИЙ БАНЕР 1: «ФІКСОВАНА ВАРТІСТЬ» (текст зліва / фото справа)
// ============================================================================

const FIXED_PRICE_PHOTO = "/banner-fixed-price.jpg"

const FIXED_PRICE_POINTS = [
  "Прозора калькуляція до початку пошуку авто",
  "Офіційний договір без прихованих комісій",
  "100% повернення депозиту $700 у разі зупинки пошуку",
] as const

export function BannerFixedPrice({ onOpenLead }: LeadTriggerProps) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <section aria-labelledby="fixed-price-title" className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--gold-accent-border)] bg-gradient-to-br from-[#151412] via-[#10100f] to-[#0B0B0B]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-0">
            {/* Ліва частина: текст */}
            <div className="p-6 sm:p-10 lg:col-span-6 lg:p-12">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--gold-accent-border)] bg-[var(--gold-accent-soft)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--gold-accent)]">
                Без прихованих доплат
              </span>

              <h2
                id="fixed-price-title"
                className="mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
              >
                Фіксована вартість у договорі
              </h2>

              <p className="mb-6 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Ви заздалегідь знаєте повний бюджет на авто, логістику, митне
                очищення та сертифікацію. Жодних «несподіваних» платежів у порту
                чи по дорозі до Києва.
              </p>

              <ul className="mb-8 space-y-2.5 text-sm text-zinc-200">
                {FIXED_PRICE_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold-icon)]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onOpenLead("Фіксована вартість")}
                className="btn-gold-primary inline-flex h-12 cursor-pointer items-center justify-center rounded-full px-8 text-sm font-bold transition-all active:scale-95 sm:text-base"
              >
                Розрахувати вартість
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Права частина: фото + декоративна UI-плашка поверх */}
            <div className="relative min-h-[290px] sm:min-h-[360px] lg:col-span-6 lg:h-full">
              {!imgFailed ? (
                <img
                  src={FIXED_PRICE_PHOTO}
                  alt="Перевірка та оформлення авто з Південної Кореї"
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(203,164,93,0.18),transparent_60%),linear-gradient(135deg,#181714_0%,#0e0e0d_100%)]"
                />
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-black/35 to-transparent lg:bg-gradient-to-r lg:from-[#10100f] lg:via-black/25 lg:to-transparent"
              />

              {/* Декоративна UI-плашка поверх фото */}
              <div className="relative z-10 flex h-full items-end justify-end p-5 sm:p-8">
                <div className="w-full max-w-xs rounded-2xl border border-[var(--gold-accent-border)] bg-[#0B0B0B]/88 p-4 shadow-2xl backdrop-blur-md">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--gold-accent-soft)] text-[var(--gold-accent)]">
                        <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-white">
                          Договір KOREATRADE
                        </p>
                        <p className="text-[11px] text-zinc-400">
                          Інвойс напряму з Кореї
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[var(--gold-accent-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--gold-accent)]">
                      0% доплат
                    </span>
                  </div>

                  <div className="space-y-1.5 border-t border-white/10 pt-3 text-xs">
                    <div className="flex items-center justify-between text-zinc-400">
                      <span>Огляди авто в Кореї</span>
                      <span className="font-semibold text-white">Включено</span>
                    </div>
                    <div className="flex items-center justify-between text-zinc-400">
                      <span>Зміна ціни в процесі</span>
                      <span className="font-semibold text-[var(--gold-accent)]">
                        Заборонено умовами
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-accent)]">
            Наші переваги
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Чому авто з Південної Кореї
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KOREA_BENEFITS.map((item) => {
            const Icon = BENEFIT_ICONS[item.icon]

            return (
              <article
                key={item.id}
                className="group relative flex flex-col rounded-3xl border border-white/10 bg-[#121210] p-6 transition-all duration-300 hover:border-[var(--gold-accent-border)]"
              >
                <div className="mb-6 flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--gold-accent-border)] bg-[var(--gold-accent-soft)] text-[var(--gold-icon)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xl font-bold tracking-tight text-[var(--gold-accent)]">
                    {item.accent}
                  </span>
                </div>

                <h3 className="mb-2.5 text-lg font-bold leading-snug text-white">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>

                <div
                  aria-hidden="true"
                  className="mt-6 h-[1px] w-12 bg-[var(--gold-accent-border)] transition-all duration-300 group-hover:w-full group-hover:bg-[var(--gold-accent)]"
                />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 4. БЛОК «ЕТАПИ РОБОТИ» (9 кроків — інтерактивний акордеон у стилі відео)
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
            className="text-2xl font-bold uppercase tracking-wide text-white sm:text-4xl"
          >
            Процес купівлі автомобіля з Південної Кореї
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-[2px] w-16 rounded-full bg-[var(--gold-accent)]"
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
                className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-white/12 bg-[#161618]"
                    : "border-transparent bg-transparent hover:bg-white/[0.02]"
                }`}
              >
                {/* Крупный фоновый наклонный номер справа (как на видео) */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-4 top-1/2 z-0 -translate-y-1/2 select-none text-7xl font-black italic leading-none tracking-tighter transition-colors duration-300 sm:right-6 sm:text-8xl ${
                    isOpen
                      ? "text-[var(--gold-accent)]/45"
                      : "text-[var(--gold-accent)]/14"
                  }`}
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
                      onClick={() => handleToggle(idx)}
                      className="flex w-full cursor-pointer items-center gap-2.5 pr-20 text-left sm:pr-28"
                    >
                      <span
                        className={`text-base font-bold uppercase tracking-wide transition-colors duration-300 sm:text-lg ${
                          isOpen ? "text-white" : "text-zinc-100"
                        }`}
                      >
                        {stage.title}
                      </span>

                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 border-[var(--gold-accent)] bg-[var(--gold-accent-soft)] text-[var(--gold-accent)]"
                            : "border-white/15 text-zinc-400"
                        }`}
                      >
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>

                  {/* Плавное раскрытие текста без резких скачков */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-2.5 pr-12 pt-3.5 text-sm leading-relaxed text-zinc-300 sm:pr-24 sm:text-[15px]">
                        {stage.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Нижний бордер-разделитель: частичный в покое -> 100% при раскрытии */}
                  <div
                    aria-hidden="true"
                    className="mt-5 h-[1px] w-full overflow-hidden bg-transparent"
                  >
                    <div
                      className={`h-full transition-all duration-500 ease-out ${
                        isOpen
                          ? "w-full bg-[var(--gold-accent)]"
                          : "w-2/5 bg-white/20"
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