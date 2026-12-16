import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';
import { notifyReview } from '@/lib/telegram';

export async function GET() {
  const db = readDb();
  const list = (db.reviews || [])
    .filter((r: any) => r.status === 'approved')
    .map((r: any) => {
      const p = (db.projects || []).find((x: any) => x.id === Number(r.project_id));
      return {
        ...r,
        target: r.target || null,
        projects: p ? { number: p.number, title: p.title } : null
      };
    })
    .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  return NextResponse.json(list);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (body.website) return NextResponse.json({ ok: true });

    const rating = Number(body.rating);
    if (!body.author || !body.text || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'bad' }, { status: 400 });
    }

    const db = readDb();
    let project: any = null;
    if (body.project_id) {
      project = (db.projects || []).find((p: any) => p.id === Number(body.project_id));
    }

    const target = body.target || (project ? project.title : 'Общий отзыв');
    const id = db.nextReviewId || ((db.reviews || []).reduce((m: number, r: any) => Math.max(m, Number(r.id) || 0), 0) + 1);

    const review = {
      id,
      project_id: project ? project.id : 0,
      target,
      author: String(body.author).slice(0, 80),
      rating,
      text: String(body.text).slice(0, 1000),
      status: 'pending',
      created_at: new Date().toISOString()
    };

    db.reviews = db.reviews || [];
    db.reviews.push(review);
    db.nextReviewId = id + 1;
    writeDb(db);

    // Не ждём Telegram, чтобы отзыв не зависал из-за блокировки api.telegram.org
    notifyReview(review, project || { number: 0, title: target }).catch(() => {});

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('Reviews POST error:', e);
    return NextResponse.json({ error: 'server' }, { status: 500 });
  }
}