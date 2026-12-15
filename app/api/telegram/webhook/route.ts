import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import { tg } from '@/lib/telegram';

export async function POST(req: Request) {
  if (process.env.TELEGRAM_WEBHOOK_SECRET && req.headers.get('x-telegram-bot-api-secret-token') !== process.env.TELEGRAM_WEBHOOK_SECRET) {
    return new NextResponse('forbidden', { status: 403 });
  }
  const update = await req.json();
  if (update.callback_query) {
    const q = update.callback_query;
    const [action, id] = String(q.data || '').split(':');
    if ((action === 'approve' || action === 'reject') && id) {
      const status = action === 'approve' ? 'approved' : 'rejected';
      const db = readDb();
      const item = (db.reviews || []).find((r: any) => r.id === Number(id));
      if (item) { item.status = status; writeDb(db); }
      await tg('answerCallbackQuery', { callback_query_id: q.id, text: action === 'approve' ? 'Одобрено' : 'Отклонено' });
      const old = q.message?.text || '';
      const suffix = action === 'approve' ? '\n\n✅ ОДОБРЕНО' : '\n\n❌ ОТКЛОНЕНО';
      if (q.message) {
        await tg('editMessageText', {
          chat_id: q.message.chat.id, message_id: q.message.message_id,
          text: old + suffix, parse_mode: 'HTML', reply_markup: { inline_keyboard: [] }
        });
      }
    } else {
      await tg('answerCallbackQuery', { callback_query_id: q.id });
    }
  } else if (update.message?.text === '/start') {
    await tg('sendMessage', { chat_id: update.message.chat.id, text: 'Бот модерации Sleep$Code. Отзывы приходят сюда с кнопками Одобрить/Отклонить.' });
  }
  return NextResponse.json({ ok: true });
}