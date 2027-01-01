function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

const DEFAULT_KEYBOARD = [
  [{ text: "✅ Відмітити обробленим", callback_data: "mark_done" }],
  [{ text: "✋ Взяти в роботу", callback_data: "mark_process" }],
]

export default async function handler(req: any, res: any) {
  res.setHeader("X-Robots-Tag", "noindex, nofollow")

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false })
  }

  const BOT_TOKEN = process.env.TG_BOT_TOKEN
  if (!BOT_TOKEN) {
    return res.status(500).json({ ok: false })
  }

  const callbackQuery = req.body?.callback_query
  if (!callbackQuery?.message) {
    return res.status(200).json({ ok: true })
  }

  const { id: callbackId, data, message, from } = callbackQuery
  const chatId = message.chat.id
  const messageId = message.message_id
  const userName = escapeHtml(from?.first_name || "Менеджер")
  const safeText = escapeHtml(message.text || "")
  const baseText = safeText.split("\n\nСТАТУС:")[0]

  let nextText: string | null = null
  let nextKeyboard = DEFAULT_KEYBOARD
  let toastText = ""

  if (data === "mark_done") {
    nextText = `${baseText}\n\n<b>СТАТУС: ✅ ОБРОБЛЕНО (${userName})</b>`
    nextKeyboard = [[{ text: "↩️ Скасувати", callback_data: "cancel_data" }]]
    toastText = "Заявку відмічено як оброблену!"
  } else if (data === "mark_process") {
    nextText = `${baseText}\n\n<b>СТАТУС: 🟡 В РОБОТІ (${userName})</b>`
    nextKeyboard = [
      [{ text: "✅ Відмітити обробленим", callback_data: "mark_done" }],
      [{ text: "↩️ Скасувати", callback_data: "cancel_data" }],
    ]
    toastText = "Заявку взято в роботу!"
  } else if (data === "cancel_data") {
    nextText = baseText
    nextKeyboard = DEFAULT_KEYBOARD
    toastText = "Статус заявки скасовано!"
  }

  if (!nextText) {
    return res.status(200).json({ ok: true })
  }

  try {
    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/editMessageText`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        message_id: messageId,
        text: nextText,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: nextKeyboard },
      }),
    })

    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/answerCallbackQuery`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        callback_query_id: callbackId,
        text: toastText,
      }),
    })
  } catch (error) {
    console.error("Помилка обробки webhook Telegram:", error)
  }

  return res.status(200).json({ ok: true })
}