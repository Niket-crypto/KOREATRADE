function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

export default async function handler(req: any, res: any) {
  res.setHeader("X-Robots-Tag", "noindex, nofollow")

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Метод не підтримується" })
  }

  let body: Record<string, unknown> = {}
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {}
  } catch {
    return res.status(400).json({ ok: false, error: "Некоректний формат запиту" })
  }

  const rawPhone = typeof body.phone === "string" ? body.phone.trim() : ""
  const digits = rawPhone.replace(/\D/g, "")

  if (!/^380\d{9}$/.test(digits)) {
    return res.status(400).json({
      ok: false,
      error: "Введіть коректний номер: +380 та ще 9 цифр",
    })
  }

  const BOT_TOKEN = process.env.TG_BOT_TOKEN
  const CHAT_ID = process.env.TG_CHAT_ID

  if (!BOT_TOKEN || !CHAT_ID) {
    console.error("Не знайдено TG_BOT_TOKEN або TG_CHAT_ID у змінних середовища")
    return res.status(500).json({
      ok: false,
      error: "Сервіс тимчасово недоступний. Зателефонуйте нам напряму.",
    })
  }

  const name = typeof body.name === "string" ? body.name.trim() : ""
  const source =
    typeof body.source === "string" && body.source.trim()
      ? body.source.trim()
      : "Сайт KOREATRADE"
  const carModel = typeof body.carModel === "string" ? body.carModel.trim() : ""
  const comment = typeof body.comment === "string" ? body.comment.trim() : ""

  const timestamp = new Intl.DateTimeFormat("uk-UA", {
    timeZone: "Europe/Kyiv",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date())

  const lines = [
    "🚗 <b>НОВА ЗАЯВКА KOREATRADE</b>",
    "",
    `📞 <b>Телефон:</b> +${digits}`,
  ]

  if (name) lines.push(`👤 <b>Ім'я:</b> ${escapeHtml(name)}`)
  if (carModel) lines.push(`🚘 <b>Авто:</b> ${escapeHtml(carModel)}`)
  if (comment) lines.push(`💬 <b>Коментар:</b> ${escapeHtml(comment)}`)

  lines.push(`📍 <b>Джерело:</b> ${escapeHtml(source)}`)
  lines.push(`🕒 <b>Час:</b> ${timestamp}`)

  try {
    const resp = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: lines.join("\n"),
          parse_mode: "HTML",
          reply_markup: {
            inline_keyboard: [
              [{ text: "✅ Відмітити обробленим", callback_data: "mark_done" }],
              [{ text: "✋ Взяти в роботу", callback_data: "mark_process" }],
            ],
          },
        }),
      }
    )

    if (!resp.ok) {
      console.error("Помилка Telegram API:", await resp.text())
      return res.status(500).json({
        ok: false,
        error: "Не вдалося надіслати заявку. Спробуйте ще раз.",
      })
    }

    return res.status(200).json({ ok: true })
  } catch (error) {
    console.error("Помилка відправки в Telegram:", error)
    return res.status(500).json({
      ok: false,
      error: "Помилка з'єднання. Спробуйте ще раз.",
    })
  }
}