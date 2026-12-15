import { NextResponse } from 'next/server';
import { readDb } from '@/lib/db';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const featured = searchParams.get('featured');
  const limit = Math.min(Number(searchParams.get('limit') || 100), 1000);
  const offset = Number(searchParams.get('offset') || 0);
  const db = readDb();
  let list = (db.projects || []).filter((p: any) => p.published);
  if (featured === '1') list = list.filter((p: any) => p.featured);
  list = list.sort((a: any, b: any) => (a.sort_order || 0) - (b.sort_order || 0) || a.number - b.number);
  return NextResponse.json(list.slice(offset, offset + limit));
}