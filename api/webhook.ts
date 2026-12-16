export default async function handler(req: any, res: any) {
    if (req.method !== "POST") {
        return res.status(405).json({ ok: false })
    }

    const BOT_TOKEN = process.env.TG_BOT_TOKEN
    if (!BOT_TOKEN) {
        return res.status(500).json({ ok: false })
    }

    const callbackQuery = req.body?.callback_query
    if (!callbackQuery) {
        return res.status(200).json({ ok: true })
    }

    const { id: callbackId, data, message, from } = callbackQuery
    const chatId = message.chat.id
    const messageId = message.message_id
    const userName = from.first_name
    const safeText = (message.text || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")


    const baseText = safeText.split("\n\nСТАТУС:")[0];
    if (data === "mark_done" && message) {

        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/editMessageText`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: chatId,
                message_id: messageId,
                text: `${baseText}\n\n<b>СТАТУС:✅ ОБРОБЛЕНО</b>`,
                parse_mode: "HTML",
                reply_markup: { inline_keyboard: [[{text:"↩️ Скасувати", callback_data: "cansel_data"}]] },
            }),
        })

        // 2. Убираем иконку загрузки на кнопке и показываем всплывашку
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/answerCallbackQuery`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                callback_query_id: callbackId,
                text: "Заявку відмічено як оброблену!",
            }),
        })
    }
if (data === "mark_process" && message) {

        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/editMessageText`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: chatId,
                message_id: messageId,
                text: `${baseText}\n\n<b>СТАТУС: 🟡 В РОБОТІ (${userName})</b>` ,
                parse_mode: "HTML",
                reply_markup: { inline_keyboard: [[{ text: "✅ Відмітити обробленим", callback_data: "mark_done" }],[{text:"↩️ Скасувати", callback_data: "cansel_data"}]] },
            }),
        })

        
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/answerCallbackQuery`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                callback_query_id: callbackId,
                text: "Заявку відмічено як в роботі!",
            }),
        })
    }
if (data === "cansel_data" && message) {

        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/editMessageText`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: chatId,
                message_id: messageId,
                text: `${baseText}`,
                parse_mode: "HTML",
                reply_markup: { inline_keyboard: [[{ text: "✅ Відмітити обробленим", callback_data: "mark_done" }],[{text:"✋ Взяти в роботу", callback_data:"mark_process"}]] },
            }),
        })

        
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/answerCallbackQuery`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                callback_query_id: callbackId,
                text: "Статус заявки скасовано!",
            }),
        })
    }

    return res.status(200).json({ ok: true })
}