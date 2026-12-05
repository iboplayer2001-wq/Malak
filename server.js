// خادم مثال لربط تطبيق TM بتطبيقكم: بدون أي مكتبات، يعمل بـ Node 18+
//   TOKEN=سر-التطبيق ADMIN_KEY=سر-الإدارة node server.js
// ثم أرسل إشعاراً:
//   curl -X POST http://localhost:8787/send -H "X-Admin-Key: سر-الإدارة" -H "Content-Type: application/json" \
//        -d '{"title":"موعد الامتحان","body":"الامتحان غداً الساعة 9","type":"warn","from":"الإدارة"}'
// وفي TM: الإشعارات ← الربط ← العنوان http://localhost:8787/notifications (أو https لخادمكم الحقيقي) والـ Token نفسه.
const http = require('http'), fs = require('fs');
const PORT = +process.env.PORT || 8787, TOKEN = process.env.TOKEN || '', ADMIN = process.env.ADMIN_KEY || 'change-me', FILE = process.env.DB || 'notifications.json';
let db = { seq: 0, items: [] };
try { db = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch (_) {}
const persist = () => fs.writeFile(FILE, JSON.stringify(db), () => {});
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-Admin-Key', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Max-Age': '600' };
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...cors }); res.end(JSON.stringify(obj)); };
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  // ---- التطبيق (TM) يسأل عن الجديد ----
  if (req.method === 'GET' && u.pathname === '/notifications') {
    if (TOKEN && req.headers.authorization !== 'Bearer ' + TOKEN) return send(res, 401, { error: 'bad token' });
    const after = +u.searchParams.get('after') || 0, dev = u.searchParams.get('device') || '';
    const items = db.items.filter(x => x.id > after && (!x.to || x.to === dev)).slice(0, 100);
    return send(res, 200, { items, cursor: String(db.seq) });
  }
  // ---- تطبيقكم يرسل إشعاراً ----
  if (req.method === 'POST' && u.pathname === '/send') {
    if (req.headers['x-admin-key'] !== ADMIN) return send(res, 401, { error: 'bad admin key' });
    let b = ''; req.on('data', c => { b += c; if (b.length > 1e5) req.destroy(); });
    req.on('end', () => {
      let j; try { j = JSON.parse(b); } catch (_) { return send(res, 400, { error: 'bad json' }); }
      if (!j.title && !j.body) return send(res, 400, { error: 'title or body required' });
      const n = { id: ++db.seq, title: j.title || '', body: j.body || '', type: j.type || 'info', from: j.from || '', link: j.link || '', to: j.to || '', time: new Date().toISOString() };
      db.items.push(n); db.items = db.items.slice(-1000); persist(); send(res, 201, n);
    });
    return;
  }
  send(res, 404, { error: 'not found' });
}).listen(PORT, () => console.log('notifications server on :' + PORT));
