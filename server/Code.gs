// ===== כתבו כאן סיסמה לדף הניהול (8 תווים לפחות) =====
const ADMIN_PASSWORD = '';
// ======================================================

// הלוגיקה של ההזמנות. אותו קוד רץ בשרת (Apps Script) ובמצב ההדגמה.
// הכיתות שאפשר לבחור בהזמנה
const CLASSES = ["כיתת הרב עמיחי", "כיתת הרב עוזי", "כיתת הרב דוד", "כיתת הרב שמואל", "כיתת הרב רפאל", "כיתת הרב אפי", "כיתת הרב יצחק", "כיתת הרב מלכו", "כיתת הרב ישראל", "כיתת הרב אסף הקטנה", "כיתת הרב אסף הגדולה", "בוגר''צ","אחר"];
// גוונים של הצבעים באדיב, לפי השם
const COLOR_HEX = {"לבן": "#ffffff", "שחור": "#141414", "אפור אמריקאי": "#b2b2b2", "כחול ים": "#1d11ed", "בורדו": "#8d3649", "ירוק בנטון": "#347a44", "סגול כהה": "#3a0176", "אדום": "#f00001", "כחול כהה": "#01004c", "ירוק כהה": "#004101", "טורקיז": "#247bb1", "כתום": "#f77618", "צהוב": "#f0dd1f", "לילך": "#a699c7", "סגול חציל": "#81007f", "ורוד בהיר": "#ffacd6", "תכלת": "#b1d6e8", "ירוק זית": "#6e6d37", "אופוויט": "#fbf8d5", "ורוד זועק": "#ff0080", "חום": "#743f2f", "מגב לוטר": "#979677", "צהוב בננה": "#fcfdaf", "ירוק תפוח": "#c5e76c", "בז": "#e7c28d", "אפור בטון": "#918d8c", "אפור כהה אמריקאי": "#6c6c67", "חום כאמל": "#c78934", "אפור בהיר": "#a9a7a8", "צהוב זוהר": "#f4fe49", "ורוד זוהר": "#fd70ba", "ירוק זוהר": "#54ee3e", "חום בהיר": "#a15a19", "ירוק זית בהיר": "#9a9a62", "אבן בהיר": "#d8d0c0", "משולב": "#262626"};
function fail(m) { throw new Error('USER:' + m); }
function clean(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().replace(/^[=+\-@'\s]+/, '').slice(0, max);
}
function isOpen(s, today) { return s.open !== false && !(s.deadline && today > s.deadline); }
function publicOrder(o) {
  return { id: o.id, token: o.token, name: o.name, cls: o.cls || '', lines: o.lines, total: o.total, status: o.status };
}
// הפריטים מאדיב (מחירי הספק, כולל מע"מ). נטענים פעם אחת כשאין עדיין פריטים
const SEED = [{"name": "חולצת טריקו קצרה 160 גרם", "price": 25, "kind": "tee", "sizes": ["10", "12", "14", "16", "S", "M", "L", "EE", "XXXL"], "colors": [{"n": "לבן", "h": "#ffffff"}, {"n": "שחור", "h": "#141414"}, {"n": "אפור אמריקאי", "h": "#b2b2b2"}, {"n": "כחול ים", "h": "#1d11ed"}, {"n": "בורדו", "h": "#8d3649"}, {"n": "ירוק בנטון", "h": "#347a44"}, {"n": "סגול כהה", "h": "#3a0176"}, {"n": "אדום", "h": "#f00001"}, {"n": "כחול כהה", "h": "#01004c"}, {"n": "ירוק כהה", "h": "#004101"}, {"n": "טורקיז", "h": "#247bb1"}, {"n": "כתום", "h": "#f77618"}, {"n": "צהוב", "h": "#f0dd1f"}, {"n": "לילך", "h": "#a699c7"}, {"n": "סגול חציל", "h": "#81007f"}, {"n": "ורוד בהיר", "h": "#ffacd6"}, {"n": "תכלת", "h": "#b1d6e8"}, {"n": "ירוק זית", "h": "#6e6d37"}, {"n": "אופוויט", "h": "#fbf8d5"}, {"n": "ורוד זועק", "h": "#ff0080"}, {"n": "חום", "h": "#743f2f"}, {"n": "מגב לוטר", "h": "#979677"}, {"n": "צהוב בננה", "h": "#fcfdaf"}, {"n": "ירוק תפוח", "h": "#c5e76c"}, {"n": "בז", "h": "#e7c28d"}, {"n": "אפור בטון", "h": "#918d8c"}, {"n": "אפור כהה אמריקאי", "h": "#6c6c67"}, {"n": "חום כאמל", "h": "#c78934"}], "src": "https://adiv.biz/product/28", "views": [{"src": "img/28-0.webp", "t": 1, "logo": [0.625, 0.26, 0.12]}, {"src": "img/28-1.webp", "t": 1}, {"src": "img/28-2.webp", "t": 1, "logo": [0.5, 0.36, 0.34]}, {"src": "img/28-3.webp", "t": 1}]}, {"name": "חולצת דרייפיט קצרה", "price": 23, "kind": "tee", "sizes": ["S", "M", "L", "EE", "XXXL"], "colors": [{"n": "לבן", "h": "#ffffff"}, {"n": "שחור", "h": "#141414"}, {"n": "כחול ים", "h": "#1d11ed"}, {"n": "בורדו", "h": "#8d3649"}, {"n": "אדום", "h": "#f00001"}, {"n": "כחול כהה", "h": "#01004c"}, {"n": "ירוק כהה", "h": "#004101"}, {"n": "טורקיז", "h": "#247bb1"}, {"n": "לילך", "h": "#a699c7"}, {"n": "ורוד בהיר", "h": "#ffacd6"}, {"n": "תכלת", "h": "#b1d6e8"}, {"n": "מגב לוטר", "h": "#979677"}, {"n": "צהוב בננה", "h": "#fcfdaf"}, {"n": "אפור בהיר", "h": "#a9a7a8"}, {"n": "צהוב זוהר", "h": "#f4fe49"}, {"n": "ורוד זוהר", "h": "#fd70ba"}, {"n": "ירוק זוהר", "h": "#54ee3e"}, {"n": "בז", "h": "#e7c28d"}, {"n": "ירוק תפוח", "h": "#c5e76c"}, {"n": "חום בהיר", "h": "#a15a19"}], "src": "https://adiv.biz/product/240", "views": [{"src": "img/240-0.webp", "t": 1, "logo": [0.63, 0.27, 0.12]}, {"src": "img/240-1.webp", "t": 1, "logo": [0.5, 0.36, 0.34]}]}, {"name": "חולצת טריקו כותנה שרוול ארוך", "price": 27, "kind": "long", "sizes": ["16", "S", "M", "L", "EE"], "colors": [{"n": "לבן", "h": "#ffffff"}, {"n": "שחור", "h": "#141414"}, {"n": "אפור אמריקאי", "h": "#b2b2b2"}, {"n": "כחול כהה", "h": "#01004c"}, {"n": "ירוק כהה", "h": "#004101"}, {"n": "ירוק זית", "h": "#6e6d37"}, {"n": "מגב לוטר", "h": "#979677"}, {"n": "אפור בטון", "h": "#918d8c"}], "src": "https://adiv.biz/product/242", "views": [{"src": "img/242-0.webp", "t": 1, "logo": [0.62, 0.27, 0.11]}, {"src": "img/242-1.webp", "t": 1, "logo": [0.5, 0.35, 0.32]}]}, {"name": "חולצת דרייפיט שרוול ארוך", "price": 27, "kind": "long", "sizes": ["16", "S", "M", "L", "EE", "XXXL"], "colors": [{"n": "לבן", "h": "#ffffff"}, {"n": "שחור", "h": "#141414"}, {"n": "כחול כהה", "h": "#01004c"}, {"n": "מגב לוטר", "h": "#979677"}], "src": "https://adiv.biz/product/1947", "views": [{"src": "img/1947-0.webp", "t": 1, "logo": [0.62, 0.26, 0.11]}, {"src": "img/1947-1.webp", "t": 1, "logo": [0.5, 0.35, 0.32]}]}, {"name": "חולצת טריקו שרוול 3/4", "price": 26, "kind": "long", "sizes": ["10", "12", "14", "16", "S", "M", "L", "EE"], "colors": [{"n": "לבן", "h": "#ffffff"}, {"n": "שחור", "h": "#141414"}, {"n": "אפור אמריקאי", "h": "#b2b2b2"}, {"n": "כחול ים", "h": "#1d11ed"}, {"n": "בורדו", "h": "#8d3649"}, {"n": "סגול כהה", "h": "#3a0176"}, {"n": "אדום", "h": "#f00001"}, {"n": "כחול כהה", "h": "#01004c"}, {"n": "ירוק כהה", "h": "#004101"}, {"n": "טורקיז", "h": "#247bb1"}, {"n": "סגול חציל", "h": "#81007f"}, {"n": "ורוד בהיר", "h": "#ffacd6"}, {"n": "ירוק זית", "h": "#6e6d37"}, {"n": "צהוב בננה", "h": "#fcfdaf"}, {"n": "ירוק תפוח", "h": "#c5e76c"}, {"n": "אפור בטון", "h": "#918d8c"}], "src": "https://adiv.biz/product/52", "views": [{"src": "img/52-0.webp", "t": 1, "logo": [0.63, 0.27, 0.11]}, {"src": "img/52-1.webp", "t": 1, "logo": [0.5, 0.36, 0.32]}]}, {"name": "גופיית חוף פתח רחב", "price": 25, "kind": "tank", "sizes": ["S", "M", "L", "EE"], "colors": [{"n": "לבן", "h": "#ffffff"}, {"n": "שחור", "h": "#141414"}, {"n": "בורדו", "h": "#8d3649"}, {"n": "כחול כהה", "h": "#01004c"}, {"n": "ירוק כהה", "h": "#004101"}, {"n": "מגב לוטר", "h": "#979677"}], "src": "https://adiv.biz/product/1852", "views": [{"src": "img/1852-0.webp", "t": 1, "logo": [0.585, 0.31, 0.1]}, {"src": "img/1852-1.webp", "t": 1, "logo": [0.5, 0.37, 0.28]}]}, {"name": "קפוצ'ון פרימיום עם כובע וכיס", "price": 60, "kind": "hoodie", "sizes": ["10", "12", "14", "16", "S", "M", "L", "EE", "XXXL"], "colors": [{"n": "לבן", "h": "#ffffff"}, {"n": "שחור", "h": "#141414"}, {"n": "אפור אמריקאי", "h": "#b2b2b2"}, {"n": "כחול ים", "h": "#1d11ed"}, {"n": "בורדו", "h": "#8d3649"}, {"n": "סגול כהה", "h": "#3a0176"}, {"n": "אדום", "h": "#f00001"}, {"n": "כחול כהה", "h": "#01004c"}, {"n": "ירוק כהה", "h": "#004101"}, {"n": "טורקיז", "h": "#247bb1"}, {"n": "סגול חציל", "h": "#81007f"}, {"n": "ורוד בהיר", "h": "#ffacd6"}, {"n": "תכלת", "h": "#b1d6e8"}, {"n": "חום", "h": "#743f2f"}, {"n": "מגב לוטר", "h": "#979677"}, {"n": "בז", "h": "#e7c28d"}, {"n": "ירוק זית בהיר", "h": "#9a9a62"}, {"n": "אפור בטון", "h": "#918d8c"}, {"n": "אבן בהיר", "h": "#d8d0c0"}], "src": "https://adiv.biz/product/48", "views": [{"src": "img/48-0.webp", "t": 1, "logo": [0.645, 0.34, 0.1]}, {"src": "img/48-1.webp", "t": 1, "logo": [0.5, 0.47, 0.3]}]}, {"name": "קפוצ'ון רוכסן פרימיום עם כובע וכיס", "price": 65, "kind": "zip", "sizes": ["10", "12", "14", "16", "S", "M", "L", "EE", "XXXL"], "colors": [{"n": "לבן", "h": "#ffffff"}, {"n": "שחור", "h": "#141414"}, {"n": "אפור אמריקאי", "h": "#b2b2b2"}, {"n": "כחול כהה", "h": "#01004c"}, {"n": "בז", "h": "#e7c28d"}, {"n": "אפור בטון", "h": "#918d8c"}], "src": "https://adiv.biz/product/49", "views": [{"src": "img/49-0.webp", "t": 1, "logo": [0.655, 0.34, 0.1]}, {"src": "img/49-1.webp", "t": 1, "logo": [0.5, 0.47, 0.3]}]}, {"name": "סווטשירט פרימיום ללא כובע וכיס", "price": 50, "kind": "crew", "sizes": ["10", "12", "14", "16", "S", "M", "L", "EE"], "colors": [{"n": "לבן", "h": "#ffffff"}, {"n": "שחור", "h": "#141414"}, {"n": "אפור אמריקאי", "h": "#b2b2b2"}, {"n": "כחול ים", "h": "#1d11ed"}, {"n": "בורדו", "h": "#8d3649"}, {"n": "סגול כהה", "h": "#3a0176"}, {"n": "אדום", "h": "#f00001"}, {"n": "כחול כהה", "h": "#01004c"}, {"n": "ירוק כהה", "h": "#004101"}, {"n": "טורקיז", "h": "#247bb1"}, {"n": "סגול חציל", "h": "#81007f"}, {"n": "מגב לוטר", "h": "#979677"}], "src": "https://adiv.biz/product/47", "views": [{"src": "img/47-0.webp", "t": 1, "logo": [0.63, 0.27, 0.11]}, {"src": "img/47-1.webp", "t": 1, "logo": [0.5, 0.36, 0.32]}]}, {"name": "מיקרו פליז אדיב", "price": 70, "kind": "fleece", "sizes": ["S", "M", "L", "XL", "XXL"], "colors": [{"n": "שחור", "h": "#141414"}], "src": "https://adiv.biz/product/2111", "views": [{"src": "img/2111-0.webp", "t": 0, "logo": [0.64, 0.31, 0.1]}, {"src": "img/2111-1.webp", "t": 0, "logo": [0.5, 0.36, 0.3]}]}, {"name": "מכנס דרייפיט משולב", "price": 23, "kind": "shorts", "sizes": ["16", "S", "M", "L", "EE"], "colors": [{"n": "משולב", "h": "#262626"}], "src": "https://adiv.biz/product/241", "views": [{"src": "img/241-0.webp", "t": 0, "logo": [0.66, 0.36, 0.1]}]}, {"name": "מכנס ריצה פרימיום עם טייץ", "price": 53, "kind": "tights", "sizes": ["S", "M", "L", "XL", "XXL"], "colors": [{"n": "שחור", "h": "#141414"}], "src": "https://adiv.biz/product/2126", "views": [{"src": "img/2126-0.webp", "t": 0, "logo": [0.66, 0.33, 0.1]}]}, {"name": "מכנס טרנינג ארוך", "price": 53, "kind": "pants", "sizes": ["10", "12", "14", "16", "S", "M", "L", "EE"], "colors": [{"n": "שחור", "h": "#141414"}, {"n": "אפור אמריקאי", "h": "#b2b2b2"}, {"n": "כחול כהה", "h": "#01004c"}], "src": "https://adiv.biz/product/54", "views": [{"src": "img/54-0.webp", "t": 1, "logo": [0.6, 0.22, 0.08]}, {"src": "img/54-1.webp", "t": 1}]}];
// הלוגו של הישיבה בצבע אחד (שקוף, נצבע בשחור או לבן לפי הבגד)
const DEFAULT_LOGO = 'data:image/png;base64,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';
function seedOnce(store) {
  if (!store.flag('logo')) {
    if (!store.logo().img) store.setLogo({ img: DEFAULT_LOGO, pos: 'center' });
    store.setFlag('logo');
  }
  // עדכון: כל המידות של אדיב וחולצת 3/4. שומר על המחירים והצבעים שהמארגן שינה
  if (store.flag('seeded') && !store.flag('seed4')) {
    const items = store.items();
    SEED.forEach(sd => {
      const it = items.find(x => x.src === sd.src);
      if (it) { it.sizes = sd.sizes.slice(); if (!(it.views || []).length) it.views = sd.views; store.putItem(it, store.pics(it.id)); }
      else store.putItem(Object.assign({ id: store.uuid(), active: true, img: '' }, JSON.parse(JSON.stringify(sd))), {});
    });
    store.setFlag('seed4');
  }
  // עדכון מחירים: המחיר החדש לכל פריט מאדיב (פעם אחת)
  if (store.flag('seeded') && !store.flag('price1')) {
    store.items().forEach(it => { const sd = SEED.find(x => x.src === it.src); if (sd && it.price !== sd.price) { it.price = sd.price; store.putItem(it, store.pics(it.id)); } });
    store.setFlag('price1');
  }
  if (store.flag('seeded')) return;
  if (!store.items().length) SEED.forEach(i => store.putItem(Object.assign({ id: store.uuid(), active: true, img: '' }, JSON.parse(JSON.stringify(i))), {}));
  store.setFlag('seeded');
  store.setFlag('seed4');
  store.setFlag('price1');
}
function core(store, q) {
  seedOnce(store);
  const s = store.settings();
  switch (q.a) {
    case 'shop':
      return { settings: s, open: isOpen(s, store.today()), items: store.items().filter(i => i.active), logo: store.logo() };
    case 'order': {
      const rid = clean(q.rid, 60);
      if (rid.length < 16) fail('בקשה לא תקינה');
      const all = store.orders(), dup = all.find(o => o.rid === rid);
      if (dup) return publicOrder(dup);
      if (!isOpen(s, store.today())) fail('ההזמנות נסגרו');
      if (all.length >= 2000) fail('אי אפשר לקבל עוד הזמנות');
      const name = clean(q.name, 60), phone = String(q.phone || '').replace(/\D/g, '').replace(/^972/, '0').slice(0, 15);
      if (name.length < 2) fail('חסר שם מלא');
      if (!/^0\d{8,9}$/.test(phone)) fail('מספר הטלפון לא תקין');
      const cls = String(q.cls || '');
      if (!CLASSES.includes(cls)) fail('בחרו כיתה');
      if (!Array.isArray(q.lines) || !q.lines.length || q.lines.length > 30) fail('הסל ריק');
      const items = store.items();
      const lines = q.lines.map(l => {
        const it = items.find(i => i.id === l.item && i.active);
        if (!it) fail('אחד הפריטים כבר לא זמין. רעננו את הדף');
        const qty = Math.floor(Number(l.qty));
        if (!(qty >= 1 && qty <= 50)) fail('כמות לא תקינה');
        if (it.colors.length ? !it.colors.some(c => c.n === l.color) : l.color) fail('הצבע כבר לא זמין ב' + it.name);
        if (it.sizes.length ? !it.sizes.includes(l.size) : l.size) fail('המידה כבר לא זמינה ב' + it.name);
        return { item: it.id, name: it.name, color: l.color || '', size: l.size || '', qty, price: it.price };
      });
      const total = Math.round(lines.reduce((t, l) => t + l.qty * l.price, 0) * 100) / 100;
      if (total !== q.total) fail('המחיר התעדכן. רעננו את הדף ובדקו שוב');
      const o = { id: store.nextId(), rid, token: store.uuid(), at: store.now(), name, phone, cls, note: clean(q.note, 300), lines, total, status: 'claimed' };
      store.putOrder(o);
      return publicOrder(o);
    }
    case 'pics': return store.pics(String(q.item));
    case 'mine':
    case 'claim': {
      const o = store.orders().find(x => x.token === String(q.token));
      if (!o) fail('ההזמנה לא נמצאה');
      if (q.a === 'claim' && o.status === 'pending') { o.status = 'claimed'; store.putOrder(o); }
      return publicOrder(o);
    }
    case 'login':
      if (!store.checkPassword(String(q.password || ''))) fail('סיסמה שגויה');
      return { session: store.newSession() };
  }
  if (!store.validSession(String(q.session || ''))) fail('צריך להתחבר מחדש');
  switch (q.a) {
    case 'admin':
      return { settings: s, items: store.items(), orders: store.orders(), logo: store.logo() };
    case 'status': {
      const o = store.orders().find(x => x.id === q.id);
      if (!o) fail('ההזמנה לא נמצאה');
      if (!['pending', 'claimed', 'paid'].includes(q.status)) fail('סטטוס לא תקין');
      o.status = q.status; o.paidAt = q.status === 'paid' ? store.now() : '';
      store.putOrder(o);
      return o;
    }
    case 'delOrder': store.delOrder(q.id); return {};
    case 'saveItem': {
      const i = q.item || {}, price = Math.round(Number(i.price) * 100) / 100;
      const okImg = v => v.length <= 48000 && /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(v);
      const okView = v => v.length <= 49000 && /^data:image\/(webp|png);base64,[A-Za-z0-9+\/=]+$/.test(v);
      const old = i.id ? store.pics(String(i.id)) : {}, pics = {};
      const it = { id: clean(i.id, 60) || store.uuid(), name: clean(i.name, 60), price, active: i.active !== false,
        kind: ['tee', 'long', 'crew', 'tank', 'hoodie', 'zip', 'fleece', 'shorts', 'tights', 'pants'].includes(i.kind) ? i.kind : 'tee',
        src: /^https:\/\/[^\s"'<>]+$/.test(i.src) ? String(i.src).slice(0, 300) : '',
        sizes: [...new Set((i.sizes || []).map(x => clean(x, 20)).filter(Boolean))].slice(0, 40),
        colors: (i.colors || []).map(c => ({ n: clean(c.n, 30), h: /^#[0-9a-f]{6}$/i.test(c.h) ? c.h : '#888888' })).filter((c, k, a) => c.n && a.findIndex(d => d.n === c.n) === k).slice(0, 30),
        img: String(i.img || ''),
        views: (Array.isArray(i.views) ? i.views : []).filter(v => v && /^(img\/[\w-]+\.webp|cell:[0-3])$/.test(v.src)).slice(0, 4)
          .map(v => Object.assign({ src: v.src, t: v.t ? 1 : 0 }, Array.isArray(v.logo) && v.logo.length === 3 && v.logo.every(n => typeof n === 'number' && n >= 0 && n <= 1) ? { logo: v.logo } : {})) };
      if (!it.name) fail('חסר שם לפריט');
      if (i.price === '' || i.price == null || !(price >= 0 && price <= 100000)) fail('חסר מחיר תקין');
      if (it.img && !okImg(it.img)) fail('התמונה לא תקינה');
      // תמונה לכל צבע. אם הדף לא שלח תמונה לצבע, נשארת התמונה הקיימת
      it.colors.forEach(c => {
        const sent = i.colors.find(x => clean(x.n, 30) === c.n), v = sent.img === undefined ? old[c.n] || '' : String(sent.img || '');
        if (v && !okImg(v)) fail('התמונה של ' + c.n + ' לא תקינה');
        if (v) { pics[c.n] = v; c.p = 1; }
      });
      // תמונות זווית שמורות בגיליון (מייבוא מאדיב או מהעלאה)
      const vd = i.viewData || {};
      it.views = it.views.filter(v => {
        if (!v.src.startsWith('cell:')) return true;
        const k = v.src.slice(5), d = vd[k] === undefined ? old['__v' + k] || '' : String(vd[k] || '');
        if (d && !okView(d)) fail('תמונת הזווית לא תקינה');
        if (d) pics['__v' + k] = d;
        return !!d;
      });
      store.putItem(it, pics);
      return it;
    }
    case 'delItem': store.delItem(q.id); return {};
    case 'moveItem': store.moveItem(String(q.id), q.dir < 0 ? -1 : 1); return {};
    case 'adivList': return store.adivList();
    case 'adivProduct': return store.adivProduct(String(Math.floor(Number(q.id)) || ''));
    case 'adivImg': return store.adivImg(String(q.url || ''));
    case 'saveSettings': {
      const n = q.settings || {}, link = String(n.payLink || '').trim();
      if (link && !/^https:\/\/[^\s"'<>]+$/.test(link)) fail('קישור התשלום צריך להתחיל ב־https://');
      const r = { title: clean(n.title, 60) || 'הזמנת חולצות', intro: clean(n.intro, 200), payLink: link.slice(0, 500),
        payPhone: String(n.payPhone || '').replace(/[^\d-]/g, '').slice(0, 15), open: n.open !== false,
        deadline: /^\d{4}-\d\d-\d\d$/.test(n.deadline) ? n.deadline : '' };
      store.setSettings(r);
      return r;
    }
    case 'saveLogo': {
      const img = String(q.img || ''), pos = ['center', 'left'].includes(q.pos) ? q.pos : 'center';
      if (img && (img.length > 60000 || !/^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(img))) fail('הלוגו לא תקין');
      const r = { img, pos };
      store.setLogo(r);
      return r;
    }
    case 'logout': store.dropSession(q.session); return {};
  }
  fail('פעולה לא מוכרת');
}

// ----- אחסון ב-Google Sheets. הסקריפט חייב להיות מחובר לגיליון (תוספים > Apps Script) -----
const ORDER_HEAD = ['מספר', 'תאריך', 'שם', 'טלפון', 'פירוט', 'סכום', 'סטטוס', 'הערה', 'נתונים (לא לערוך)', 'כיתה'];
const ITEM_HEAD = ['מזהה', 'שם', 'מחיר', 'נתונים (לא לערוך)', 'תמונה'].concat(Array.from({ length: 30 }, (_, k) => 'תמונת צבע ' + (k + 1))).concat(['זווית 1', 'זווית 2', 'זווית 3', 'זווית 4']);
const READ_ONLY = ['pics', 'mine', 'adivList', 'adivProduct', 'adivImg'];
function cfg_() {
  const sh = sheet_('הגדרות', ['לוגו (לא לערוך)']);
  return sh.getRange(2, 1);
}
const STATUS_HE = { pending: 'לא שילם', claimed: 'ממתין לאישור', paid: 'שילם' };

function sheet_(name, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.setRightToLeft(true);
    if (sh.getMaxColumns() < head.length) sh.insertColumnsAfter(sh.getMaxColumns(), head.length - sh.getMaxColumns());
    sh.getRange(1, 1, sh.getMaxRows(), head.length).setNumberFormat('@');
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}
function rows_(sh, width) {
  const n = sh.getLastRow() - 1;
  return n > 0 ? sh.getRange(2, 1, n, width).getValues() : [];
}
function put_(sh, width, id, row) {
  const k = rows_(sh, 1).findIndex(r => String(r[0]) === String(id));
  const at = k < 0 ? sh.getLastRow() + 1 : k + 2;
  if (at > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 50);
  sh.getRange(at, 1, 1, width).setNumberFormat('@').setValues([row]);
}
function del_(sh, id) {
  const k = rows_(sh, 1).findIndex(r => String(r[0]) === String(id));
  if (k >= 0) sh.deleteRow(k + 2);
}
function sessions_(p) {
  const all = JSON.parse(p.getProperty('sessions') || '{}'), now = Date.now();
  Object.keys(all).forEach(k => { if (all[k] < now) delete all[k]; });
  return all;
}
function store_() {
  const p = PropertiesService.getScriptProperties();
  const O = () => { const sh = sheet_('הזמנות', ORDER_HEAD); if (sh.getRange(1, 10).getValue() !== 'כיתה') sh.getRange(1, 10).setValue('כיתה').setFontWeight('bold'); return sh; }, I = () => sheet_('פריטים', ITEM_HEAD);
  return {
    settings: () => JSON.parse(p.getProperty('settings') || '{"title":"הזמנת חולצות","intro":"","payLink":"","payPhone":"","open":true,"deadline":""}'),
    setSettings: o => p.setProperty('settings', JSON.stringify(o)),
    items: () => rows_(I(), 5).filter(r => r[3]).map(r => Object.assign(JSON.parse(r[3]), { img: String(r[4] || '') })),
    putItem: (i, pics) => put_(I(), 39, i.id, [i.id, i.name, String(i.price), JSON.stringify(Object.assign({}, i, { img: '' })), i.img]
      .concat(Array.from({ length: 30 }, (_, k) => (i.colors[k] && pics[i.colors[k].n]) || ''))
      .concat([0, 1, 2, 3].map(k => pics['__v' + k] || ''))),
    pics: id => {
      const sh = I(), k = rows_(sh, 4).findIndex(r => String(r[0]) === id), out = {};
      if (k < 0) return out;
      const r = sh.getRange(k + 2, 1, 1, 39).getValues()[0];
      JSON.parse(r[3]).colors.forEach((c, j) => { if (r[5 + j]) out[c.n] = String(r[5 + j]); });
      [0, 1, 2, 3].forEach(j => { if (r[35 + j]) out['__v' + j] = String(r[35 + j]); });
      return out;
    },
    delItem: id => del_(I(), id),
    moveItem: (id, dir) => {
      const sh = I(), ids = rows_(sh, 1).map(r => String(r[0])), k = ids.indexOf(id), j = k + dir;
      if (k < 0 || j < 0 || j >= ids.length) return;
      const a = sh.getRange(k + 2, 1, 1, 39), b = sh.getRange(j + 2, 1, 1, 39), va = a.getValues(), vb = b.getValues();
      a.setValues(vb); b.setValues(va);
    },
    adivList: () => adivList_(),
    adivProduct: id => adivProduct_(id),
    adivImg: url => adivImg_(url),
    orders: () => rows_(O(), 9).filter(r => r[8]).map(r => JSON.parse(r[8])),
    putOrder: o => put_(O(), 10, o.id, [String(o.id), Utilities.formatDate(new Date(o.at), 'Asia/Jerusalem', 'dd/MM/yyyy HH:mm'), o.name, o.phone,
      o.lines.map(l => [l.name, l.color, l.size].filter(Boolean).join(' ') + ' x' + l.qty).join(', '), String(o.total), STATUS_HE[o.status], o.note, JSON.stringify(o), o.cls || '']),
    delOrder: id => del_(O(), id),
    nextId: () => { const n = Number(p.getProperty('lastId') || 100) + 1; p.setProperty('lastId', String(n)); return n; },
    uuid: () => Utilities.getUuid(),
    flag: k => p.getProperty('flag_' + k) === '1',
    setFlag: k => p.setProperty('flag_' + k, '1'),
    logo: () => ({ img: String(cfg_().getValue() || ''), pos: p.getProperty('logoPos') || 'center' }),
    setLogo: l => { cfg_().setNumberFormat('@').setValue(l.img); p.setProperty('logoPos', l.pos); },
    now: () => new Date().toISOString(),
    today: () => Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'),
    checkPassword: pw => {
      if (ADMIN_PASSWORD.length < 8) fail('לא הוגדרה סיסמה בשרת (8 תווים לפחות)');
      const c = CacheService.getScriptCache(), n = Number(c.get('bad') || 0);
      if (n >= 15) fail('יותר מדי ניסיונות. נסו שוב בעוד 10 דקות');
      if (pw === ADMIN_PASSWORD) { c.remove('bad'); return true; }
      c.put('bad', String(n + 1), 600);
      return false;
    },
    newSession: () => { const all = sessions_(p), k = Utilities.getUuid(); all[k] = Date.now() + 30 * 864e5; p.setProperty('sessions', JSON.stringify(all)); return k; },
    validSession: k => Object.prototype.hasOwnProperty.call(sessions_(p), k),
    dropSession: k => { const all = sessions_(p); delete all[k]; p.setProperty('sessions', JSON.stringify(all)); }
  };
}
function doPost(e) {
  const lock = LockService.getScriptLock();
  let out;
  try {
    const q = JSON.parse(e.postData.contents);
    if (!READ_ONLY.includes(q.a) && !lock.tryLock(25000)) fail('יש עומס כרגע. נסו שוב');
    out = { ok: true, data: core(store_(), q) };
    SpreadsheetApp.flush();
  } catch (err) {
    const m = String(err && err.message || err);
    if (!m.startsWith('USER:')) console.error(m);
    out = { ok: false, error: m.startsWith('USER:') ? m.slice(5) : 'משהו השתבש. נסו שוב' };
  } finally { lock.releaseLock(); }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
function doGet() { return ContentService.createTextOutput('השרת עובד'); }

// ----- ייבוא מהקטלוג של אדיב -----
function adivGet_(path) {
  let r;
  try { r = UrlFetchApp.fetch('https://adiv.biz' + path, { muteHttpExceptions: true, followRedirects: true, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', 'Accept': 'text/html,application/xhtml+xml', 'Accept-Language': 'he-IL,he;q=0.9' } }); }
  catch (e) { fail('אין גישה לאתר של אדיב (' + String(e.message || e).slice(0, 80) + ')'); }
  if (r.getResponseCode() !== 200) fail('האתר של אדיב חסם את הבקשה (קוד ' + r.getResponseCode() + ')');
  return r.getContentText();
}
function txt_(h) {
  return String(h).replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
}
function abs_(u) { u = String(u).replace(/&amp;/g, '&'); return /^https?:/.test(u) ? u.replace(/^http:/, 'https:') : 'https://adiv.biz' + (u[0] === '/' ? '' : '/') + u; }
function adivList_() {
  const h = adivGet_('/category/1'), cats = [], seen = {};
  let cur = null;
  const re = /<h2[^>]*>([\s\S]*?)<\/h2>|<a[^>]+href="(?:https?:\/\/adiv\.biz)?\/product\/(\d+)[^"]*"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(h))) {
    if (m[1] !== undefined) { cur = { cat: txt_(m[1]), products: [] }; cats.push(cur); continue; }
    if (!cur) { cur = { cat: 'ביגוד', products: [] }; cats.push(cur); }
    const t = txt_(m[3]), pm = t.match(/(\d+(?:\.\d+)?)\s*₪/), img = (m[3].match(/<img[^>]+src="([^"]+)"/i) || [])[1];
    const name = t.replace(/תמונה ללא תיאור|חיסול מלאי|מלאי מוגבל!?|אין אפשרות הדפסה|כולל מע"מ|\d+(?:\.\d+)?\s*₪/g, ' ').replace(/\s+/g, ' ').trim();
    if (!name || cur.products.some(p => p.id === m[2])) continue;
    cur.products.push({ id: m[2], name: name.slice(0, 80), price: pm ? Number(pm[1]) : '', img: img ? abs_(img) : '' });
    seen[m[2]] = 1;
  }
  const out = cats.filter(c => c.products.length);
  if (!out.length) fail('לא הצלחתי לקרוא את הקטלוג של אדיב. אפשר להדביק קישור למוצר');
  return out;
}
function adivProduct_(id) {
  if (!/^\d{1,7}$/.test(id)) fail('מספר מוצר לא תקין');
  const h = adivGet_('/product/' + id + '?productId=' + id);
  const name = txt_((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '').slice(0, 80);
  if (!name) fail('לא הצלחתי לקרוא את המוצר הזה באדיב');
  const pm = txt_(h).match(/₪\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*₪/), price = pm ? Number(pm[1] || pm[2]) : '';
  const images = [];
  (h.match(/(?:https?:\/\/adiv\.biz)?\/storage\/processed\/[^"'\s()<>]*thumb1500[^"'\s()<>]*\.(?:jpe?g|png|webp)/gi) || []).forEach(u => { u = abs_(u); if (images.indexOf(u) < 0) images.push(u); });
  let sizes = [], colors = [];
  const tables = h.match(/<table[\s\S]*?<\/table>/gi) || [];
  const t = tables.find(x => /צבע/.test(txt_(x)));
  if (t) {
    const rows = t.match(/<tr[\s\S]*?<\/tr>/gi) || [];
    const cells = r => r.match(/<t[hd][^>]*>[\s\S]*?<\/t[hd]>/gi) || [];
    if (rows.length) sizes = cells(rows[0]).slice(1).map(c => txt_(c).replace(/\?/g, '').trim()).filter(Boolean);
    rows.slice(1).forEach(r => {
      const c = cells(r)[0]; if (!c) return;
      const n = txt_(c).replace(/^\d+\.\s*/, '').trim(); if (!n || colors.some(x => x.n === n)) return;
      let hx = (c.match(/#([0-9a-f]{6})\b/i) || [])[0];
      const rgb = c.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
      if (!hx && rgb) hx = '#' + [1, 2, 3].map(k => ('0' + Number(rgb[k]).toString(16)).slice(-2)).join('');
      colors.push({ n: n.slice(0, 30), h: COLOR_HEX[n] || (hx || '#888888').toLowerCase() });
    });
  }
  return { id: id, src: 'https://adiv.biz/product/' + id, name: name, price: price, sizes: sizes, colors: colors.slice(0, 30), images: images.slice(0, 12) };
}
function adivImg_(url) {
  if (!/^https:\/\/adiv\.biz\/storage\/[\w\/.\-]+\.(jpe?g|png|webp)$/i.test(url)) fail('כתובת תמונה לא תקינה');
  const r = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) fail('לא הצלחתי להוריד את התמונה');
  const b = r.getBlob();
  return { data: 'data:' + (b.getContentType() || 'image/jpeg') + ';base64,' + Utilities.base64Encode(b.getBytes()) };
}

// בדיקה: להפעיל מהעורך (בחירת testAdiv ואז הפעלה) ולראות את התוצאה ביומן הביצוע
function testAdiv() {
  ['/category/1', '/product/28', '/storage/processed/1/v2/product/thumb1500_wtrmrkV5_optmzr/72/727df0bbefc461df.jpg'].forEach(p => {
    try { const r = UrlFetchApp.fetch('https://adiv.biz' + p, { muteHttpExceptions: true, followRedirects: true }); console.log(p + ' -> ' + r.getResponseCode() + ', ' + r.getContentText().length + ' תווים, ' + (r.getContentText().match(/\/product\/\d+/g) || []).length + ' קישורים למוצרים'); }
    catch (e) { console.log(p + ' -> שגיאה: ' + e.message); }
  });
}
