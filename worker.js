// خادم إشعارات TM على Cloudflare Workers (مجاني).
// الربط المطلوب (Settings ← Bindings): KV namespace باسم المتغير NOTIFS، وسرّ (Secret) باسم ADMIN_KEY.
// الإحصاءات: التطبيق يرسل POST /ping مرة يومياً (معرّف جهاز عشوائي + رقم الإصدار، وأسماء الملازم فقط إن وافق المستخدم)، وتقرؤها من صفحة /admin (زر الإحصاءات) أو GET /api/stats.
// اختياري: سرّ (Secret) باسم READ_TOKEN لحماية قراءة /notifications (يكتبه المستخدم في خانة Token بالتطبيق).
// التطبيق يقرأ:  GET /notifications        صفحة الإرسال: /admin
const TYPES = ['info', 'success', 'warn', 'urgent'], KEEP = 200;
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-Admin-Key', 'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS', 'Access-Control-Max-Age': '600' };
const json = (obj, code = 200, extra = {}) => new Response(JSON.stringify(obj), { status: code, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS, ...extra } });
const load = async env => { try { return (await env.NOTIFS.get('db', 'json')) || { seq: 0, items: [] }; } catch (_) { return { seq: 0, items: [] }; } };
const same = (a, b) => { a = String(a || ''); b = String(b || ''); let d = a.length ^ b.length; for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0); return d === 0; };
const authed = (req, env) => !!env.ADMIN_KEY && same(req.headers.get('X-Admin-Key'), env.ADMIN_KEY);
const clip = (v, n) => String(v == null ? '' : v).slice(0, n);
// عدّاد خفيف في ذاكرة الحافة لتخفيف الإساءة (يعمل بأفضل جهد؛ قد لا يعمل على نطاق workers.dev فيُتجاوز بصمت)
const bump = async (ctx, key, ttl) => { try { const c = caches.default, k = new Request('https://tm-limit.invalid/' + key); const h = await c.match(k); const n = h ? (parseInt(await h.text()) || 0) + 1 : 1; ctx.waitUntil(c.put(k, new Response(String(n), { headers: { 'Cache-Control': 'max-age=' + ttl } })).catch(() => {})); return n; } catch (_) { return 1; } };
const bytes = o => new TextEncoder().encode(JSON.stringify(o)).length;

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url), p = url.pathname.replace(/\/+$/, '') || '/';
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });

    // ---- التطبيق يسأل عن الجديد (يُخزَّن 15 ثانية على حافة Cloudflare لتخفيف الضغط) ----
    if (req.method === 'GET' && p === '/notifications') {
      // حماية القراءة (اختيارية): إن وُجد سرّ READ_TOKEN في Cloudflare يجب أن يرسل التطبيق نفس القيمة في خانة Token.
      // إن لم يوجد السرّ يبقى المسار مفتوحاً كما كان. الفحص يتم قبل ذاكرة الحافة حتى لا يتجاوزه أحد.
      if (env.READ_TOKEN) {
        const m = /^Bearer\s+(.+)$/i.exec(req.headers.get('Authorization') || '');
        if (!m || !same(m[1].trim(), env.READ_TOKEN)) return json({ error: 'Token غير صحيح' }, 401);
      }
      const after = Math.max(0, parseInt(url.searchParams.get('after')) || 0);
      const key = new Request(url.origin + '/__c?after=' + after), cache = caches.default;
      const hit = await cache.match(key);
      if (hit) return new Response(hit.body, { status: 200, headers: { ...Object.fromEntries(hit.headers), ...CORS } });
      const db = await load(env);
      // أول مرة (بلا مؤشر) نعطي آخر 20 فقط، وبعدها الجديد فقط
      const items = (after ? db.items.filter(x => x.id > after) : db.items.slice(-20)).slice(-50).map(({ id, title, body, type, from, link, time }) => ({ id, title, body, type, from, link, time }));
      const res = json({ items, cursor: String(db.seq) }, 200, { 'Cache-Control': 'public, max-age=15' });
      ctx.waitUntil(cache.put(key, res.clone()));
      return res;
    }

    // ---- إحصاءات الاستخدام: التطبيق يرسل نبضة واحدة يومياً (معرّف عشوائي لا يدل على صاحبه) ----
    if (req.method === 'POST' && p === '/ping') {
      let j; try { j = await req.json(); } catch (_) { return json({ ok: false }, 400); }
      const dev = clip(j && j.device, 24);
      if (!/^d-[a-z0-9]{6,20}$/i.test(dev)) return json({ ok: false }, 400);
      const ip = req.headers.get('CF-Connecting-IP') || '';
      if (await bump(ctx, 'ip/' + ip + '/' + Math.floor(Date.now() / 3600000), 3600) > 60) return json({ ok: true, skipped: 1 });
      if (await bump(ctx, 'dev/' + dev, 72000) > 1) return json({ ok: true, skipped: 1 });
      const share = j.share === true;
      const docs = share && Array.isArray(j.docs) ? j.docs.slice(0, 8).map(x => ({ n: clip(x && x.n, 40).trim(), c: Math.min(999, Math.max(1, parseInt(x && x.c) || 1)) })).filter(x => x.n) : [];
      const mins = share ? Math.min(2880, Math.max(0, parseInt(j.m) || 0)) : 0;
      const meta = { t: Date.now(), v: clip(j.v, 8), s: share ? 1 : 0, u: mins, d: docs };
      while (docs.length && bytes(meta) > 900) docs.pop();
      await env.NOTIFS.put('dev:' + dev, '1', { expirationTtl: 60 * 86400, metadata: meta });
      return json({ ok: true });
    }

    // ---- الإدارة: كلها تحتاج ADMIN_KEY ----
    if (p === '/api/send' && req.method === 'POST') {
      if (!authed(req, env)) return json({ error: 'كلمة السر غير صحيحة' }, 401);
      let j; try { j = await req.json(); } catch (_) { return json({ error: 'بيانات غير صالحة' }, 400); }
      const title = clip(j.title, 160).trim(), body = clip(j.body, 4000).trim();
      if (!title && !body) return json({ error: 'اكتب عنواناً أو نصاً' }, 400);
      let link = clip(j.link, 600).trim(); if (link && !/^https:\/\//i.test(link)) return json({ error: 'الرابط يجب أن يبدأ بـ https://' }, 400);
      const db = await load(env), n = { id: ++db.seq, title, body, type: TYPES.includes(j.type) ? j.type : 'info', from: clip(j.from, 60).trim(), link, time: new Date().toISOString() };
      db.items.push(n); db.items = db.items.slice(-KEEP);
      await env.NOTIFS.put('db', JSON.stringify(db));
      return json(n, 201);
    }
    if (p === '/api/stats' && req.method === 'GET') {
      if (!authed(req, env)) return json({ error: 'كلمة السر غير صحيحة' }, 401);
      let keys = [], cursor, pages = 0;
      do { const r = await env.NOTIFS.list({ prefix: 'dev:', cursor, limit: 1000 }); keys = keys.concat(r.keys); cursor = r.list_complete ? undefined : r.cursor; } while (cursor && ++pages < 20);
      const now = Date.now(), H = 36e5, st = { total: keys.length, d1: 0, d7: 0, d30: 0, sharing: 0, sharingActive: 0, avgMin: 0, versions: {}, docs: [] }, agg = {}; let sumMin = 0;
      keys.forEach(k => {
        const m = k.metadata || {}, age = now - (m.t || 0);
        if (age < 36 * H) st.d1++; if (age < 7.5 * 24 * H) st.d7++; if (age < 30.5 * 24 * H) st.d30++;
        if (m.v) st.versions[m.v] = (st.versions[m.v] || 0) + 1;
        if (m.s) { st.sharing++; if (age < 36 * H) { st.sharingActive++; sumMin += m.u || 0; } (m.d || []).forEach(x => { const a = agg[x.n] || (agg[x.n] = { n: x.n, devices: 0, opens: 0 }); a.devices++; a.opens += x.c || 1; }); }
      });
      st.avgMin = st.sharingActive ? Math.round(sumMin / st.sharingActive) : 0;
      st.docs = Object.values(agg).sort((a, b) => b.devices - a.devices || b.opens - a.opens).slice(0, 30);
      return json(st);
    }
    if (p === '/api/list' && req.method === 'GET') {
      if (!authed(req, env)) return json({ error: 'كلمة السر غير صحيحة' }, 401);
      return json({ items: (await load(env)).items.slice().reverse().slice(0, 50) });
    }
    if (p === '/api/delete' && req.method === 'DELETE') {
      if (!authed(req, env)) return json({ error: 'كلمة السر غير صحيحة' }, 401);
      const id = parseInt(url.searchParams.get('id')), db = await load(env);
      db.items = db.items.filter(x => x.id !== id); await env.NOTIFS.put('db', JSON.stringify(db));
      return json({ ok: true });
    }
    if (p === '/admin') return new Response(ADMIN, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer' } });
    if (p === '/') return new Response('TM notifications OK', { headers: CORS });
    return json({ error: 'not found' }, 404);
  }
};

const ADMIN = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>إرسال إشعار — TM</title>
<style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;font:16px/1.6 system-ui,"Segoe UI",Tahoma,sans-serif;background:#0b0d12;color:#eee;padding:18px}
main{max-width:560px;margin:0 auto}h1{font-size:22px;margin:6px 0 16px}label{display:block;margin:12px 0 4px;color:#cdbdf5;font-size:14px}
input,textarea,select{width:100%;background:#2a1f52;color:#fff;border:1px solid #4a3a8a;border-radius:12px;padding:11px 12px;font:inherit}textarea{min-height:120px;resize:vertical}
button{font:inherit;border:0;border-radius:22px;min-height:46px;padding:0 20px;background:linear-gradient(135deg,#ff6fb5,#a06bff 55%,#5b9bff);color:#fff;font-weight:600;cursor:pointer}button.s{background:#2a1f52;font-weight:400;min-height:34px;padding:0 12px}
button:disabled{opacity:.5}.row{display:flex;gap:10px}.row>*{flex:1}#msg{margin:12px 0;padding:10px 12px;border-radius:10px;background:#2a1f52;min-height:44px}#msg.ok{color:#86efac}#msg.bad{color:#fda4af}
.card{background:#1a1c22;border-radius:14px;padding:10px 12px;margin:8px 0;border-inline-start:4px solid var(--c)}.card b{display:block}.card small{color:#a99bd6}.card p{margin:4px 0;white-space:pre-wrap;overflow-wrap:anywhere;color:#ddd}
.top{display:flex;justify-content:space-between;align-items:center;gap:8px}
</style></head><body><main>
<h1>🔔 إرسال إشعار إلى مستخدمي TM</h1>
<label for="key">كلمة سر الإدارة</label><input id="key" type="password" autocomplete="current-password">
<label for="title">العنوان</label><input id="title" maxlength="160" placeholder="مثال: موعد الامتحان">
<label for="body">النص</label><textarea id="body" maxlength="4000" placeholder="اكتب الرسالة هنا"></textarea>
<div class="row"><div><label for="type">النوع</label><select id="type"><option value="info">عادي</option><option value="success">نجاح</option><option value="warn">تنبيه</option><option value="urgent">عاجل</option></select></div>
<div><label for="from">اسم المرسل (اختياري)</label><input id="from" maxlength="60" placeholder="الإدارة"></div></div>
<label for="link">رابط (اختياري، https)</label><input id="link" dir="ltr" placeholder="https://">
<p style="margin:16px 0 0"><button id="send" style="width:100%">إرسال إلى الجميع</button></p><div id="msg" role="status"></div>
<div class="top"><h2 style="font-size:17px;margin:14px 0 4px">آخر الرسائل المرسلة</h2><button class="s" id="reload">تحديث</button></div><div id="list"></div>
<div class="top"><h2 style="font-size:17px;margin:22px 0 4px">📊 الإحصاءات</h2><button class="s" id="stat">عرض</button></div><div id="stats"></div></main>
<script>
const $=id=>document.getElementById(id),C={info:'#5b9bff',success:'#4ade80',warn:'#facc15',urgent:'#ff4d6d'};
try{$('key').value=sessionStorage.getItem('k')||''}catch(_){}
const say=(t,c)=>{$('msg').textContent=t;$('msg').className=c||''};
const call=(path,opt={})=>fetch(path,{...opt,headers:{'X-Admin-Key':$('key').value,'Content-Type':'application/json'}}).then(async r=>{const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||('خطأ '+r.status));return j});
async function list(){try{const d=await call('/api/list');const box=$('list');box.textContent='';
 d.items.forEach(x=>{const c=document.createElement('div');c.className='card';c.style.setProperty('--c',C[x.type]||C.info);
  const b=document.createElement('b');b.textContent=x.title||'(بدون عنوان)';const p=document.createElement('p');p.textContent=x.body;const s=document.createElement('small');s.textContent=new Date(x.time).toLocaleString('ar-EG')+(x.from?' — '+x.from:'');
  const del=document.createElement('button');del.className='s';del.textContent='حذف';del.onclick=async()=>{if(!confirm('حذف هذه الرسالة؟'))return;try{await call('/api/delete?id='+x.id,{method:'DELETE'});list()}catch(e){say(e.message,'bad')}};
  c.append(b,p,s,document.createElement('br'),del);box.append(c)});if(!d.items.length)box.textContent='لا توجد رسائل بعد.'}catch(e){$('list').textContent=''}}
$('send').onclick=async()=>{const b=$('send');b.disabled=true;say('جارٍ الإرسال…');
 try{await call('/api/send',{method:'POST',body:JSON.stringify({title:$('title').value,body:$('body').value,type:$('type').value,from:$('from').value,link:$('link').value})});
  try{sessionStorage.setItem('k',$('key').value)}catch(_){}say('✅ أُرسلت. ستصل للمستخدمين خلال 5 دقائق تقريباً (حسب فترة الفحص عندهم).','ok');$('title').value=$('body').value=$('link').value='';list()}
 catch(e){say(e.message,'bad')}b.disabled=false};
$('stat').onclick=async()=>{const box=$('stats');box.textContent='جارٍ التحميل…';try{const d=await call('/api/stats');box.textContent='';
 const row=(a,b)=>{const p=document.createElement('p');p.style.margin='4px 0';p.textContent=a+': '+b;box.append(p)};
 row('إجمالي الأجهزة (آخر 60 يوماً)',d.total);row('نشطة خلال 24 ساعة',d.d1);row('نشطة خلال 7 أيام',d.d7);row('نشطة خلال 30 يوماً',d.d30);row('وافقت على المشاركة',d.sharing);row('متوسط مدة الاستخدام (دقيقة، آخر نبضة، ممن وافقوا)',d.avgMin);
 const v=Object.keys(d.versions).sort().map(k=>'v'+k+' ← '+d.versions[k]).join('، ');if(v)row('الإصدارات',v);
 const h=document.createElement('h3');h.style.cssText='font-size:15px;margin:12px 0 4px';h.textContent='الملازم الأكثر فتحاً (ممن وافقوا على المشاركة فقط)';box.append(h);
 d.docs.forEach(x=>{const c=document.createElement('div');c.className='card';c.style.setProperty('--c','#a06bff');const b=document.createElement('b');b.textContent=x.n;const s=document.createElement('small');s.textContent=x.devices+' جهاز — '+x.opens+' فتحة';c.append(b,s);box.append(c)});
 if(!d.docs.length){const p=document.createElement('p');p.textContent='لا توجد بيانات بعد.';box.append(p)}
 try{sessionStorage.setItem('k',$('key').value)}catch(_){}}catch(e){box.textContent=e.message}};
$('reload').onclick=list;$('key').onchange=list;if($('key').value)list();
</script></body></html>`;
