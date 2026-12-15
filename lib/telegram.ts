const esc = (s: string) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function tg(method: string, body: any) {
  if (!process.env.TELEGRAM_BOT_TOKEN) return;
  return fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
}

export async function notifyReview(review: any, project: any) {
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) return;
  const text = `🆕 <b>Новый отзыв на модерацию</b>\n\n<b>Работа:</b> #${project.number} — ${esc(project.title)}\n<b>Оценка:</b> ${'⭐'.repeat(review.rating)} (${review.rating}/5)\n<b>Имя:</b> ${esc(review.author)}\n\n<blockquote>${esc(review.text)}</blockquote>`;
  await tg('sendMessage', {
    chat_id: process.env.TELEGRAM_CHAT_ID,
    text,
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [[
        { text: '✅ Одобрить', callback_data: `approve:${review.id}` },
        { text: '❌ Отклонить', callback_data: `reject:${review.id}` }
      ]]
    }
  });
}