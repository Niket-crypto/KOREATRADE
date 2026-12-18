import { useRef, useState } from "react"
import {
  ArrowRight,
  Calendar,
  Car as CarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Fuel,
  Gauge,
  MapPin,
} from "lucide-react"
import { CONTACTS, HERO_BENEFITS, NAV_LINKS } from "./data"
import { Reveal } from "./Reveal"
import type { Car } from "./types"

const HERO_PHOTO = "/hero-bg.jpeg"

type LeadTriggerProps = {
  onOpenLead: (source: string, carModel?: string) => void
}

// ============================================================================
// HEADER
// ============================================================================

export function Header({ onOpenLead }: LeadTriggerProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleOpenFromHeader = (source: string) => {
    setMenuOpen(false)
    onOpenLead(source)
  }

  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-full bg-[var(--bg-base)] p-[4px]">
        <div
          aria-hidden="true"
          className={`header-gold-line pointer-events-none absolute inset-x-0 bottom-0 transition-[height] duration-300 ease-out ${
            menuOpen ? "h-full" : "h-[3px]"
          }`}
        />

        <div className="relative z-10 flex h-16 items-center justify-end rounded-full bg-[var(--bg-base)] px-5 sm:px-7 md:justify-between">
          <a
            href="#top"
            className="font-display absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 font-bold tracking-tight md:static md:translate-x-0 md:translate-y-0"
          >
            <img
              src="/Korea_trade_logo.svg"
              alt={CONTACTS.brand}
              className="h-12 max-w-[175px] object-contain md:h-10 md:max-w-[120px]"
            />
            <span className="font-display hidden border-l border-[var(--gold-accent-border)] pl-2 text-xs font-bold uppercase italic tracking-wide text-[var(--gold-accent)] md:inline-block">
              {CONTACTS.tagline}
            </span>
          </a>

          <nav aria-label="Основна навігація" className="hidden md:block">
            <ul className="flex items-center gap-8 text-sm font-medium text-white">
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

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleOpenFromHeader("Шапка сайту")}
              className="btn-gold-primary hidden h-10 cursor-pointer items-center justify-center rounded-full px-5 text-sm font-semibold transition-all active:scale-95 md:inline-flex"
            >
              Підібрати авто
            </button>

            <button
              type="button"
              className={`flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-[4px] rounded-full border transition-all duration-300 active:scale-90 md:hidden ${
                menuOpen
                  ? "border-[var(--gold-accent)] bg-[var(--gold-accent-soft)]"
                  : "border-[var(--gold-burger-border)] bg-transparent hover:border-[var(--gold-accent)]"
              }`}
              aria-label={menuOpen ? "Закрити меню" : "Відкрити меню"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span
                className={`block h-[2px] w-4 rounded-full bg-white transition-all duration-300 ${
                  menuOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-4 rounded-full bg-white transition-all duration-300 ${
                  menuOpen ? "scale-x-0 opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-4 rounded-full bg-white transition-all duration-300 ${
                  menuOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Мобильное меню вне потока */}
      <div
        aria-hidden={!menuOpen}
        className={`absolute inset-x-4 top-full mt-2 overflow-hidden rounded-3xl border border-[var(--gold-accent-border)] bg-[var(--bg-base)] shadow-2xl transition-all duration-300 ease-out sm:inset-x-6 md:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Мобільна навігація" className="px-5 py-3">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-white/10 py-3 text-sm font-medium text-white active:text-[var(--gold-accent)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => handleOpenFromHeader("Мобільне меню")}
            className="btn-gold-primary mt-4 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full text-sm font-semibold transition-all active:scale-95"
          >
            Підібрати авто
          </button>
        </nav>
      </div>
    </header>
  )
}

// ============================================================================
// HERO
// ============================================================================

export function Hero({ onOpenLead }: LeadTriggerProps) {
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate -mt-16 overflow-hidden bg-[var(--bg-base)] pt-16"
    >
      {!photoFailed && (
        <img
          src={HERO_PHOTO}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          onError={() => setPhotoFailed(true)}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/65 to-black/30"
      />

      <div className="mx-auto flex min-h-[560px] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 md:min-h-[640px] lg:min-h-[720px] lg:px-8">
        <Reveal direction="left" className="max-w-2xl">
          <h1
            id="hero-title"
            className="mb-4 text-4xl font-extrabold italic leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Авто з Кореї під ключ — точно у ваш бюджет
          </h1>

          <p className="mb-6 max-w-xl text-sm leading-relaxed text-white sm:text-base">
            Підбираємо, перевіряємо на місці в Кореї, доставляємо та розмитнюємо
            автомобілі з прозорою історією та фіксованою вартістю в договорі.
          </p>

          <ul className="mb-5 space-y-2 text-sm text-white sm:text-base">
            {HERO_BENEFITS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold-icon)]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <a
            href={CONTACTS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-8 inline-flex items-center gap-2 text-xs font-medium text-white transition-colors hover:text-[var(--gold-accent)] sm:text-sm"
          >
            <MapPin
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[var(--gold-icon)]"
            />
            <span>{CONTACTS.address}</span>
          </a>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenLead("Перший екран (Hero)")}
              className="btn-gold-primary inline-flex h-12 cursor-pointer items-center justify-center rounded-full px-8 text-base font-semibold transition-all duration-200 active:scale-95"
            >
              Підібрати авто
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#catalog"
              className="btn-broken-border relative inline-flex h-12 items-center justify-center rounded-full bg-[var(--bg-btn-secondary)] px-8 text-base font-semibold text-white transition-colors duration-300 hover:text-[var(--gold-btn-stroke-hover)] active:scale-95"
            >
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              >
                <rect
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  rx="24"
                  ry="24"
                  pathLength={100}
                  className="btn-broken-border-rect"
                />
              </svg>
              <span className="relative z-10">Дивитись каталог</span>
            </a>
          </div>
        </Reveal>

        {photoFailed && (
          <div className="mt-8 self-start rounded-full border border-dashed border-white/25 bg-[var(--bg-base)] px-4 py-2 text-xs text-white lg:absolute lg:bottom-8 lg:right-8 lg:mt-0">
            Місце для фонового фото: <code>public/hero-bg.jpg</code>
          </div>
        )}
      </div>
    </section>
  )
}

// ============================================================================
// CAR CARD (свайп як у TikTok на мобілці + стрілки тільки на десктопі)
// ============================================================================

type CarCardProps = {
  car: Car
  onSelectCar: (carName: string) => void
}

export function CarCard({ car, onSelectCar }: CarCardProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({})

  const total = car.images.length

  const goToSlide = (targetIndex: number) => {
    if (total <= 1) return
    const nextIndex = (targetIndex + total) % total
    setActiveIndex(nextIndex)
    const track = trackRef.current
    if (track) {
      track.scrollTo({
        left: nextIndex * track.clientWidth,
        behavior: "smooth",
      })
    }
  }

  const handleScroll = () => {
    const track = trackRef.current
    if (!track || track.clientWidth === 0) return
    const idx = Math.round(track.scrollLeft / track.clientWidth)
    if (idx !== activeIndex && idx >= 0 && idx < total) {
      setActiveIndex(idx)
    }
  }

  return (
    <article className="group flex w-full min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#161614] transition-colors duration-300 hover:border-[var(--gold-accent-border)]">
      {/* Слайдер фото */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121210]">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="no-scrollbar flex h-full w-full touch-pan-x snap-x snap-mandatory overflow-x-auto"
        >
          {car.images.map((src, idx) => (
            <div
              key={`${car.id}-${idx}`}
              className="relative h-full w-full shrink-0 snap-center snap-always"
            >
              {!failedImages[idx] ? (
                <img
                  src={src}
                  alt={`${car.name} — фото ${idx + 1}`}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [idx]: true }))
                  }
                  className="h-full w-full select-none object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1b1b19] to-[#111110] px-4 text-center text-white">
                  <CarIcon
                    className="h-8 w-8 text-[var(--gold-icon)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-white">
                    {car.name}
                  </span>
                  <code className="text-[11px] text-white">public{src}</code>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Стрелки — только на десктопе (md+), на мобилке чистый свайп */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              aria-label={`Попереднє фото ${car.name}`}
              className="absolute left-2.5 top-1/2 hidden h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[var(--bg-base)]/85 text-white transition-all hover:border-[var(--gold-accent)] hover:text-[var(--gold-accent)] active:scale-90 md:flex md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              aria-label={`Наступне фото ${car.name}`}
              className="absolute right-2.5 top-1/2 hidden h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[var(--bg-base)]/85 text-white transition-all hover:border-[var(--gold-accent)] hover:text-[var(--gold-accent)] active:scale-90 md:flex md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Индикаторы-точки */}
            <div className="pointer-events-none absolute inset-x-0 bottom-2.5 flex items-center justify-center gap-1.5 md:pointer-events-auto">
              {car.images.map((_, idx) => (
                <button
                  key={`${car.id}-dot-${idx}`}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Фото ${idx + 1} з ${total}`}
                  aria-current={activeIndex === idx ? "true" : undefined}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    activeIndex === idx
                      ? "w-5 bg-[var(--gold-accent)]"
                      : "w-1.5 bg-white/45 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Информация об авто */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <h3 className="text-lg font-extrabold italic leading-snug text-white">
            {car.name}
          </h3>
          <span className="font-display tabular-nums shrink-0 text-lg font-extrabold italic text-[var(--gold-accent)]">
            {car.price}
          </span>
        </div>

        {/* Блок характеристик: чёрная капсула + tabular-nums */}
        <dl className="mb-5 mt-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-3xl bg-[var(--bg-base)] px-4 py-3 text-xs tabular-nums text-white">
          <div className="flex items-center gap-2">
            <Calendar
              className="h-3.5 w-3.5 shrink-0 text-[var(--gold-icon)]"
              aria-hidden="true"
            />
            <div>
              <dt className="sr-only">Рік випуску</dt>
              <dd>{car.year} рік</dd>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Gauge
              className="h-3.5 w-3.5 shrink-0 text-[var(--gold-icon)]"
              aria-hidden="true"
            />
            <div>
              <dt className="sr-only">Пробіг</dt>
              <dd>{car.mileage}</dd>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Fuel
              className="h-3.5 w-3.5 shrink-0 text-[var(--gold-icon)]"
              aria-hidden="true"
            />
            <div>
              <dt className="sr-only">Двигун та паливо</dt>
              <dd>
                {car.engine} · {car.fuel}
              </dd>
            </div>
          </div>
        </dl>

        {/* Кнопка: фул золото + чёрный текст при наведении */}
        <button
          type="button"
          onClick={() => onSelectCar(car.name)}
          className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--gold-btn-stroke)] bg-[var(--bg-base)] px-5 text-sm font-semibold text-white transition-all duration-200 hover:border-[var(--gold-accent)] hover:bg-[var(--gold-accent)] hover:text-[#0B0B0B] active:scale-95 active:border-[var(--gold-accent)] active:bg-[var(--gold-accent)] active:text-[#0B0B0B]"
        >
          <span>Замовити схоже</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}