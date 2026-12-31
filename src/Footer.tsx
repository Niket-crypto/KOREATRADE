import { useRef, useState } from "react"
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
  Star,
} from "lucide-react"
import { CONTACTS, NAV_LINKS, REVIEWS } from "./data"
import { Reveal } from "./Reveal"

type LeadTriggerProps = {
  onOpenLead: (source: string, carModel?: string) => void
}

// ============================================================================
// 1. АКЦЕНТНИЙ БАНЕР 2: «ПОВНИЙ СУПРОВІД» (фото зліва / текст справа)
// ============================================================================

const FULL_SUPPORT_PHOTO = "/banner-support.jpg"

const FULL_SUPPORT_POINTS = [
  "Живий відеоогляд та діагностика авто в Кореї перед викупом",
  "Фотозвіти та відстеження на кожному етапі доставки",
  "Розмитнення, сертифікація та підготовка документів до обліку",
] as const

export function BannerFullSupport({ onOpenLead }: LeadTriggerProps) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <section aria-labelledby="full-support-title" className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--gold-accent-border)] bg-gradient-to-br from-[#161614] via-[#111110] to-[#0B0B0B]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-0">
            {/* Ліва частина на десктопі: фото + чітка UI-плашка без блюру */}
            <Reveal
              direction="left"
              delay={100}
              className="relative order-2 min-h-[300px] sm:min-h-[380px] lg:order-1 lg:col-span-6 lg:h-full"
            >
              {!imgFailed ? (
                <img
                  src={FULL_SUPPORT_PHOTO}
                  alt="Доставка та супровід авто з Південної Кореї під ключ"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgFailed(true)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#141412]"
                />
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-black/35 to-transparent lg:bg-gradient-to-l lg:from-[#111110] lg:via-black/25 lg:to-transparent"
              />

              <div className="relative z-10 flex h-full items-end justify-start p-5 sm:p-8">
                <div className="w-full max-w-xs rounded-2xl border border-[var(--gold-accent-border)] bg-[var(--bg-base)] p-4 shadow-2xl">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--gold-accent)] bg-[#000000] text-[var(--gold-icon)]">
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-white">
                          Контроль доставки
                        </p>
                        <p className="text-[11px] text-white">
                          Корея → Україна
                        </p>
                      </div>
                    </div>
                    <span className="font-display rounded-full border border-[var(--gold-accent-border)] bg-[#000000] px-2.5 py-0.5 text-[11px] font-bold uppercase italic text-[var(--gold-accent)]">
                      Під ключ
                    </span>
                  </div>

                  <div className="space-y-1.5 border-t border-white/10 pt-3 text-xs">
                    <div className="flex items-center justify-between text-white">
                      <span>Фото- та відеозвіти</span>
                      <span className="font-semibold text-white">
                        На кожному етапі
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-white">
                      <span>Персональний менеджер</span>
                      <span className="font-semibold text-[var(--gold-accent)]">
                        Завжди на зв&apos;язку
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Права частина на десктопі: текст */}
            <Reveal
              direction="right"
              className="order-1 p-6 sm:p-10 lg:order-2 lg:col-span-6 lg:p-12"
            >
              <span className="font-display mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--gold-accent-border)] bg-[var(--gold-accent-soft)] px-3.5 py-1 text-xs font-bold uppercase italic tracking-wider text-[var(--gold-accent)]">
                Повний супровід
              </span>

              <h2
                id="full-support-title"
                className="mb-4 text-3xl font-extrabold italic leading-tight tracking-tight text-white sm:text-4xl"
              >
                Супроводжуємо від підбору до ключів у руках
              </h2>

              <p className="mb-6 text-sm leading-relaxed text-white sm:text-base">
                Беремо на себе всі організаційні процеси: перевірку авто в
                Кореї, викуп, морську й сухопутну логістику, митне очищення,
                сертифікацію та підготовку документів для постановки на облік.
              </p>

              <ul className="mb-8 space-y-2.5 text-sm text-white">
                {FULL_SUPPORT_POINTS.map((point) => (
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
                onClick={() => onOpenLead("Повний супровід")}
                className="btn-gold-primary inline-flex h-12 cursor-pointer items-center justify-center rounded-full px-8 text-sm font-semibold transition-all active:scale-95 sm:text-base"
              >
                Отримати консультацію
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 2. ВІДГУКИ З GOOGLE MAPS (свайп на мобілці + стрілки на десктопі)
// ============================================================================

export function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current
    if (!track) return
    const firstCard = track.firstElementChild as HTMLElement | null
    const step = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth * 0.85
    track.scrollBy({ left: direction * step, behavior: "smooth" })
  }

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="scroll-mt-24 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <Reveal direction="left">
            <p className="font-display mb-2 text-xs font-bold uppercase italic tracking-[0.2em] text-[var(--gold-accent)]">
              Відгуки клієнтів
            </p>
            <h2
              id="reviews-title"
              className="text-3xl font-extrabold italic tracking-tight text-white sm:text-4xl"
            >
              Що кажуть власники авто
            </h2>
          </Reveal>

          <Reveal
            direction="right"
            delay={100}
            className="flex flex-wrap items-center justify-between gap-4 lg:justify-end"
          >
            {/* Плашка-посилання на Google Maps */}
            <a
              href={CONTACTS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3.5 rounded-2xl border border-[var(--gold-btn-stroke)] bg-[#161614] px-4 py-3 transition-colors hover:border-[var(--gold-accent)]"
            >
              <span className="font-display tabular-nums text-2xl font-extrabold italic leading-none text-[var(--gold-accent)]">
                4.8
              </span>

              <div className="flex flex-col">
                <div
                  className="flex items-center gap-0.5 text-[var(--gold-accent)]"
                  aria-label="Оцінка 4.8 з 5"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-white">
                  Відгуки на Google Maps
                  <ExternalLink
                    className="h-3 w-3 text-[var(--gold-icon)]"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>

            {/* Стрілки перемикання — тільки на десктопі */}
            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                aria-label="Попередні відгуки"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--gold-btn-stroke)] bg-[#161614] text-white transition-all hover:border-[var(--gold-accent)] hover:bg-[var(--gold-accent)] hover:text-[#0B0B0B] active:scale-90"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                aria-label="Наступні відгуки"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--gold-btn-stroke)] bg-[#161614] text-white transition-all hover:border-[var(--gold-accent)] hover:bg-[var(--gold-accent)] hover:text-[#0B0B0B] active:scale-90"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Слайдер відгуків (нативний свайп на мобілці, 3 в ряд на десктопі) */}
        <Reveal direction="fade">
          <div
            ref={trackRef}
            className="no-scrollbar -mx-4 flex touch-pan-x snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0"
          >
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex w-[86%] shrink-0 snap-center snap-always flex-col rounded-3xl border border-[var(--gold-btn-stroke)] bg-[#161614] p-6 sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.333px)]"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-1 text-[var(--gold-accent)]"
                    aria-label={`Оцінка ${review.rating} з 5`}
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`h-4 w-4 ${
                          idx < review.rating ? "fill-current" : "opacity-30"
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--gold-accent)] bg-[#000000] text-[var(--gold-icon)]">
                    <Quote className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <p className="mb-6 flex-1 text-sm leading-relaxed text-white">
                  {review.text}
                </p>

                <div className="mt-auto rounded-2xl bg-[var(--bg-base)] px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">
                      {review.author}
                    </span>
                    {review.date && (
                      <span className="tabular-nums text-xs text-white">
                        {review.date}
                      </span>
                    )}
                  </div>
                  {review.car && (
                    <p className="mt-1 text-xs font-medium text-[var(--gold-accent)]">
                      {review.car}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ============================================================================
// 3. ФУТЕР
// ============================================================================

export function Footer({ onOpenLead }: LeadTriggerProps) {
  const phoneHref = `tel:${CONTACTS.phoneHref.replace(/[^\d+]/g, "")}`

  return (
    <footer
      id="contacts"
      className="scroll-mt-24 border-t border-[var(--gold-accent-border)] bg-[var(--bg-base)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          {/* Колонка 1: Бренд + CTA */}
          <div className="md:col-span-5 lg:col-span-4">
            <a
              href="#top"
              className="font-display inline-flex items-center gap-2.5 font-bold tracking-tight"
            >
              <img
                src="/Korea_trade_logo.svg"
                alt={CONTACTS.brand}
                className="h-11 max-w-[150px] object-contain"
              />
              <span className="border-l border-[var(--gold-accent-border)] pl-2.5 text-xs font-bold uppercase italic tracking-wide text-[var(--gold-accent)]">
                {CONTACTS.tagline}
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white">
              Професійний підбір, перевірка, доставка та розмитнення автомобілів
              з Південної Кореї під ключ по всій Україні.
            </p>

            <button
              type="button"
              onClick={() => onOpenLead("Футер сайту")}
              className="btn-gold-primary mt-6 inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all active:scale-95"
            >
              <span>Підібрати авто</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Колонка 2: Навігація */}
          <div className="md:col-span-3 lg:col-span-3">
            <h3 className="mb-4 text-sm font-extrabold italic uppercase tracking-wider text-[var(--gold-accent)]">
              Навігація
            </h3>
            <nav aria-label="Навігація у футері">
              <ul className="space-y-3 text-sm font-medium text-white">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[var(--gold-accent)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Колонка 3: Контакти та месенджери */}
          <div className="md:col-span-4 lg:col-span-5">
            <h3 className="mb-4 text-sm font-extrabold italic uppercase tracking-wider text-[var(--gold-accent)]">
              Контакти
            </h3>

            <ul className="space-y-3.5 text-sm text-white">
              <li>
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-3 font-semibold tabular-nums transition-colors hover:text-[var(--gold-accent)]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--gold-accent)] bg-[#000000] text-[var(--gold-icon)]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{CONTACTS.phoneHref}</span>
                </a>
              </li>

              <li>
                <a
                  href={CONTACTS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition-colors hover:text-[var(--gold-accent)]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--gold-accent)] bg-[#000000] text-[var(--gold-icon)]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{CONTACTS.address}</span>
                </a>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--gold-accent)] bg-[#000000] text-[var(--gold-icon)]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="tabular-nums">{CONTACTS.schedule}</span>
              </li>
            </ul>

            {/* Месенджери та соцмережі */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={CONTACTS.socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--gold-btn-stroke)] bg-[#161614] px-4 text-xs font-semibold text-white transition-all hover:border-[var(--gold-accent)] hover:bg-[var(--gold-accent)] hover:text-[#0B0B0B] active:scale-95"
              >
                <TelegramIcon />
                <span>Telegram</span>
              </a>

              <a
                href={CONTACTS.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--gold-btn-stroke)] bg-[#161614] px-4 text-xs font-semibold text-white transition-all hover:border-[var(--gold-accent)] hover:bg-[var(--gold-accent)] hover:text-[#0B0B0B] active:scale-95"
              >
                <InstagramIcon />
                <span>Instagram</span>
              </a>

              <a
                href={CONTACTS.socials.viber}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--gold-btn-stroke)] bg-[#161614] px-4 text-xs font-semibold text-white transition-all hover:border-[var(--gold-accent)] hover:bg-[var(--gold-accent)] hover:text-[#0B0B0B] active:scale-95"
              >
                <ViberIcon />
                <span>Viber</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Єдине місце на сайті з сірим текстом — рік, назва бренду та вулиця */}
      <div className="border-t border-white/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <span className="tabular-nums">© 2026 {CONTACTS.brand}</span>
          <span>{CONTACTS.address}</span>
        </div>
      </div>
    </footer>
  )
}

// ============================================================================
// ЛЕГКІ SVG-ІКОНКИ МЕСЕНДЖЕРІВ
// ============================================================================

function TelegramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M21.2 4.4 2.4 10.8c-.6.2-.6 1.1 0 1.3l4.5 1.5 1.7 5.3c.2.6 1 .7 1.4.2l2.6-2.9 4.7 3.4c.5.4 1.3.1 1.4-.6l3-13.5c.2-.7-.5-1.3-1.2-1.1Z" />
      <path d="M9 13.5 18.5 7.5" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function ViberIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-2.9-.4-4.1-1L3 20.5l1.5-5.1A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M9.5 8.5c.3 2.5 2.5 4.7 5 5l1.2-1.2c.3-.3.8-.3 1.1 0l1.1 1.1c.3.3.3.8 0 1.1-.8.8-2 1.2-3.2.9-3.1-.8-5.6-3.3-6.4-6.4-.3-1.2.1-2.4.9-3.2.3-.3.8-.3 1.1 0l1.1 1.1c.3.3.3.8 0 1.1L9.5 8.5Z" />
    </svg>
  )
}