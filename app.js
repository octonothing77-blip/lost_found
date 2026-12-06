const SB_URL = 'https://ufwqjvvhbbvajqitkttq.supabase.co';
const SB_KEY = 'sb_publishable_uK0atuLrYfLnFuNoJI2Vjw_c9oTNMh8'; // нийтийн түлхүүр, браузерт байж болно
const MAIN_ADMIN = 'octo.nothing77@gmail.com', PER = 9;
const sb = supabase.createClient(SB_URL, SB_KEY);
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const enc = encodeURIComponent;

// ---------- Icons ----------
const IC = {
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 9.7-9.7M16 7l3 3M14 9l2 2"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
  box: '<path d="M21 8v13H3V8M1 3h22v5H1zM10 12h4"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  chart: '<path d="M3 3v18h18M7 15l4-4 3 3 5-6"/>',
  flag: '<path d="M4 22V4M4 4h14l-2 4 2 4H4"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 7 10-7"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  dash: '<rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  fb: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  ig: '<rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  yt: '<path d="M22.5 7.2a3 3 0 0 0-2.1-2.1C18.5 4.6 12 4.6 12 4.6s-6.5 0-8.4.5A3 3 0 0 0 1.5 7.2 31 31 0 0 0 1 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.4.5 8.4.5s6.5 0 8.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23 12a31 31 0 0 0-.5-4.8z"/><path d="m10 15 5-3-5-3z"/>',
  img: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5-5 4 4 3-3 4 4"/>'
};
const I = (n, c = '') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const THEME_BTN = '<button class="icon-btn" data-theme-toggle aria-label="Гэрэл / харанхуй горим" title="Горим солих"><svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>';
const pwf = (id, name, ac, extra = '') => `<div class="pw"><input id="${id}" type="password" name="${name}" required ${extra} autocomplete="${ac}"><button type="button" class="pw-t" data-pw>Харах</button></div>`;

// ---------- Constants / helpers ----------
const KL = { lost: 'Алдсан', found: 'Олсон', donate: 'Хандив' };
// Олсон зүйл 1 сарын дотор эзэнтэй нь холбогдоогүй бол автоматаар хандивын хэсэгт шилжинэ
const CUT = () => new Date(Date.now() - 30 * 864e5).toISOString();
const isExp = p => p.kind === 'found' && p.status === 'active' && new Date(p.created_at) < new Date(CUT());
const isDon = p => p.kind === 'donate' || isExp(p);
const PL = p => p.kind === 'donate' ? 'Байршил' : KL[p.kind] + ' газар';
const img = n => sb.storage.from('uploads').getPublicUrl(n).data.publicUrl;
const dt = v => { try { return new Date(v).toLocaleString('sv', { timeZone: 'Asia/Ulaanbaatar' }).slice(0, 16); } catch { return ''; } };
const COLS = 'id,user_id,kind,title,place,event_date,description,image,status,hidden,created_at,category,profiles(name)';
const CATS_DEFAULT = ['Утас, цахилгаан бараа', 'Түлхүүр', 'Цүнх, түрийвч', 'Хувцас, гутал', 'Баримт бичиг, карт', 'Ном, дэвтэр', 'Үнэт эдлэл', 'Бусад'];
let CATS = CATS_DEFAULT, me = null, flash = null;
const catOpts = (sel, all) => `<option value="">${all || 'Ангилал сонгох'}</option>` + CATS.map(c => `<option ${c === sel ? 'selected' : ''}>${esc(c)}</option>`).join('');
const qsOf = o => Object.entries(o).filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '').map(([k, v]) => k + '=' + enc(String(v).trim())).join('&');

function toast(cat, text) {
  let w = $('#toasts');
  if (!w) { w = document.createElement('div'); w.id = 'toasts'; w.setAttribute('aria-live', 'polite'); document.body.appendChild(w); }
  const t = document.createElement('div'); t.className = 'toast ' + cat; t.setAttribute('role', cat === 'error' ? 'alert' : 'status'); t.textContent = text; w.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 4300);
}
const msg = (cat, text) => toast(cat, text);

// ---------- UI helpers ----------
const badge = p => p.status === 'resolved' ? '<span class="badge badge-done">Шийдэгдсэн</span>' : isDon(p) ? '<span class="badge badge-donate">Хандив</span>' : `<span class="badge badge-${p.kind}">${KL[p.kind]}</span>`;
const thumb = p => `<div class="thumb">${p.image ? `<img src="${img(p.image)}" alt="${esc(p.title)}" loading="lazy">` : `<div class="thumb-ph">${I('img')}Зураггүй</div>`}</div>`;
const card = p => {
  const k = isDon(p) ? 'donate' : p.kind;
  return `<a class="card card-${k}" href="post.html?id=${p.id}">${thumb(p)}<div class="card-top">${badge(p)}${p.category ? `<span class="badge badge-cat">${esc(p.category)}</span>` : ''}</div>
    <h3>${esc(p.title)}</h3><ul class="card-meta"><li>${I('pin')}<span>${esc(PL(p))}: ${esc(p.place)}</span></li><li>${I('cal')}<span>${esc(p.event_date)}</span></li></ul>
    <div class="card-foot"><span class="btn btn-sm ${k === 'found' ? 'btn-turq' : 'btn-blue'}">Дэлгэрэнгүй харах</span></div></a>`;
};
const pager = (pg, pages, base) => {
  if (pages < 2) return '';
  const sep = base.includes('?') ? '&' : '?', a = (n, t) => `<a href="${base}${sep}p=${n}">${t}</a>`;
  let h = '<nav class="pager" aria-label="Хуудаслалт">' + (pg > 1 ? a(pg - 1, '&laquo;') : '');
  for (let n = 1; n <= pages; n++) {
    if (n === pg) h += `<span class="cur">${n}</span>`;
    else if (n === 1 || n === pages || Math.abs(n - pg) <= 2) h += a(n, n);
    else if (Math.abs(n - pg) === 3) h += '<span>…</span>';
  }
  return h + (pg < pages ? a(pg + 1, '&raquo;') : '') + '</nav>';
};
const err = (code, title, text) => `<div class="container error-page"><div class="code">${code}</div><h1>${title}</h1><p class="muted">${text}</p><a class="btn" href="index.html">Нүүр хуудас руу</a></div>`;
const page = h => `<div class="page"><div class="container">${h}</div></div>`;
const empty = t => `<div class="empty"><p>${t}</p></div>`;
const skel = () => `<div class="page"><div class="container"><div class="sk sk-h"></div><div class="skel-grid">${'<div class="card"><div class="sk sk-img"></div><div class="sk sk-line"></div><div class="sk sk-line s"></div></div>'.repeat(6)}</div></div></div>`;
// <base href="../"> ашигласан admin/ хавтсанд ч замууд root-оос тооцогдоно
const cur = () => location.href.split('#')[0].slice(document.baseURI.split(/[?#]/)[0].replace(/[^/]*$/, '').length) || 'index.html';
const go = (path, f) => {
  try { if (f) sessionStorage.setItem('fl', JSON.stringify(f)); } catch {}
  if (path === cur()) location.reload(); else location.href = path;
};
const need = () => { if (!me) { go('login.html?next=' + enc(cur()), ['error', 'Эхлээд нэвтэрнэ үү.']); return false; } return true; };

// ---------- Data ----------
async function loadMe() {
  me = null;
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return;
  const { data } = await sb.from('profiles').select('id,name,role,is_blocked').eq('id', session.user.id).maybeSingle();
  if (data && !data.is_blocked) me = { ...data, email: session.user.email };
  else { await sb.auth.signOut(); flash = ['error', 'Таны эрх хаагдсан байна.']; }
}
async function loadCats() {
  try { const { data, error } = await sb.from('categories').select('name').order('sort').order('name'); if (!error && data && data.length) CATS = data.map(x => x.name); } catch {}
}
async function listPosts({ kind, q, status, hidden, uid, fresh, donation, cat, reviewed, since, page = 1, per = PER, cols }) {
  let b = sb.from('posts').select(cols || (me ? COLS + ',contact' : COLS), { count: 'exact' });
  if (kind) b = b.eq('kind', kind);
  // fresh: хандив болон 1 сараас өнгөрсөн олсон зүйлийг хасна; donation: зөвхөн тэдгээрийг харуулна
  if (fresh) b = b.neq('kind', 'donate').or(`kind.neq.found,created_at.gte.${CUT()}`);
  if (donation) b = b.or(`kind.eq.donate,and(kind.eq.found,created_at.lt.${CUT()})`);
  if (status) b = b.eq('status', status);
  if (hidden !== undefined) b = b.eq('hidden', hidden);
  if (uid) b = b.eq('user_id', uid);
  if (cat) b = b.eq('category', cat);
  if (reviewed !== undefined) b = b.eq('reviewed', reviewed);
  if (since) b = b.gte('created_at', since);
  q = (q || '').replace(/[,()*%_"\\&#]/g, ' ').trim().slice(0, 80);
  if (q) b = b.or(`title.ilike.*${q}*,place.ilike.*${q}*,description.ilike.*${q}*`);
  const from = (page - 1) * per;
  const { data, count } = await b.order('id', { ascending: false }).range(from, from + per - 1);
  return { rows: data || [], total: count || 0, pages: Math.max(1, Math.ceil((count || 0) / per)) };
}
const cnt = async f => (await f(sb.from('posts').select('id', { count: 'exact', head: true }))).count || 0;
const cntT = async (t, f) => (await f(sb.from(t).select('id', { count: 'exact', head: true }))).count || 0;
const shrink = f => new Promise((ok, no) => {
  const i = new Image();
  i.onload = () => {
    const s = Math.min(1, 1280 / Math.max(i.width, i.height)), c = document.createElement('canvas');
    c.width = Math.round(i.width * s); c.height = Math.round(i.height * s);
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height);
    c.toBlob(b => b ? ok(b) : no(), 'image/jpeg', .85);
  };
  i.onerror = no; i.src = URL.createObjectURL(f);
});

const digits = v => String(v || '').replace(/\D/g, '');
// нэвтрэх: имэйл / утасны дугаар -> имэйл
async function loginEmail(id) {
  id = (id || '').trim();
  if (id.includes('@')) return id.toLowerCase();
  const { data } = await sb.rpc('login_email', { ident: id });
  return data || null;
}

// ---------- Listing pages ----------
async function browse(o, qs) {
  const q = qs.get('q') || '', c = qs.get('c') || '', k = o.kind || qs.get('k') || '', p = +qs.get('p') || 1;
  const r = await listPosts({ kind: k || undefined, donation: o.donation, fresh: !o.donation, q, cat: c, status: 'active', hidden: false, page: p });
  const ps = qsOf({ q, c, k: o.kind ? '' : k }), base = o.base + (ps ? '?' + ps : '');
  const kindSel = o.kind || o.donation ? '' : `<select name="k" aria-label="Төрөл"><option value="">Бүх төрөл</option><option value="lost" ${k === 'lost' ? 'selected' : ''}>Алдсан</option><option value="found" ${k === 'found' ? 'selected' : ''}>Олсон</option></select>`;
  return page(`<div class="title-row"><h1 class="section-title">${o.title}</h1>${o.cta ? `<a class="btn btn-turq" href="${o.cta[0]}">${o.cta[1]}</a>` : ''}</div>${o.note ? `<div class="note">${o.note}</div>` : ''}
    <form class="search" data-f="search" data-to="${o.base}" role="search"><input type="search" name="q" value="${esc(q)}" placeholder="Нэр, газар, тайлбараар хайх…" aria-label="Хайх"><select name="c" aria-label="Ангилал">${catOpts(c, 'Бүх ангилал')}</select>${kindSel}<button class="btn btn-blue" type="submit">Хайх</button>${q || c || k ? `<a class="btn btn-outline" href="${o.base}">Цэвэрлэх</a>` : ''}</form>` +
    (r.rows.length ? `<div class="grid">${r.rows.map(card).join('')}</div>${pager(Math.min(p, r.pages), r.pages, base)}`
      : empty(q || c ? `Хайлтад тохирох мэдээлэл олдсонгүй.` : o.empty)));
}

// ---------- Routes ----------
const R = {
  async '' () {
    const [lost, found, tot, back, usr, win, stories] = await Promise.all([
      listPosts({ kind: 'lost', status: 'active', hidden: false, fresh: true, per: 3 }),
      listPosts({ kind: 'found', status: 'active', hidden: false, fresh: true, per: 3 }),
      cnt(b => b.eq('hidden', false)), cnt(b => b.eq('hidden', false).eq('status', 'resolved')),
      cntT('profiles', b => b.eq('is_blocked', false)), cnt(b => b.eq('hidden', false).eq('status', 'resolved').eq('kind', 'lost')),
      listPosts({ status: 'resolved', hidden: false, per: 3 })]);
    const tile = (ic, n, t) => `<div class="stat-tile"><div class="stat-ico">${I(ic)}</div><div><b data-count="${n}">0</b><span>${t}</span></div></div>`;
    const grid = (rows, txt) => rows.length ? `<div class="grid reveal">${rows.map(card).join('')}</div>` : `<div class="reveal">${empty(txt)}</div>`;
    return `<section class="hero"><div class="container hero-grid"><div>
      <span class="eyebrow"><i>${I('sparkle')}</i>Сургуулийн Lost &amp; Found платформ</span>
      <h1>Lost Something? <span>Let's Find It Together.</span></h1>
      <p class="lead">Алдсан зүйлээ олох, олсон зүйлээ эзэнд нь буцаах хамгийн хялбар арга.</p>
      <form class="hero-search" data-f="hsearch" role="search"><div class="hs">${I('search')}<input type="search" name="q" placeholder="Нэр, түлхүүр үгээр хайх…" aria-label="Хайх үг"></div>
        <div class="hs"><select name="c" aria-label="Ангилал">${catOpts('', 'Бүх ангилал')}</select></div><button class="btn btn-turq" type="submit">Хайх</button></form>
      <div class="hero-actions"><a class="btn btn-lg" href="search.html">${I('search')}Эд зүйл хайх</a><a class="btn btn-lg btn-outline" href="report.html?kind=found">${I('box')}Олдсон зүйл бүртгүүлэх</a></div></div>
      <div class="hero-art" aria-hidden="true"><div class="orbit"></div><div class="orbit o2"></div><div class="logo-card"><img src="assets/logo.png" alt="" width="400" height="400"></div>
        <div class="chip c1">${I('pin')}</div><div class="chip c2">${I('key')}</div><div class="chip c3">${I('phone')}</div><div class="chip c4">${I('send')}</div></div></div></section>
      <section class="stats-band"><div class="container"><div class="stat-grid reveal">${tile('box', tot, 'Бүртгэгдсэн эд зүйлс')}${tile('check', back, 'Эзэндээ буцсан зүйлс')}${tile('users', usr, 'Идэвхтэй хэрэглэгчид')}${tile('sparkle', win, 'Амжилттай олдсон зүйлс')}</div></div></section>
      <section class="section"><div class="container"><div class="sec-head reveal"><div><h2>Сүүлд алдагдсан зүйлс</h2><p>Эзнээ хайж буй сүүлийн зарууд</p></div><a class="more" href="lost.html">Бүгдийг харах →</a></div>${grid(lost.rows, 'Одоогоор алдагдсан зүйлийн зар алга.')}</div></section>
      <section class="section alt"><div class="container"><div class="sec-head reveal"><div><h2>Сүүлд олдсон зүйлс</h2><p>Эзэн нь хүлээж буй олдворууд</p></div><a class="more" href="found.html">Бүгдийг харах →</a></div>${grid(found.rows, 'Одоогоор олдсон зүйлийн зар алга.')}</div></section>
      <section class="section" id="how"><div class="container"><div class="sec-head reveal"><div><h2>Хэрхэн ажилладаг вэ?</h2><p>Гуравхан алхамаар зүйлээ эзэнд нь буцаана</p></div></div>
        <div class="steps reveal"><div class="step-card"><div class="step-ico">${I('box')}<em>1</em></div><h3>Эд зүйлээ бүртгүүлэх</h3><p>Алдсан эсвэл олсон зүйлийнхээ нэр, газар, зургийг оруулж зар нийтэлнэ.</p></div>
        <div class="step-card"><div class="step-ico">${I('search')}<em>2</em></div><h3>Хайлт хийж, танилцах</h3><p>Нэр, ангиллаар хайж тохирох зарыг олж мэдээлэлтэй танилцана.</p></div>
        <div class="step-card"><div class="step-ico">${I('check')}<em>3</em></div><h3>Холбогдож, буцаан авах</h3><p>Эзэнтэй нь холбогдож зүйлээ буцаан авмагц зарыг «Шийдэгдсэн» болгоно.</p></div></div></div></section>
      <section class="section"><div class="container"><div class="sec-head reveal"><div><h2>Амжилтын түүхүүр</h2><p>Эзэндээ буцсан зүйлс</p></div></div>
        ${stories.rows.length ? `<div class="stories reveal">${stories.rows.map(p => `<article class="story"><p>${esc((p.description || `«${p.title}» эзэнтэйгээ амжилттай холбогдож, буцаагдлаа.`).slice(0, 140))}</p>
          <div class="story-by"><div class="avatar" aria-hidden="true">${esc((p.profiles?.name || '?').trim().charAt(0).toUpperCase())}</div><div><b>${esc(p.profiles?.name || 'Хэрэглэгч')}</b><span>${esc(p.title)} · ${esc(p.event_date)}</span></div></div></article>`).join('')}</div>`
          : `<div class="reveal">${empty('Амжилтын эхний түүхийг та бичээрэй — зүйлээ олсныхоо дараа зараа «Шийдэгдсэн» гэж тэмдэглэнэ үү.')}</div>`}</div></section>
      <section class="section"><div class="container"><div class="cta-band reveal"><h2>Таны алдсан зүйл хэн нэгэнд олдсон байж магадгүй!</h2><p>Хайлт хийж үзээрэй. Олдвол эзэнтэй нь шууд холбогдох боломжтой.</p><a class="btn btn-white btn-lg" href="search.html">Одоо хайж эхлэх</a></div></div></section>`;
  },
  async lost (_, qs) { return browse({ base: 'lost.html', kind: 'lost', title: 'Алдсан зүйлс', cta: ['report.html?kind=lost', '+ Алдсан зүйл мэдээлэх'], empty: 'Одоогоор алдсан зүйлийн мэдээлэл алга.' }, qs); },
  async found (_, qs) { return browse({ base: 'found.html', kind: 'found', title: 'Олдсон зүйлс', cta: ['report.html?kind=found', '+ Олсон зүйл мэдээлэх'], empty: 'Одоогоор олсон зүйлийн мэдээлэл алга.' }, qs); },
  async search (_, qs) { return browse({ base: 'search.html', title: 'Эд зүйл хайх', cta: ['report.html', '+ Мэдээлэх'], empty: 'Хайх үгээ оруулаад «Хайх» дарна уу, эсвэл ангиллаар шүүнэ үү.' }, qs); },
  async donate (_, qs) {
    return browse({ base: 'donate.html', donation: true, title: 'Хандив', cta: ['report.html?kind=donate', '+ Хандивлах'], empty: 'Одоогоор хандивын зүйл алга байна.',
      note: 'Өөрт хэрэггүй болсон зүйлээ хандивлаж болно. Мөн <strong>олсон зүйлийг 1 сарын дотор эзэн нь авахгүй бол</strong> автоматаар энэ хэсэгт шилжинэ. Хэрэгтэй зүйлээ олвол зар дээрх холбоо барих мэдээллээр холбогдоорой.' }, qs);
  },
  async post ([, id]) {
    const { data: p } = await sb.from('posts').select(me ? COLS + ',contact' : COLS).eq('id', +id || 0).maybeSingle();
    if (!p) return err(404, 'Хуудас олдсонгүй', 'Хайсан хуудас байхгүй эсвэл устгагдсан байна.');
    const dn = isDon(p), n = dn ? 'Хандив' : KL[p.kind], own = me && (me.id === p.user_id || me.role === 'admin'), ad = me && me.role === 'admin', other = me && me.id !== p.user_id;
    const cl = p.kind === 'lost' ? 'Би энэ зүйлийг олсон / мэдэж байна' : p.kind === 'found' && !dn ? 'Энэ зүйл минийх' : 'Энэ зүйлийг авах хүсэлт';
    return page(`<p><a href="${dn ? 'donate' : p.kind}.html">&larr; ${n} зүйлс рүү буцах</a></p>${isExp(p) ? '<div class="note">Энэ зүйлийг олсноос хойш 1 сарын дотор эзэн нь аваагүй тул <strong>хандивын хэсэгт</strong> шилжсэн.</div>' : ''}<div class="detail">
      <div class="photo">${p.image ? `<img src="${img(p.image)}" alt="${esc(p.title)}">` : thumb(p)}</div><div>
      ${badge(p)}${p.category ? ` <span class="badge badge-cat">${esc(p.category)}</span>` : ''}${p.hidden ? ' <span class="badge badge-hidden">Нуугдсан</span>' : ''}<h1>${esc(p.title)}</h1>
      <ul class="info"><li><b>${PL(p)}</b><span>${esc(p.place)}</span></li><li><b>Огноо</b><span>${esc(p.event_date)}</span></li>${p.category ? `<li><b>Ангилал</b><span>${esc(p.category)}</span></li>` : ''}
      <li><b>Оруулсан</b><span>${esc(p.profiles?.name)} · ${dt(p.created_at)}</span></li></ul>
      ${p.description ? `<p class="desc">${esc(p.description)}</p>` : ''}
      <div class="contact-box">${me ? `<span class="muted">Холбогдох:</span><strong>${esc(p.contact)}</strong>`
        : `Холбогдох мэдээллийг харахын тулд <a href="login.html?next=${enc('post.html?id=' + p.id)}">нэвтэрнэ үү</a> эсвэл <a href="register.html">бүртгүүлнэ үү</a>.`}</div>
      ${other ? `<details class="fold"><summary>${cl}</summary><form data-f="claim"><input type="hidden" name="post_id" value="${p.id}"><input type="hidden" name="to" value="${p.user_id}">
        <label for="cbody">Зарын эзэнд мэдэгдэл илгээх</label><textarea id="cbody" name="body" required minlength="2" maxlength="300" placeholder="Холбогдох утас, нотлох мэдээлэл…"></textarea><button class="btn btn-turq btn-sm" type="submit">Мэдэгдэл илгээх</button></form></details>
        <details class="fold"><summary>Гомдол өгөх</summary><form data-f="report"><input type="hidden" name="post_id" value="${p.id}"><label for="rbody">Гомдлын шалтгаан</label>
        <textarea id="rbody" name="reason" required minlength="3" maxlength="300" placeholder="Зохисгүй, давхардсан, буруу мэдээлэл…"></textarea><button class="btn btn-outline btn-sm" type="submit">Гомдол илгээх</button></form></details>` : ''}
      ${own ? `<div class="owner-actions"><a class="btn btn-outline btn-sm" href="edit.html?id=${p.id}">Засах</a>
        <button class="btn btn-green btn-sm" data-act="resolve" data-id="${p.id}" data-v="${p.status === 'resolved' ? 'active' : 'resolved'}">${p.status === 'resolved' ? 'Дахин идэвхжүүлэх' : 'Шийдэгдсэн гэж тэмдэглэх'}</button>
        ${ad ? `<button class="btn btn-outline btn-sm" data-act="hide" data-id="${p.id}" data-v="${p.hidden ? '0' : '1'}">${p.hidden ? 'Нийтэд харуулах' : 'Нуух'}</button>` : ''}
        <button class="btn btn-danger btn-sm" data-act="del" data-id="${p.id}" data-img="${esc(p.image || '')}" data-go="my.html" data-confirm="Энэ мэдээллийг бүр мөсөн устгах уу?">Устгах</button></div>` : ''}
      </div></div>`);
  },
  async report (_, qs) { if (!need()) return ''; return postForm(null, qs.get('kind')); },
  async edit ([, id]) {
    if (!need()) return '';
    const { data: p } = await sb.from('posts').select('*').eq('id', +id || 0).maybeSingle();
    if (!p || (p.user_id !== me.id && me.role !== 'admin')) return err(404, 'Хуудас олдсонгүй', 'Хайсан хуудас байхгүй эсвэл эрх хүрэхгүй байна.');
    return postForm(p);
  },
  async my () {
    if (!need()) return '';
    const { rows } = await listPosts({ uid: me.id, per: 100 });
    return page(`<div class="title-row"><h1 class="section-title">Миний оруулсан мэдээлэл</h1><a class="btn" href="report.html">+ Шинээр мэдээлэх</a></div>` +
      (rows.length ? `<div class="table-wrap"><table class="stack"><thead><tr><th>Төлөв</th><th>Зүйл</th><th>Газар</th><th>Огноо</th><th></th></tr></thead><tbody>${rows.map(p => `<tr>
        <td data-label="Төлөв">${badge(p)}${p.hidden ? ' <span class="badge badge-hidden">Нуугдсан</span>' : ''}</td>
        <td data-label="Зүйл"><a class="title" href="post.html?id=${p.id}">${esc(p.title)}</a></td><td data-label="Газар">${esc(p.place)}</td><td data-label="Огноо">${esc(p.event_date)}</td>
        <td class="no-label"><div class="actions"><a class="btn btn-outline btn-sm" href="edit.html?id=${p.id}">Засах</a>
        <button class="btn btn-green btn-sm" data-act="resolve" data-id="${p.id}" data-v="${p.status === 'resolved' ? 'active' : 'resolved'}">${p.status === 'resolved' ? 'Идэвхжүүлэх' : 'Шийдэгдсэн'}</button>
        <button class="btn btn-danger btn-sm" data-act="del" data-id="${p.id}" data-img="${esc(p.image || '')}" data-confirm="Энэ мэдээллийг устгах уу?">Устгах</button></div></td></tr>`).join('')}</tbody></table></div>`
        : `<div class="empty"><p>Та одоогоор мэдээлэл оруулаагүй байна.</p><a class="btn" href="report.html">Мэдээлэх</a></div>`));
  },
  async notifications () {
    if (!need()) return '';
    const { data } = await sb.from('notifications').select('id,body,read,created_at,post_id,posts(title),sender:profiles!from_user(name)').order('id', { ascending: false }).limit(100);
    const rows = data || [], un = rows.filter(x => !x.read).length;
    return page(`<div class="title-row"><h1 class="section-title">Мэдэгдэл</h1>${un ? '<button class="btn btn-outline" data-act="nreadall">Бүгдийг уншсан болгох</button>' : ''}</div>` +
      (rows.length ? `<div class="notif-list">${rows.map(n => `<div class="notif ${n.read ? '' : 'unread'}"><div class="stat-ico">${I('bell')}</div>
        <div><b>${esc(n.sender?.name || 'Хэрэглэгч')}</b> ${n.posts ? `· <a href="post.html?id=${n.post_id}">${esc(n.posts.title)}</a>` : ''}<p>${esc(n.body)}</p><small>${dt(n.created_at)}</small></div>
        <div class="actions">${n.read ? '' : `<button class="btn btn-green btn-sm" data-act="nread" data-id="${n.id}">Уншсан</button>`}<button class="btn btn-danger btn-sm" data-act="ndel" data-id="${n.id}">Устгах</button></div></div>`).join('')}</div>`
        : empty('Одоогоор мэдэгдэл алга. Таны зар дээр хэн нэгэн хариу бичвэл энд харагдана.')));
  },
  async contact () {
    return page(`<h1 class="section-title">Холбоо барих</h1><div class="contact-grid"><div>
      <div class="info-card"><div class="stat-ico">${I('mail')}</div><div><h3>Имэйл</h3><p><a href="mailto:${MAIN_ADMIN}">${MAIN_ADMIN}</a></p></div></div>
      <div class="info-card"><div class="stat-ico">${I('shield')}</div><div><h3>Санал, гомдол</h3><p>Зохисгүй зарыг зар дээрх «Гомдол өгөх» хэсгээр мэдэгдэж болно.</p></div></div></div>
      <form class="form-card" data-f="contact"><label for="cn">Нэр</label><input id="cn" type="text" name="name" required minlength="2" maxlength="60" value="${esc(me?.name || '')}">
      <label for="ce">Имэйл</label><input id="ce" type="email" name="email" required maxlength="100" value="${esc(me?.email || '')}" placeholder="name@example.com">
      <label for="cm">Зурвас</label><textarea id="cm" name="message" required minlength="5" maxlength="1000" placeholder="Таны санал, асуулт…"></textarea><button class="btn" type="submit">${I('send')}Илгээх</button></form></div>`);
  },
  async profile () {
    if (!need()) return '';
    const phone = (await sb.rpc('my_phone')).data || '';
    return page(`<h1 class="section-title">Профайл</h1><div class="grid grid-2">
      <form class="form-card" data-f="name"><p class="muted">Имэйл: <strong>${esc(me.email)}</strong> ${me.role === 'admin' ? '<span class="badge badge-admin">Админ</span>' : ''}</p>
      <label for="name">Нэр</label><input id="name" type="text" name="name" maxlength="50" required value="${esc(me.name)}">
      <label for="phone">Утасны дугаар</label><input id="phone" type="tel" name="phone" inputmode="numeric" maxlength="15" value="${esc(phone)}" placeholder="жишээ: 99112233"><div class="hint">Имэйл эсвэл утасны дугаараараа нэвтэрч болно.</div><button class="btn" type="submit">Хадгалах</button></form>
      <form class="form-card" data-f="pw"><label for="cur">Одоогийн нууц үг</label><input id="cur" type="password" name="cur" required autocomplete="current-password">
      <label for="pw">Шинэ нууц үг</label><input id="pw" type="password" name="pw" required minlength="6" autocomplete="new-password">
      <label for="pw2">Шинэ нууц үг давтах</label><input id="pw2" type="password" name="pw2" required minlength="6" autocomplete="new-password">
      <button class="btn btn-blue" type="submit">Нууц үг солих</button></form></div>`);
  },
  async login (_, qs) {
    return page(`<div class="auth"><aside class="auth-side"><div><h2>Дахин тавтай морил</h2><p>Алдсан, олсон зүйлсийн мэдээлэл нэг дор.</p></div>
      <ul><li>Зар оруулж, зураг хавсаргана</li><li>Холбоо барих мэдээллийг харна</li><li>Зүйлээ олдвол зараа хаана</li></ul></aside>
      <div class="auth-main"><h1>Нэвтрэх</h1><p class="muted">Бүртгэлийнхээ мэдээллийг оруулна уу.</p>
      <form data-f="login"><input type="hidden" name="next" value="${esc(qs.get('next') || '')}">
      <label for="email">Имэйл эсвэл утасны дугаар</label><input id="email" type="text" name="email" required autocomplete="username" placeholder="name@example.com / 99112233">
      <label for="password">Нууц үг</label>${pwf('password', 'password', 'current-password')}
      <button class="btn" type="submit">Нэвтрэх</button></form><p class="form-foot">Бүртгэлгүй юу? <a href="register.html">Бүртгүүлэх</a></p></div></div>`);
  },
  async register () {
    return page(`<div class="auth"><aside class="auth-side"><div><h2>Нэг минутын бүртгэл</h2><p>Бүртгүүлээд алдсан эсвэл олсон зүйлээ мэдээлээрэй.</p></div>
      <ul><li>Үнэгүй, хэдхэн талбар</li><li>Холбоо барих мэдээллийг зөвхөн нэвтэрсэн хүн харна</li><li>Өөрийн зарыг хэдийд ч засна, устгана</li></ul></aside>
      <div class="auth-main"><h1>Бүртгүүлэх</h1><p class="muted">Шинэ бүртгэл үүсгэнэ үү.</p>
      <form data-f="register"><label for="name">Нэр</label><input id="name" type="text" name="name" required maxlength="50" autocomplete="name" placeholder="Таны нэр">
      <label for="email">Имэйл</label><input id="email" type="email" name="email" required autocomplete="email" placeholder="name@example.com">
      <label for="phone">Утасны дугаар</label><input id="phone" type="tel" name="phone" inputmode="numeric" maxlength="15" autocomplete="tel" placeholder="жишээ: 9911 2233"><div class="hint">Заавал биш. Оруулбал утасны дугаараараа нэвтэрч болно.</div>
      <label for="password">Нууц үг</label>${pwf('password', 'password', 'new-password', 'minlength="6"')}
      <div class="meter" id="meter" data-s="0"><i></i><i></i><i></i><i></i></div><div class="hint">Дор хаяж 6 тэмдэгт. Урт, холимог тэмдэгт илүү найдвартай.</div>
      <label for="password2">Нууц үг давтах</label>${pwf('password2', 'password2', 'new-password', 'minlength="6"')}
      <button class="btn" type="submit">Бүртгүүлэх</button></form><p class="form-foot">Бүртгэлтэй юу? <a href="login.html">Нэвтрэх</a></p></div></div>`);
  },
  async about () {
    const [a, r] = await Promise.all([cnt(b => b.eq('status', 'active').eq('hidden', false)), cnt(b => b.eq('status', 'resolved').eq('hidden', false))]);
    return page(`<h1 class="section-title">Бидний тухай</h1><div class="grid grid-2">
      <div class="card step"><h3>Зорилго</h3><p class="muted">Lost &amp; Found нь сургуулийн дотор алдагдсан зүйлийг эзэнд нь хурдан буцаах зорилготой. Алдсан хүн мэдээлэл оруулж, олсон хүн олсноо мэдээлснээр хоёр тал хоорондоо холбогдоно.</p></div>
      <div class="card step"><h3>Одоогийн байдал</h3><p class="muted">Идэвхтэй мэдээлэл: <strong>${a}</strong><br>Эзэнтэй нь холбогдсон: <strong>${r}</strong></p></div>
      <div class="card step"><h3>Анхаарах зүйл</h3><p class="muted">Зүйлээ олж авсан бол мэдээллээ «Шийдэгдсэн» гэж тэмдэглэнэ үү. Үнэт эдлэл, баримт бичиг олсон бол сургуулийн хүлээн авагчид хүлээлгэн өгөхийг зөвлөж байна.</p></div>
      <div class="card step"><h3>Хандив</h3><p class="muted">Хэрэггүй болсон зүйлээ хандивлаж болно. Олсон зүйлийг 1 сарын дотор эзэн нь авахгүй бол автоматаар хандивын хэсэгт шилжинэ.</p></div>
      <div class="card step"><h3>Холбоо барих</h3><p class="muted">Санал, гомдол: <a href="mailto:${MAIN_ADMIN}">${MAIN_ADMIN}</a> эсвэл <a href="contact.html">холбоо барих хуудас</a>.</p></div></div>`);
  },
  async adminlogin () {
    admBar();
    if (me && me.role === 'admin') { go('admin/'); return ''; }
    return `<div class="adm-hero"><h1>Админ нэвтрэх</h1><p class="muted">Зөвхөн админ эрхтэй бүртгэл нэвтэрнэ</p></div>
      <form class="form-card narrow" data-f="adminlogin"><label for="email">Имэйл эсвэл утасны дугаар</label><input id="email" type="text" name="email" required autocomplete="username">
      <label for="password">Нууц үг</label>${pwf('password', 'password', 'current-password')}<button class="btn" type="submit" style="width:100%">Нэвтрэх</button></form>`;
  },
  async admin (_, qs) {
    if (!me) { go('admin/login.html', ['error', 'Эхлээд админаар нэвтэрнэ үү.']); return ''; }
    if (me.role !== 'admin') { go('admin/login.html', ['error', 'Танд админ эрх байхгүй байна.']); return ''; }
    admBar();
    const TABS = ['dash', 'review', 'posts', 'users', 'reports', 'cats', 'msgs'];
    const t = TABS.includes(qs.get('t')) ? qs.get('t') : 'dash', q = qs.get('q') || '', pg = +qs.get('p') || 1;
    const [pend, orep, umsg] = await Promise.all([cnt(b => b.eq('reviewed', false)), cntT('reports', b => b.eq('status', 'open')), cntT('contact_messages', b => b.eq('handled', false))]);
    const nv = (k, ic, label, n) => `<a href="admin/?t=${k}" class="${t === k ? 'active' : ''}">${I(ic)}${label}${n ? `<em>${n}</em>` : ''}</a>`;
    const shell = (title, sub, inner) => `<div class="adm-layout"><aside class="adm-side" aria-label="Админ цэс">${nv('dash', 'dash', 'Самбар')}${nv('review', 'clock', 'Хянах', pend)}${nv('posts', 'list', 'Зарууд')}${nv('users', 'users', 'Хэрэглэгчид')}${nv('reports', 'flag', 'Гомдол', orep)}${nv('cats', 'tag', 'Ангилал')}${nv('msgs', 'mail', 'Мессеж', umsg)}</aside>
      <section class="adm-main"><h1 class="adm-title">${title}</h1>${sub ? `<p class="adm-sub">${sub}</p>` : ''}${inner}</section></div>`;
    const ptable = rows => rows.length ? `<div class="table-wrap"><table class="stack"><thead><tr><th>Төлөв</th><th>Зүйл</th><th>Оруулсан</th><th>Огноо</th><th></th></tr></thead><tbody>${rows.map(p => `<tr>
      <td data-label="Төлөв">${badge(p)}${p.hidden ? ' <span class="badge badge-hidden">Нуугдсан</span>' : ''}${p.reviewed === false ? ' <span class="badge badge-new">Шинэ</span>' : ''}</td>
      <td data-label="Зүйл"><a class="title" href="post.html?id=${p.id}">${esc(p.title)}</a>${p.category ? `<br><small class="muted">${esc(p.category)}</small>` : ''}</td><td data-label="Оруулсан">${esc(p.profiles?.name)}</td><td data-label="Огноо">${esc((p.created_at || '').slice(0, 10))}</td>
      <td class="no-label"><div class="actions">${p.reviewed === false ? `<button class="btn btn-green btn-sm" data-act="review" data-id="${p.id}">Батлах</button>` : ''}<button class="btn btn-outline btn-sm" data-act="hide" data-id="${p.id}" data-v="${p.hidden ? '0' : '1'}">${p.hidden ? 'Харуулах' : 'Нуух'}</button>
      <button class="btn btn-danger btn-sm" data-act="del" data-id="${p.id}" data-img="${esc(p.image || '')}" data-confirm="Энэ зарыг устгах уу?">Устгах</button></div></td></tr>`).join('')}</tbody></table></div>` : empty('Мэдээлэл алга.');
    const utable = us => `<div class="table-wrap"><table class="stack"><thead><tr><th>Нэр</th><th>Имэйл</th><th>Зар</th><th>Төлөв</th><th></th></tr></thead><tbody>${us.map(u => {
      const lock = u.id === me.id || u.email === MAIN_ADMIN;
      return `<tr><td data-label="Нэр">${esc(u.name)}</td><td data-label="Имэйл">${esc(u.email)}</td><td data-label="Зар">${u.post_count}</td>
      <td data-label="Төлөв">${u.role === 'admin' ? '<span class="badge badge-admin">Админ</span>' : 'Хэрэглэгч'}${u.is_blocked ? ' <span class="badge badge-blocked">Хаалттай</span>' : ''}</td>
      <td class="no-label">${lock ? '' : `<div class="actions"><button class="btn btn-outline btn-sm" data-act="role" data-id="${u.id}" data-v="${u.role === 'admin' ? 'user' : 'admin'}">${u.role === 'admin' ? 'Админ хасах' : 'Админ болгох'}</button>
      <button class="btn btn-outline btn-sm" data-act="blk" data-id="${u.id}" data-v="${u.is_blocked ? '0' : '1'}">${u.is_blocked ? 'Нээх' : 'Хаах'}</button>
      <button class="btn btn-danger btn-sm" data-act="deluser" data-id="${u.id}" data-confirm="Хэрэглэгч болон түүний бүх зарыг устгах уу?">Устгах</button></div>`}</td></tr>`;
    }).join('')}</tbody></table></div>`;
    const AC = COLS + ',reviewed';

    if (t === 'dash') {
      const since = new Date(Date.now() - 13 * 864e5).toISOString().slice(0, 10);
      const [users, posts, lost, found, don, res, hid, recent, ru, rr, week, cats] = await Promise.all([
        cntT('profiles', b => b), cnt(b => b), cnt(b => b.eq('kind', 'lost')), cnt(b => b.eq('kind', 'found')), cnt(b => b.eq('kind', 'donate')), cnt(b => b.eq('status', 'resolved')), cnt(b => b.eq('hidden', true)),
        listPosts({ per: 5, cols: AC }), sb.rpc('admin_list_users'),
        sb.from('reports').select('id,reason,created_at,posts(title)').order('id', { ascending: false }).limit(5),
        listPosts({ since, per: 1000, cols: 'id,kind,created_at' }), sb.from('posts').select('category').limit(2000)]);
      const days = [...Array(14)].map((_, i) => new Date(Date.now() - (13 - i) * 864e5).toISOString().slice(0, 10));
      const by = d => ({ l: week.rows.filter(x => x.created_at.slice(0, 10) === d && x.kind === 'lost').length, f: week.rows.filter(x => x.created_at.slice(0, 10) === d && x.kind !== 'lost').length });
      const series = days.map(d => ({ d, ...by(d) })), mx = Math.max(1, ...series.map(s => s.l + s.f));
      const tot = Math.max(1, lost + found + don), a = Math.round(lost / tot * 100), b2 = a + Math.round(found / tot * 100);
      const cc = {}; (cats.data || []).forEach(x => { const k = x.category || 'Ангилалгүй'; cc[k] = (cc[k] || 0) + 1; });
      const top = Object.entries(cc).sort((x, y) => y[1] - x[1]).slice(0, 6), cmx = Math.max(1, ...top.map(x => x[1]));
      const act = [...recent.rows.map(p => ({ t: p.created_at, i: 'list', c: '', h: `<b>${esc(p.profiles?.name || 'Хэрэглэгч')}</b> «${esc(p.title)}» зар оруулав` })),
        ...(ru.data || []).slice(0, 5).map(u => ({ t: u.created_at, i: 'users', c: 't', h: `<b>${esc(u.name)}</b> бүртгүүллээ` })),
        ...(rr.data || []).map(r => ({ t: r.created_at, i: 'flag', c: 'r', h: `Гомдол: «${esc(r.posts?.title || '')}» — ${esc(r.reason.slice(0, 50))}` }))].sort((x, y) => y.t.localeCompare(x.t)).slice(0, 8);
      const st = [['Хэрэглэгч', users], ['Нийт зар', posts], ['Алдсан', lost], ['Олсон', found], ['Хандив', don], ['Шийдэгдсэн', res], ['Хянах хүлээж буй', pend], ['Нээлттэй гомдол', orep]];
      return shell('Удирдлагын самбар', `Нуугдсан зар: ${hid}`, `<div class="stats">${st.map(x => `<div class="stat"><b>${x[1]}</b>${x[0]}</div>`).join('')}</div>
        <div class="cols"><div class="panel"><h3>Сүүлийн 14 хоногийн зарууд</h3><div class="bars">${series.map(s => `<div class="bar" title="${s.d}: ${s.l + s.f}"><div class="stack">${s.f ? `<i class="f" style="height:${s.f / mx * 100}%"></i>` : ''}${s.l ? `<i style="height:${s.l / mx * 100}%"></i>` : ''}</div>${s.d.slice(8)}</div>`).join('')}</div>
          <div class="legend" style="display:flex;gap:16px;margin-top:10px"><span><i style="background:#39218F"></i>Алдсан</span><span><i style="background:#08C2B5"></i>Олсон / хандив</span></div></div>
        <div class="panel"><h3>Төрлөөр</h3><div class="donut" data-t="${lost + found + don}" style="background:conic-gradient(#39218F 0 ${a}%,#08C2B5 ${a}% ${b2}%,#B99BCF ${b2}% 100%)"></div>
          <div class="legend"><span><i style="background:#39218F"></i>Алдсан<b>${lost}</b></span><span><i style="background:#08C2B5"></i>Олсон<b>${found}</b></span><span><i style="background:#B99BCF"></i>Хандив<b>${don}</b></span></div></div></div>
        <div class="cols"><div class="panel"><h3>Сүүлийн үйл ажиллагаа</h3>${act.length ? `<ul class="activity">${act.map(x => `<li><span class="dot ${x.c}">${I(x.i)}</span><span>${x.h}</span><small>${dt(x.t)}</small></li>`).join('')}</ul>` : '<p class="muted">Үйл ажиллагаа алга.</p>'}</div>
        <div class="panel"><h3>Ангиллаар</h3>${top.length ? top.map(([k, v]) => `<div class="hbar"><span>${esc(k)}</span><div><i style="width:${v / cmx * 100}%"></i></div><b>${v}</b></div>`).join('') : '<p class="muted">Өгөгдөл алга.</p>'}</div></div>`);
    }
    if (t === 'review') {
      const r = await listPosts({ reviewed: false, page: pg, per: 15, cols: AC });
      return shell('Шинэ зар хянах', `Хянагдаагүй ${r.total} зар`, ptable(r.rows) + pager(pg, r.pages, 'admin/?t=review'));
    }
    if (t === 'posts') {
      const r = await listPosts({ q, page: pg, per: 15, cols: AC });
      return shell('Зарууд', `Нийт ${r.total} зар`, `<form class="filters" data-f="search" data-to="admin/?t=posts"><input type="search" name="q" value="${esc(q)}" placeholder="Зар хайх…"><button class="btn btn-blue" type="submit">Хайх</button></form>
        ${ptable(r.rows)}${pager(pg, r.pages, 'admin/?t=posts' + (q ? '&q=' + enc(q) : ''))}`);
    }
    if (t === 'users') {
      const { data } = await sb.rpc('admin_list_users');
      const us = (data || []).filter(u => !q || (u.name + u.email).toLowerCase().includes(q.toLowerCase()));
      return shell('Хэрэглэгчид', `Нийт ${us.length} хэрэглэгч`, `<form class="filters" data-f="addadmin"><input type="email" name="email" placeholder="Админ болгох хэрэглэгчийн имэйл" required><button class="btn btn-blue" type="submit">Админ болгох</button></form>
        <form class="filters" data-f="search" data-to="admin/?t=users"><input type="search" name="q" value="${esc(q)}" placeholder="Нэр, имэйлээр хайх…"><button class="btn btn-outline" type="submit">Хайх</button></form>${utable(us)}`);
    }
    if (t === 'reports') {
      const { data } = await sb.from('reports').select('id,reason,status,created_at,post_id,posts(id,title,hidden),profiles(name)').order('id', { ascending: false }).limit(100);
      const rows = data || [];
      return shell('Гомдол', `Нээлттэй: ${orep}`, rows.length ? `<div class="table-wrap"><table class="stack"><thead><tr><th>Гомдол</th><th>Зар</th><th>Гаргасан</th><th>Төлөв</th><th></th></tr></thead><tbody>${rows.map(r => `<tr>
        <td data-label="Гомдол"><span class="msg-body">${esc(r.reason)}</span></td><td data-label="Зар">${r.posts ? `<a class="title" href="post.html?id=${r.post_id}">${esc(r.posts.title)}</a>` : '—'}</td>
        <td data-label="Гаргасан">${esc(r.profiles?.name)}<br><small class="muted">${dt(r.created_at)}</small></td><td data-label="Төлөв"><span class="badge ${r.status === 'open' ? 'badge-lost' : 'badge-done'}">${r.status === 'open' ? 'Нээлттэй' : 'Шийдсэн'}</span></td>
        <td class="no-label"><div class="actions">${r.status === 'open' ? `<button class="btn btn-green btn-sm" data-act="rdone" data-id="${r.id}">Шийдсэн</button>` : ''}${r.posts ? `<button class="btn btn-outline btn-sm" data-act="hide" data-id="${r.post_id}" data-v="${r.posts.hidden ? '0' : '1'}">${r.posts.hidden ? 'Зар харуулах' : 'Зар нуух'}</button>` : ''}
        <button class="btn btn-danger btn-sm" data-act="rdel" data-id="${r.id}" data-confirm="Гомдлыг устгах уу?">Устгах</button></div></td></tr>`).join('')}</tbody></table></div>` : empty('Гомдол алга.'));
    }
    if (t === 'cats') {
      const { data } = await sb.from('categories').select('id,name,sort').order('sort').order('name');
      const rows = data || [];
      return shell('Ангилал', `Нийт ${rows.length} ангилал`, `<form class="filters" data-f="addcat"><input type="text" name="name" placeholder="Шинэ ангиллын нэр" required minlength="2" maxlength="40"><button class="btn btn-blue" type="submit">Нэмэх</button></form>
        ${rows.length ? `<div class="table-wrap"><table class="stack"><thead><tr><th>Нэр</th><th></th></tr></thead><tbody>${rows.map(c => `<tr><td data-label="Нэр">${esc(c.name)}</td><td class="no-label"><div class="actions"><button class="btn btn-danger btn-sm" data-act="catdel" data-id="${c.id}" data-confirm="Ангиллыг устгах уу? (Зарууд устахгүй)">Устгах</button></div></td></tr>`).join('')}</tbody></table></div>` : empty('Ангилал алга.')}`);
    }
    const { data } = await sb.from('contact_messages').select('id,name,email,message,handled,created_at').order('id', { ascending: false }).limit(100);
    const rows = data || [];
    return shell('Мессеж', `Хариулаагүй: ${umsg}`, rows.length ? `<div class="table-wrap"><table class="stack"><thead><tr><th>Илгээгч</th><th>Зурвас</th><th>Огноо</th><th></th></tr></thead><tbody>${rows.map(m => `<tr>
      <td data-label="Илгээгч">${esc(m.name)}<br><a href="mailto:${esc(m.email)}">${esc(m.email)}</a></td><td data-label="Зурвас"><span class="msg-body">${esc(m.message)}</span></td><td data-label="Огноо">${dt(m.created_at)}${m.handled ? ' <span class="badge badge-done">Хариулсан</span>' : ''}</td>
      <td class="no-label"><div class="actions">${m.handled ? '' : `<button class="btn btn-green btn-sm" data-act="mdone" data-id="${m.id}">Хариулсан</button>`}<button class="btn btn-danger btn-sm" data-act="mdel" data-id="${m.id}" data-confirm="Мессежийг устгах уу?">Устгах</button></div></td></tr>`).join('')}</tbody></table></div>` : empty('Мессеж алга.'));
  }
};
function postForm(p, kind) {
  const v = p || { kind: ['found', 'donate'].includes(kind) ? kind : 'lost', event_date: new Date().toISOString().slice(0, 10) };
  return page(`<h1 class="section-title">${p ? 'Мэдээлэл засах' : 'Мэдээлэл оруулах'}</h1><form class="form-card" data-f="post">
    <input type="hidden" name="pid" value="${p ? p.id : ''}"><input type="hidden" name="old_image" value="${esc(p?.image || '')}">
    <div class="two"><div><label for="kind">Төрөл</label><select id="kind" name="kind"><option value="lost" ${v.kind === 'lost' ? 'selected' : ''}>Алдсан</option><option value="found" ${v.kind === 'found' ? 'selected' : ''}>Олсон</option><option value="donate" ${v.kind === 'donate' ? 'selected' : ''}>Хандивлах</option></select></div>
    <div><label for="category">Ангилал</label><select id="category" name="category" required>${catOpts(v.category)}</select></div></div>
    <label for="title">Зүйлийн нэр</label><input id="title" type="text" name="title" maxlength="80" required placeholder="жишээ: Хар гар утас" value="${esc(v.title)}">
    <div class="two"><div><label for="place">Газар</label><input id="place" type="text" name="place" maxlength="120" required placeholder="жишээ: Хоолны газрын 2-р давхар" value="${esc(v.place)}"></div>
    <div><label for="event_date">Огноо</label><input id="event_date" type="date" name="event_date" required value="${esc(v.event_date)}"></div></div>
    <label for="description">Тайлбар</label><textarea id="description" name="description" maxlength="1000" placeholder="Өнгө, хэмжээ, онцгой тэмдэглэл…">${esc(v.description)}</textarea>
    <label for="image">Зураг (заавал биш)</label><div class="upload-box"><input id="image" type="file" name="image" accept="image/*">
    <div class="hint">Утаснаас камераар шууд зураг авч болно. JPG, PNG, WEBP · 12MB хүртэл.</div><img id="preview" alt="Урьдчилан харах" hidden>
    ${p?.image ? `<img src="${img(p.image)}" alt="Одоогийн зураг"><label class="check"><input type="checkbox" name="remove_image" value="1"> Одоогийн зургийг устгах</label>` : ''}</div>
    <label for="contact">Холбогдох утас / имэйл</label><input id="contact" type="text" name="contact" maxlength="100" required value="${esc(v.contact)}" placeholder="жишээ: 9911 2233"><div class="hint">Зөвхөн нэвтэрсэн хэрэглэгчид харна.</div>
    <div class="form-actions"><button class="btn" type="submit">${p ? 'Хадгалах' : 'Илгээх'}</button>${p ? `<a class="btn btn-outline" href="post.html?id=${p.id}">Болих</a>` : ''}</div></form>`);
}

// ---------- Form handlers ----------
const H = {
  search: (f, d) => { const s = qsOf({ q: d.q, c: d.c, k: d.k }), to = f.dataset.to; go(to + (s ? (to.includes('?') ? '&' : '?') + s : '')); },
  hsearch: (f, d) => go('search.html' + (qsOf({ q: d.q, c: d.c }) ? '?' + qsOf({ q: d.q, c: d.c }) : '')),
  async login (f, d) {
    const em = await loginEmail(d.email);
    if (!em) return msg('error', 'Имэйл, утасны дугаар эсвэл нууц үг буруу байна.');
    const { error } = await sb.auth.signInWithPassword({ email: em, password: d.password });
    if (error) return msg('error', 'Имэйл, утасны дугаар эсвэл нууц үг буруу байна.');
    await loadMe();
    if (!me) return render();
    const n = /^([a-z]+\.html|admin\/)(\?[\w=&%.\-]*)?$/i.test(d.next || '') ? d.next : 'index.html';
    go(n, ['success', 'Тавтай морил, ' + me.name + '!']);
  },
  async register (f, d) {
    const name = d.name.trim(), email = d.email.trim().toLowerCase();
    if (name.length < 2) return msg('error', 'Нэр 2–50 тэмдэгт байна.');
    if (d.password.length < 6) return msg('error', 'Нууц үг дор хаяж 6 тэмдэгт байна.');
    if (d.password !== d.password2) return msg('error', 'Нууц үг хоёр таарахгүй байна.');
    const ph = digits(d.phone);
    if (ph && !/^[0-9]{6,15}$/.test(ph)) return msg('error', 'Утасны дугаар 6–15 орон байна.');
    if (ph && (await sb.rpc('phone_taken', { ph })).data) return msg('error', 'Энэ утасны дугаар бүртгэлтэй байна.');
    const { data, error } = await sb.auth.signUp({ email, password: d.password, options: { data: { name, phone: ph } } });
    if (error) return msg('error', /phone_taken|idx_profiles_phone/i.test(error.message) ? 'Энэ утасны дугаар бүртгэлтэй байна.' : /registered|exists/i.test(error.message) ? 'Энэ имэйл бүртгэлтэй байна.' : /Database error/i.test(error.message) ? 'Энэ утасны дугаар бүртгэлтэй эсвэл буруу байна.' : error.message);
    if (!data.session) return go('login.html', ['success', 'Бүртгэл үүслээ. Имэйлээ шалгаж баталгаажуулаад нэвтэрнэ үү.']);
    await loadMe(); go('index.html', ['success', 'Бүртгэл амжилттай.']);
  },
  async name (f, d) {
    const n = d.name.trim(); if (n.length < 2) return msg('error', 'Нэр 2–50 тэмдэгт байна.');
    const ph = digits(d.phone);
    if (ph && !/^[0-9]{6,15}$/.test(ph)) return msg('error', 'Утасны дугаар 6–15 орон байна.');
    const { error } = await sb.from('profiles').update({ name: n, phone: ph || null }).eq('id', me.id);
    if (error) return msg('error', /duplicate|unique/i.test(error.message) ? 'Энэ утасны дугаар өөр бүртгэлд ашиглагдаж байна.' : error.message);
    me.name = n; go('profile.html', ['success', 'Профайл хадгалагдлаа.']);
  },
  async pw (f, d) {
    if (d.pw.length < 6) return msg('error', 'Шинэ нууц үг дор хаяж 6 тэмдэгт байна.');
    if (d.pw !== d.pw2) return msg('error', 'Шинэ нууц үг хоёр таарахгүй байна.');
    const c = await sb.auth.signInWithPassword({ email: me.email, password: d.cur });
    if (c.error) return msg('error', 'Одоогийн нууц үг буруу байна.');
    const { error } = await sb.auth.updateUser({ password: d.pw });
    if (error) return msg('error', error.message);
    go('profile.html', ['success', 'Нууц үг солигдлоо.']);
  },
  async post (f, d) {
    const row = { kind: d.kind, title: d.title.trim(), place: d.place.trim(), event_date: d.event_date, description: (d.description || '').trim(), contact: d.contact.trim(), category: d.category || null };
    if (row.title.length < 2 || row.place.length < 2 || row.contact.length < 3) return msg('error', 'Талбаруудыг зөв бөглөнө үү.');
    const file = f.image.files[0]; let name = null;
    if (file) {
      if (file.size > 12 * 1048576) return msg('error', 'Зургийн хэмжээ 12MB-аас бага байх ёстой.');
      let blob; try { blob = await shrink(file); } catch { return msg('error', 'Зургийг уншиж чадсангүй. JPG, PNG эсвэл WEBP оруулна уу.'); }
      name = crypto.randomUUID().replace(/-/g, '') + '.jpg';
      const up = await sb.storage.from('uploads').upload(name, blob, { contentType: 'image/jpeg' });
      if (up.error) return msg('error', 'Зургийг хадгалж чадсангүй. Дахин оролдоно уу.');
    }
    if (name) row.image = name; else if (d.remove_image) row.image = null;
    let id = d.pid;
    if (id) {
      const { error } = await sb.from('posts').update(row).eq('id', id);
      if (error) return msg('error', error.message);
      if (d.old_image && (name || d.remove_image)) await sb.storage.from('uploads').remove([d.old_image]);
    } else {
      const { data, error } = await sb.from('posts').insert({ ...row, user_id: me.id }).select('id').single();
      if (error) return msg('error', error.message);
      id = data.id;
    }
    go('post.html?id=' + id, ['success', 'Хадгалагдлаа.']);
  },
  async claim (f, d) {
    const { error } = await sb.from('notifications').insert({ user_id: d.to, from_user: me.id, post_id: +d.post_id, body: d.body.trim() });
    if (error) return msg('error', 'Мэдэгдэл илгээж чадсангүй.');
    f.reset(); f.closest('details').open = false; msg('success', 'Мэдэгдэл зарын эзэнд илгээгдлээ.');
  },
  async report (f, d) {
    const { error } = await sb.from('reports').insert({ post_id: +d.post_id, user_id: me.id, reason: d.reason.trim() });
    if (error) return msg('error', 'Гомдол илгээж чадсангүй.');
    f.reset(); f.closest('details').open = false; msg('success', 'Гомдол хүлээн авлаа. Баярлалаа!');
  },
  async contact (f, d) {
    const { error } = await sb.from('contact_messages').insert({ name: d.name.trim(), email: d.email.trim(), message: d.message.trim() });
    if (error) return msg('error', 'Илгээж чадсангүй. Дахин оролдоно уу.');
    f.reset(); msg('success', 'Зурвас илгээгдлээ. Баярлалаа!');
  },
  async addcat (f, d) {
    const { error } = await sb.from('categories').insert({ name: d.name.trim() });
    if (error) return msg('error', /duplicate|unique/i.test(error.message) ? 'Энэ ангилал бүртгэлтэй байна.' : error.message);
    go('admin/?t=cats', ['success', 'Ангилал нэмэгдлээ.']);
  },
  async adminlogin (f, d) {
    const em = await loginEmail(d.email);
    if (!em) return msg('error', 'Имэйл, утасны дугаар эсвэл нууц үг буруу байна.');
    const { error } = await sb.auth.signInWithPassword({ email: em, password: d.password });
    if (error) return msg('error', 'Имэйл, утасны дугаар эсвэл нууц үг буруу байна.');
    await loadMe();
    if (!me || me.role !== 'admin') { await sb.auth.signOut(); me = null; return msg('error', 'Зөвхөн админ эрхтэй бүртгэл нэвтэрнэ.'); }
    go('admin/', ['success', 'Тавтай морил, ' + me.name + '!']);
  },
  async addadmin (f, d) {
    const { data } = await sb.rpc('admin_list_users'), u = (data || []).find(x => x.email === d.email.trim().toLowerCase());
    if (!u) return msg('error', 'Энэ имэйлээр бүртгэлтэй хэрэглэгч олдсонгүй.');
    const { error } = await sb.from('profiles').update({ role: 'admin', is_blocked: false }).eq('id', u.id);
    go('admin/?t=users', error ? ['error', error.message] : ['success', u.name + ' админ боллоо.']);
  }
};

// ---------- Click actions ----------
const A = {
  resolve: (id, v) => sb.from('posts').update({ status: v }).eq('id', id),
  hide: (id, v) => sb.from('posts').update({ hidden: v === '1' }).eq('id', id),
  review: id => sb.from('posts').update({ reviewed: true }).eq('id', id),
  blk: (id, v) => sb.from('profiles').update({ is_blocked: v === '1' }).eq('id', id),
  role: (id, v) => sb.from('profiles').update({ role: v }).eq('id', id),
  rdone: id => sb.from('reports').update({ status: 'done' }).eq('id', id),
  rdel: id => sb.from('reports').delete().eq('id', id),
  catdel: id => sb.from('categories').delete().eq('id', id),
  mdone: id => sb.from('contact_messages').update({ handled: true }).eq('id', id),
  mdel: id => sb.from('contact_messages').delete().eq('id', id),
  nread: id => sb.from('notifications').update({ read: true }).eq('id', id),
  nreadall: () => sb.from('notifications').update({ read: true }).eq('read', false),
  ndel: id => sb.from('notifications').delete().eq('id', id),
  async del (id, v, el) {
    const r = await sb.from('posts').delete().eq('id', id);
    if (!r.error && el.dataset.img) await sb.storage.from('uploads').remove([el.dataset.img]);
    return r;
  },
  async deluser (id) {
    const { data } = await sb.from('posts').select('image').eq('user_id', id).not('image', 'is', null);
    const r = await sb.rpc('admin_delete_user', { uid: id });
    if (!r.error && data?.length) await sb.storage.from('uploads').remove(data.map(x => x.image));
    return r;
  }
};
document.addEventListener('click', async e => {
  const pt = e.target.closest('[data-pw]');
  if (pt) { const i = pt.previousElementSibling, show = i.type === 'password'; i.type = show ? 'text' : 'password'; pt.textContent = show ? 'Нуух' : 'Харах'; return; }
  const el = e.target.closest('[data-act]');
  if (el) {
    if (el.dataset.confirm && !confirm(el.dataset.confirm)) return;
    el.disabled = true;
    const r = await A[el.dataset.act](el.dataset.id, el.dataset.v, el);
    if (r?.error) { el.disabled = false; return msg('error', r.error.message); }
    return go(el.dataset.go || cur(), ['success', 'Амжилттай.']);
  }
  if (e.target.closest('.nav-toggle')) { const o = $('#nav').classList.toggle('open'); $('.nav-toggle').setAttribute('aria-expanded', o); return; }
  else if (e.target.closest('#nav a')) $('#nav').classList.remove('open');
  if (e.target.closest('[data-logout]')) { await sb.auth.signOut(); me = null; go(document.body.dataset.page.startsWith('admin') ? 'admin/login.html' : 'index.html', ['success', 'Гарлаа.']); return; }
  // хуудас солигдох зөөлөн шилжилт
  const a = e.target.closest('a[href]');
  if (a && !e.defaultPrevented && !e.button && !e.metaKey && !e.ctrlKey && !e.shiftKey && !a.target && !a.hasAttribute('download')) {
    const u = new URL(a.href, location.href);
    if (u.origin === location.origin && /\.html$|\/$/.test(u.pathname) && !(u.pathname === location.pathname && u.search === location.search)) {
      e.preventDefault(); document.body.classList.add('leave'); setTimeout(() => { location.href = a.href; }, 150);
    }
  }
});
window.addEventListener('pageshow', () => document.body.classList.remove('leave'));
document.addEventListener('submit', async e => {
  const f = e.target, h = f.dataset.f; if (!h) return;
  e.preventDefault();
  const b = f.querySelector('button[type=submit]'); if (b) b.disabled = true;
  try { await H[h](f, Object.fromEntries(new FormData(f))); } catch (x) { console.error(x); msg('error', 'Алдаа гарлаа. Дахин оролдоно уу.'); }
  if (b) b.disabled = false;
});
document.addEventListener('change', e => {
  if (e.target.id !== 'image') return;
  const f = e.target.files[0], pv = $('#preview');
  if (!f) { pv.hidden = true; return; }
  if (f.size > 12 * 1048576) { alert('Зургийн хэмжээ 12MB-аас бага байх ёстой.'); e.target.value = ''; pv.hidden = true; return; }
  pv.src = URL.createObjectURL(f); pv.hidden = false;
});
document.addEventListener('input', e => {
  const m = $('#meter'); if (!m || e.target.id !== 'password') return;
  const v = e.target.value; let n = 0;
  if (v.length >= 6) n++; if (v.length >= 10) n++; if (/[a-z]/.test(v) && /[A-Z]/.test(v)) n++; if (/\d/.test(v) && /[^\w\s]/.test(v)) n++;
  m.dataset.s = v ? Math.max(1, n) : 0;
});
window.addEventListener('scroll', () => { const h = $('.site-header'); if (h) h.classList.toggle('scrolled', scrollY > 8); }, { passive: true });

// ---------- Render ----------
function admBar() {
  $('#adm-bar').innerHTML = `<div class="adm-l"><a class="adm-logo" href="admin/"><img src="assets/emblem.png" alt="" width="34" height="34">Lost &amp; Found</a><span class="adm-tag">Админ</span>${me ? '<a class="adm-site" href="index.html">← Сайт руу</a>' : ''}</div>
    <div class="adm-r">${me ? `<span class="adm-mail">${esc(me.email)}</span>` : ''}${THEME_BTN}${me ? '<button class="btn btn-sm" data-logout>Гарах</button>' : ''}</div>`;
}
function nav() {
  if (!$('#nav')) return;
  const pg = document.body.dataset.page, a = k => pg === k ? 'active' : '';
  $('#nav').innerHTML = `<a href="index.html" class="${a('index')}">Нүүр</a><a href="lost.html" class="${a('lost')}">Алдсан</a><a href="found.html" class="${a('found')}">Олдсон</a><a href="donate.html" class="${a('donate')}">Хандив</a>
    <a href="about.html" class="${a('about')}">Бидний тухай</a><a href="contact.html" class="${a('contact')}">Холбоо барих</a><span class="spacer"></span><div class="nav-right">${THEME_BTN}` +
    (me ? `<a href="notifications.html" class="bell ${a('notifications')}" aria-label="Мэдэгдэл" title="Мэдэгдэл">${I('bell')}<span class="bl">Мэдэгдэл</span></a>${me.role === 'admin' ? `<a href="admin/">Админ</a>` : ''}<a href="my.html" class="${a('my')}">Миний зар</a><a href="profile.html" class="${a('profile')}"><span class="uname">${esc(me.name)}</span></a><button class="linkbtn" data-logout>Гарах</button><a href="report.html" class="btn-nav">+ Мэдээлэх</a>`
      : `<a href="login.html" class="btn-ghost ${a('login')}">Нэвтрэх</a><a href="register.html" class="btn-nav">Бүртгүүлэх</a>`) + '</div>';
}
async function refreshBell() {
  const b = $('.bell'); if (!b || !me) return;
  try { const n = (await sb.from('notifications').select('id', { count: 'exact', head: true }).eq('read', false)).count || 0; if (n) b.insertAdjacentHTML('beforeend', `<i>${n > 99 ? '99+' : n}</i>`); } catch {}
}
function footer() {
  const f = $('.site-footer'); if (!f) return;
  f.innerHTML = `<div class="container"><div class="foot-grid"><div class="foot-col"><div class="foot-brand"><img src="assets/emblem.png" alt="" width="46" height="46">Lost &amp; Found</div><p>Алдсан зүйлээ олох, олсон зүйлээ эзэнд нь буцаах хамгийн хялбар арга.</p>
    <div class="social"><a href="https://www.facebook.com/OctolearnLondonSchool" target="_blank" rel="noopener" aria-label="Facebook">${I('fb')}</a><a href="https://www.instagram.com/octolearnlondonschool?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener" aria-label="Instagram">${I('ig')}</a></div></div>
    <div class="foot-col"><h4>Хуудас</h4><a href="index.html">Нүүр</a><a href="lost.html">Алдсан зүйлс</a><a href="found.html">Олдсон зүйлс</a><a href="donate.html">Хандив</a></div>
    <div class="foot-col"><h4>Тусламж</h4><a href="index.html#how">Хэрхэн ажилладаг</a><a href="about.html">Бидний тухай</a><a href="contact.html">Холбоо барих</a><a href="report.html">Мэдээлэх</a></div>
    <div class="foot-col"><h4>Холбоо барих</h4><p><a href="mailto:${MAIN_ADMIN}">${MAIN_ADMIN}</a></p></div></div>
    <div class="foot-bottom"><span>© <span id="yr"></span> Lost &amp; Found. Бүх эрх хуулиар хамгаалагдсан.</span></div></div>`;
}
const count = el => {
  const to = +el.dataset.count || 0, T = 1100, t0 = performance.now();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !to) { el.textContent = to.toLocaleString('en-US'); return; }
  const step = t => { const k = Math.min(1, (t - t0) / T); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('en-US'); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
function fx() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(x => { x.classList.add('in'); x.querySelectorAll('[data-count]').forEach(count); }); return; }
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); x.target.querySelectorAll('[data-count]').forEach(count); io.unobserve(x.target); } }), { threshold: .12 });
  els.forEach(x => io.observe(x));
}
async function render() {
  const pg = document.body.dataset.page, qs = new URLSearchParams(location.search);
  try { const f = JSON.parse(sessionStorage.getItem('fl')); sessionStorage.removeItem('fl'); if (f) flash = f; } catch {}
  nav(); footer();
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
  $('#app').innerHTML = skel();
  let h;
  try { h = await (R[pg === 'index' ? '' : pg] || (() => err(404, 'Хуудас олдсонгүй', 'Хайсан хуудас байхгүй.')))([pg, qs.get('id')], qs); }
  catch (x) { console.error(x); h = err(500, 'Алдаа гарлаа', 'supabase.sql-ийг ажиллуулсан эсэхээ шалгаад дахин оролдоно уу.'); }
  $('#app').innerHTML = h; nav(); fx(); refreshBell();
  if (flash) toast(flash[0], flash[1]); flash = null;
}
Promise.all([loadMe(), loadCats()]).then(render);
