import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin';
import { readDb, writeDb } from '@/lib/db';

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauth' }, { status: 401 });
  const db = readDb();
  const list = (db.reviews || [])
    .map((r: any) => {
      const p = (db.projects || []).find((x: any) => x.id === Number(r.project_id));
      return { ...r, projects: p ? { number: p.number, title: p.title } : null };
    })
    .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  return NextResponse.json(list);
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauth' }, { status: 401 });
  const { id, status } = await req.json();
  if (!id || !['approved', 'rejected', 'pending'].includes(status)) {
    return NextResponse.json({ error: 'bad' }, { status: 400 });
  }
  const db = readDb();
  const item = (db.reviews || []).find((r: any) => r.id === Number(id));
  if (item) item.status = status;
  writeDb(db);
  return NextResponse.json({ ok: true });
}