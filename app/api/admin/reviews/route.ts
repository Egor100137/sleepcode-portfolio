import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin';
import { readDb, writeDb } from '@/lib/db';

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauth' }, { status: 401 });
  const db = readDb();
  const list = (db.reviews || [])
    .map((r: any) => {
      const p = (db.projects || []).find((x: any) => x.id === Number(r.project_id));
      return {
        ...r,
        projects: p ? { number: p.number, title: p.title } : { number: 0, title: r.target || 'Услуга' }
      };
    })
    .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  return NextResponse.json(list);
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauth' }, { status: 401 });
  const body = await req.json();
  const db = readDb();
  db.reviews = db.reviews || [];

  // Полное удаление отзыва
  if (body.action === 'delete' || body.status === 'delete') {
    const id = Number(body.id);
    db.reviews = db.reviews.filter((r: any) => Number(r.id) !== id);
    writeDb(db);
    return NextResponse.json({ ok: true });
  }

  const { id, status } = body;
  if (!id || !['approved', 'rejected', 'pending'].includes(status)) {
    return NextResponse.json({ error: 'bad' }, { status: 400 });
  }

  const item = db.reviews.find((r: any) => Number(r.id) === Number(id));
  if (item) {
    item.status = status;
    if (status === 'rejected') {
      item.rejected_at = new Date().toISOString();
    } else {
      item.rejected_at = null;
    }
  }
  writeDb(db);
  return NextResponse.json({ ok: true });
}