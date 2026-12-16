import { useEffect, useState } from "react"
import type { FormEvent } from "react"
import { CheckCircle2, Phone, Send, X } from "lucide-react"
import { BannerFixedPrice, Benefits, Catalog, WorkStages } from "./Body"
import { CONTACTS } from "./data"
import { Header, Hero } from "./HeaderHero"
import type { LeadModalState } from "./types"

export default function App() {
  const [leadModal, setLeadModal] = useState<LeadModalState>({
    isOpen: false,
    source: "Сайт KOREATRADE",
  })

  const openLeadModal = (source: string, carModel?: string) => {
    setLeadModal({
      isOpen: true,
      source,
      carModel,
    })
  }

  const closeLeadModal = () => {
    setLeadModal((prev) => ({ ...prev, isOpen: false }))
  }

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-[var(--bg-base)] text-white">
      <Header onOpenLead={openLeadModal} />

      <main id="top" className="flex-1">
        <Hero onOpenLead={openLeadModal} />
        <Catalog onOpenLead={openLeadModal} />
        <BannerFixedPrice onOpenLead={openLeadModal} />
        <Benefits />
        <WorkStages />
        {/* Крок 3: сюди підключимо BannerFullSupport та Reviews */}
      </main>

      {/* Тимчасова заглушка футера до створення Footer.tsx */}
      <footer
        id="contacts"
        className="border-t border-white/10 bg-[var(--bg-base)] py-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-sm text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <span>© 2026 {CONTACTS.brand}</span>
          <span>{CONTACTS.address}</span>
        </div>
      </footer>

      {leadModal.isOpen && (
        <LeadModal
          source={leadModal.source}
          carModel={leadModal.carModel}
          onClose={closeLeadModal}
        />
      )}
    </div>
  )
}

// ============================================================================
// ЗАГАЛЬНА МОДАЛКА ЗАЯВКИ (LeadModal)
// ============================================================================

type LeadModalProps = {
  source: string
  carModel?: string
  onClose: () => void
}

function LeadModal({ source, carModel, onClose }: LeadModalProps) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("+380 ")
  const [comment, setComment] = useState("")
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState("")
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [onClose])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSending) return

    const digits = phone.replace(/\D/g, "")
    if (!/^380\d{9}$/.test(digits)) {
      setError("Введіть коректний номер: +380 та ще 9 цифр")
      return
    }

    setError("")
    setIsSending(true)

    try {
      const response = await fetch("/api/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: `+${digits}`,
          source,
          carModel,
          comment: comment.trim(),
        }),
      })

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string
        } | null
        throw new Error(data?.error || "Помилка відправки. Спробуйте ще раз.")
      }

      setIsSuccess(true)
      setName("")
      setPhone("+380 ")
      setComment("")

      window.setTimeout(() => {
        onClose()
      }, 2200)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Не вдалося надіслати заявку. Спробуйте ще раз."
      )
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
      />

      {/* Картка модалки */}
      <div className="relative z-10 w-full max-w-lg rounded-3xl border border-[var(--gold-accent-border)] bg-[#121210] p-6 text-white shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрити вікно"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-[var(--gold-accent)] hover:text-white active:scale-90 sm:right-5 sm:top-5"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {isSuccess ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--gold-accent-border)] bg-[var(--gold-accent-soft)] text-[var(--gold-accent)]">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3
              id="lead-modal-title"
              className="mb-2 text-2xl font-bold text-white"
            >
              Заявку прийнято
            </h3>
            <p className="text-sm text-zinc-400">
              Менеджер {CONTACTS.brand} зв&apos;яжеться з вами найближчим часом
              для уточнення деталей.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6 pr-8">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--gold-accent-border)] bg-[var(--gold-accent-soft)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--gold-accent)]">
                <Phone className="h-3 w-3" aria-hidden="true" />
                {CONTACTS.brand}
              </span>

              <h3
                id="lead-modal-title"
                className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                {carModel ? "Запит по автомобілю" : "Підбір авто з Кореї"}
              </h3>

              <p className="mt-1.5 text-sm text-zinc-400">
                Залиште контакти — прорахуємо варіанти під ключ і відповімо на
                всі питання.
              </p>

              {carModel && (
                <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[var(--gold-accent-border)] bg-[var(--bg-base)] px-3.5 py-2 text-xs text-zinc-300">
                  <span className="text-zinc-500">Обране авто:</span>
                  <span className="font-semibold text-[var(--gold-accent)]">
                    {carModel}
                  </span>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="lead-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                >
                  Ім&apos;я
                </label>
                <input
                  id="lead-name"
                  type="text"
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Наприклад, Олександр"
                  className="h-12 w-full rounded-2xl border border-white/15 bg-[var(--bg-base)] px-4 text-sm font-medium text-white placeholder-zinc-500 transition-colors focus:border-[var(--gold-accent)] focus:outline-none sm:text-base"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-phone"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                >
                  Телефон *
                </label>
                <input
                  id="lead-phone"
                  type="tel"
                  inputMode="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value)
                    if (error) setError("")
                  }}
                  placeholder="+380 (__) ___-__-__"
                  className={`h-12 w-full rounded-2xl border bg-[var(--bg-base)] px-4 text-sm font-medium text-white placeholder-zinc-500 transition-colors focus:outline-none sm:text-base ${
                    error
                      ? "border-red-500 focus:border-red-500"
                      : "border-white/15 focus:border-[var(--gold-accent)]"
                  }`}
                />
              </div>

              <div>
                <label
                  htmlFor="lead-comment"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                >
                  Бажане авто / бюджет{" "}
                  <span className="font-normal normal-case text-zinc-500">
                    (необов&apos;язково)
                  </span>
                </label>
                <textarea
                  id="lead-comment"
                  rows={2}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Наприклад: кросовер від 2020 року, бюджет до $22 000"
                  className="w-full resize-none rounded-2xl border border-white/15 bg-[var(--bg-base)] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[var(--gold-accent)] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSending}
                className="btn-gold-primary flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-bold transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{isSending ? "Відправляємо..." : "Надіслати заявку"}</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}