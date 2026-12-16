import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin';
import { readDb, writeDb } from '@/lib/db';

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauth' }, { status: 401 });
  const db = readDb();
  const list = [...(db.projects || [])].sort((a: any, b: any) => (a.sort_order || 0) - (b.sort_order || 0) || a.number - b.number);
  return NextResponse.json(list);
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauth' }, { status: 401 });
  const body = await req.json();
  if (!body.title) return NextResponse.json({ error: 'title required' }, { status: 400 });
  const db = readDb();
  db.projects = db.projects || [];

  if (body.id) {
    const i = db.projects.findIndex((p: any) => p.id === Number(body.id));
    if (i >= 0) {
      db.projects[i] = {
        ...db.projects[i],
        number: body.number ? Number(body.number) : db.projects[i].number,
        title: body.title,
        category: body.category || '',
        tagline: body.tagline || '',
        description: body.description || '',
        tags: Array.isArray(body.tags) ? body.tags : [],
        price_from: Number(body.price_from) || 0,
        duration: body.duration || '',
        demo_url: body.demo_url || '',
        images: Array.isArray(body.images) ? body.images : [],
        featured: !!body.featured,
        published: body.published !== false,
        sort_order: Number(body.sort_order) || 0
      };
    }
  } else {
    const id = (db.projects.reduce((m: number, p: any) => Math.max(m, Number(p.id) || 0), 0)) + 1;
    const number = body.number ? Number(body.number) : (db.projects.reduce((m: number, p: any) => Math.max(m, Number(p.number) || 0), 0)) + 1;
    db.projects.push({
      id, number,
      slug: body.slug || `work-${number}`,
      title: body.title,
      category: body.category || '',
      tagline: body.tagline || '',
      description: body.description || '',
      tags: Array.isArray(body.tags) ? body.tags : [],
      price_from: Number(body.price_from) || 0,
      duration: body.duration || '',
      demo_url: body.demo_url || '',
      images: Array.isArray(body.images) ? body.images : [],
      featured: !!body.featured,
      published: body.published !== false,
      sort_order: Number(body.sort_order) || 0
    });
  }

  writeDb(db);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauth' }, { status: 401 });
  const id = new URL(req.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id' }, { status: 400 });
  const db = readDb();
  db.projects = (db.projects || []).filter((p: any) => p.id !== Number(id));
  writeDb(db);
  return NextResponse.json({ ok: true });
}