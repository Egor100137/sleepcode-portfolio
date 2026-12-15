"use client";
import { useEffect, useState } from 'react';

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [tab, setTab] = useState<'projects'|'reviews'|'settings'>('projects');
  const [projects, setProjects] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({ services: [], packages: [], promoUntil: '', links: {} });
  const [services, setServices] = useState<any[]>([]);
  const [packages, setPackages] = useState<any[]>([]);

  const [form, setForm] = useState<any>({
    id:null, number:'', title:'', category:'', tagline:'', description:'',
    tags:'', price_from:'', duration:'', demo_url:'', images:'',
    featured:false, published:true, sort_order:0
  });

  const loadAll = async () => {
    const p = await fetch('/api/admin/projects');
    if (p.status === 401) { setAuthed(false); return; }
    setProjects(await p.json());
    const r = await fetch('/api/admin/reviews');
    setReviews(await r.json());
    const s = await fetch('/api/admin/settings');
    if (s.ok) {
      const d = await s.json();
      setSettings(d);
      setServices(d.services || []);
      setPackages(d.packages || []);
    }
  };

  useEffect(() => { if (authed) loadAll(); }, [authed]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    const res = await fetch('/api/admin/login', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ password })
    });
    if (res.ok) setAuthed(true); else setErr('Неверный пароль (по умолчанию: admin)');
  };

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      number: form.number ? Number(form.number) : undefined,
      price_from: Number(form.price_from)||0,
      sort_order: Number(form.sort_order)||0,
      tags: form.tags ? String(form.tags).split(',').map((s:string)=>s.trim()).filter(Boolean) : [],
      images: form.images ? String(form.images).split(',').map((s:string)=>s.trim()).filter(Boolean) : []
    };
    const res = await fetch('/api/admin/projects', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      setForm({ id:null, number:'', title:'', category:'', tagline:'', description:'', tags:'', price_from:'', duration:'', demo_url:'', images:'', featured:false, published:true, sort_order:0 });
      loadAll();
    } else alert('Ошибка сохранения');
  };

  const editProject = (p:any) => setForm({ ...p, tags:(p.tags||[]).join(', '), images:(p.images||[]).join(', ') });
  const delProject = async (id:number) => {
    if (!confirm('Удалить?')) return;
    await fetch(`/api/admin/projects?id=${id}`, { method:'DELETE' });
    loadAll();
  };
  const moderate = async (id:number, status:string) => {
    await fetch('/api/admin/reviews', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ id, status }) });
    loadAll();
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/settings', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ ...settings, services, packages })
    });
    if (res.ok) alert('Настройки сохранены'); else alert('Ошибка');
  };

  const addService = () => setServices([...services, { id: `custom_${Date.now()}`, title: 'Новая услуга', price: 5000, note: 'описание' }]);
  const updateService = (i:number, key:string, val:any) => {
    const copy = [...services];
    copy[i] = { ...copy[i], [key]: key === 'price' ? Number(val) || 0 : val };
    setServices(copy);
  };
  const removeService = (i:number) => setServices(services.filter((_, idx) => idx !== i));

  if (!authed) return (
    <div className="min-h-screen flex items-center justify-center bg-[#07080a] text-white p-6">
      <form onSubmit={login} className="w-full max-w-sm space-y-4 border border-white/15 p-8">
        <h1 className="font-display text-3xl">Админка Sleep$Code</h1>
        <p className="text-xs opacity-60">Пароль по умолчанию: <code className="text-accent">admin</code></p>
        <input type="password" placeholder="Пароль" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-3 bg-black/40 border border-white/15" />
        {err && <p className="text-red-400 text-sm">{err}</p>}
        <button className="w-full bg-accent text-ink py-3 font-bold">ВОЙТИ</button>
        <a href="/" className="block text-center text-xs underline opacity-60">← На сайт</a>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#07080a] text-white p-5 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-3xl md:text-4xl">Админка Sleep$Code</h1>
          <a href="/" className="text-sm underline">← на сайт</a>
        </div>

        <div className="flex gap-2 mt-6 flex-wrap">
          <button onClick={()=>setTab('projects')} className={`px-4 py-2 border ${tab==='projects'?'bg-accent text-ink font-bold':'border-white/20'}`}>Работы ({projects.length})</button>
          <button onClick={()=>setTab('reviews')} className={`px-4 py-2 border ${tab==='reviews'?'bg-accent text-ink font-bold':'border-white/20'}`}>Отзывы ({reviews.filter((r:any)=>r.status==='pending').length} новых)</button>
          <button onClick={()=>setTab('settings')} className={`px-4 py-2 border ${tab==='settings'?'bg-accent text-ink font-bold':'border-white/20'}`}>Услуги, цены и акция</button>
        </div>

        {tab==='projects' && (
          <div className="mt-8 grid md:grid-cols-2 gap-8">
            <form onSubmit={saveProject} className="space-y-3 border border-white/15 p-5">
              <h2 className="font-display text-2xl">{form.id ? 'Редактировать работу' : 'Новая работа'}</h2>
              <input placeholder="Название" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className="w-full p-2 bg-black/40 border border-white/15" />
              <input placeholder="Категория" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="w-full p-2 bg-black/40 border border-white/15" />
              <input placeholder="Слоган" value={form.tagline} onChange={e=>setForm({...form,tagline:e.target.value})} className="w-full p-2 bg-black/40 border border-white/15" />
              <textarea placeholder="Описание" rows={3} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="w-full p-2 bg-black/40 border border-white/15" />
              <input placeholder="Теги через запятую" value={form.tags} onChange={e=>setForm({...form,tags:e.target.value})} className="w-full p-2 bg-black/40 border border-white/15" />
              <input placeholder="Цена от" type="number" value={form.price_from} onChange={e=>setForm({...form,price_from:e.target.value})} className="w-full p-2 bg-black/40 border border-white/15" />
              <input placeholder="Срок" value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})} className="w-full p-2 bg-black/40 border border-white/15" />
              <input placeholder="Ссылка на демо" value={form.demo_url} onChange={e=>setForm({...form,demo_url:e.target.value})} className="w-full p-2 bg-black/40 border border-white/15" />
              <input placeholder="Картинки через запятую (например /fen.png)" value={form.images} onChange={e=>setForm({...form,images:e.target.value})} className="w-full p-2 bg-black/40 border border-white/15" />
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.featured} onChange={e=>setForm({...form,featured:e.target.checked})} /> На главной</label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.published} onChange={e=>setForm({...form,published:e.target.checked})} /> Опубликовано</label>
              <div className="flex gap-2">
                <button className="bg-accent text-ink px-6 py-2 font-bold">СОХРАНИТЬ</button>
                {form.id && <button type="button" onClick={()=>setForm({ id:null, number:'', title:'', category:'', tagline:'', description:'', tags:'', price_from:'', duration:'', demo_url:'', images:'', featured:false, published:true, sort_order:0 })} className="border border-white/20 px-4 py-2 text-sm">Сброс</button>}
              </div>
            </form>

            <div className="space-y-3 max-h-[70vh] overflow-auto">
              {projects.map(p=>(
                <div key={p.id} className="border border-white/10 p-4 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs opacity-60">#{String(p.number).padStart(2,'0')} · {p.category}</div>
                    <div className="font-display text-xl">{p.title}</div>
                    <div className="text-xs opacity-60 mt-1">{p.featured?'★ на главной':''} {p.published?'':'· скрыто'}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={()=>editProject(p)} className="border border-white/20 px-3 py-1 text-xs">Изменить</button>
                    <button onClick={()=>delProject(p.id)} className="border border-red-400/40 text-red-300 px-3 py-1 text-xs">Удалить</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==='reviews' && (
          <div className="mt-8 space-y-3">
            {reviews.length===0 && <p className="opacity-60">Отзывов нет.</p>}
            {reviews.map(r=>(
              <div key={r.id} className="border border-white/10 p-4">
                <div className="text-xs opacity-60">Работа #{r.projects?.number} — {r.projects?.title}</div>
                <div className="text-accent text-lg">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div>
                <div className="mt-2">{r.text}</div>
                <div className="text-sm opacity-60 mt-1">— {r.author} · статус: <b className="text-white">{r.status}</b></div>
                <div className="flex gap-2 mt-3">
                  <button onClick={()=>moderate(r.id,'approved')} className="bg-green-600 px-3 py-1 text-sm">Одобрить</button>
                  <button onClick={()=>moderate(r.id,'rejected')} className="bg-red-600 px-3 py-1 text-sm">Отклонить</button>
                  <button onClick={()=>moderate(r.id,'pending')} className="border border-white/20 px-3 py-1 text-sm">В ожидание</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab==='settings' && (
          <form onSubmit={saveSettings} className="mt-8 space-y-8 max-w-4xl">
            <div className="grid md:grid-cols-2 gap-4">
              <label className="block text-sm">Акция до (ISO дата)
                <input value={settings.promoUntil||''} onChange={e=>setSettings({...settings,promoUntil:e.target.value})} className="mt-1 w-full p-2 bg-black/40 border border-white/15" />
              </label>
              <label className="block text-sm">Telegram ссылка
                <input value={settings.links?.telegram||''} onChange={e=>setSettings({...settings,links:{...(settings.links||{}),telegram:e.target.value}})} className="mt-1 w-full p-2 bg-black/40 border border-white/15" />
              </label>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-2xl">Услуги</h3>
                <button type="button" onClick={addService} className="bg-accent text-ink px-4 py-2 text-xs font-bold">+ ДОБАВИТЬ УСЛУГУ</button>
              </div>
              <div className="space-y-3">
                {services.map((s, i) => (
                  <div key={s.id || i} className="grid md:grid-cols-12 gap-2 border border-white/10 p-3">
                    <input className="md:col-span-4 p-2 bg-black/40 border border-white/15" placeholder="Название" value={s.title} onChange={e=>updateService(i,'title',e.target.value)} />
                    <input className="md:col-span-2 p-2 bg-black/40 border border-white/15" placeholder="Цена" type="number" value={s.price} onChange={e=>updateService(i,'price',e.target.value)} />
                    <input className="md:col-span-5 p-2 bg-black/40 border border-white/15" placeholder="Описание" value={s.note} onChange={e=>updateService(i,'note',e.target.value)} />
                    <button type="button" onClick={()=>removeService(i)} className="md:col-span-1 border border-red-400/40 text-red-300 px-2">×</button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-2xl mb-3">Пакеты (JSON)</h3>
              <textarea rows={12} value={JSON.stringify(packages, null, 2)} onChange={e=>{ try { setPackages(JSON.parse(e.target.value)); } catch {} }} className="w-full p-3 bg-black/40 border border-white/15 font-mono text-xs" />
            </div>

            <button className="bg-accent text-ink px-6 py-3 font-bold">СОХРАНИТЬ НАСТРОЙКИ</button>
          </form>
        )}
      </div>
    </div>
  );
}