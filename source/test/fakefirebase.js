// محاكاة مبسطة لمكتبة Firebase (compat) مع تطبيق قواعد الأمان عبر targaryen
const targaryen = require('/tmp/fb/node_modules/targaryen');
function makeShared(rules) { return { rules, data: {}, clients: [], n: 0 }; }
function clone(v) { return v === undefined ? null : JSON.parse(JSON.stringify(v)); }
function norm(p) { return '/' + String(p || '').replace(/^\/+|\/+$/g, ''); }
function getAt(data, p) { let cur = data; for (const k of norm(p).split('/').filter(Boolean)) { if (cur == null || typeof cur !== 'object') return null; cur = cur[k]; } return cur === undefined ? null : clone(cur); }
function stripSv(v) { if (v && typeof v === 'object') { if (v['.sv']) return Date.now(); const o = Array.isArray(v) ? [] : {}; for (const k in v) o[k] = stripSv(v[k]); return o; } return v; }
function makeFirebase(shared) {
  const listeners = [];
  const authObj = { currentUser: null,
    onAuthStateChanged(cb) { setTimeout(() => cb(authObj.currentUser), 0); return () => {}; },
    signInAnonymously() { authObj.currentUser = { uid: 'anon' + (++shared.n) }; return Promise.resolve({ user: authObj.currentUser }); } };
  function tdb() { return targaryen.database(shared.rules, shared.data).as(authObj.currentUser ? { uid: authObj.currentUser.uid, provider: 'anonymous' } : null); }
  function notifyAll() { for (const c of shared.clients) c._notify(); }
  function commit(fn) {
    return new Promise((res, rej) => setTimeout(() => {
      const r = fn(tdb());
      if (!r.allowed) { const e = new Error('PERMISSION_DENIED: Permission denied'); e.code = 'PERMISSION_DENIED'; return rej(e); }
      shared.data = r.newDatabase.root.$value() || {}; notifyAll(); res();
    }, 1));
  }
  function ref(path) {
    path = norm(path);
    return {
      on(ev, cb, err) {
        if (path === '/.info/connected') { setTimeout(() => cb({ val: () => true }), 0); return; }
        const l = { path, cb, err, active: true, last: undefined };
        listeners.push(l);
        setTimeout(() => fire(l), 0);
      },
      off() { listeners.forEach(l => { if (l.path === path) l.active = false; }); },
      once() { return new Promise((res, rej) => setTimeout(() => { const r = tdb().read(path); if (!r.allowed) { const e = new Error('PERMISSION_DENIED'); e.code = 'PERMISSION_DENIED'; return rej(e); } const v = getAt(shared.data, path); res({ val: () => v }); }, 1)); },
      set(v) { return commit(d => d.write(path, stripSv(clone(v)))); },
      update(patch) { return commit(d => d.update(path, stripSv(clone(patch)))); },
      remove() { return commit(d => d.write(path, null)); }
    };
  }
  function fire(l) {
    if (!l.active) return;
    const r = tdb().read(l.path);
    if (!r.allowed) { l.active = false; if (l.err) { const e = new Error('permission_denied'); e.code = 'PERMISSION_DENIED'; l.err(e); } return; }
    const v = getAt(shared.data, l.path), j = JSON.stringify(v);
    if (j === l.last) return; l.last = j; l.cb({ val: () => clone(v) });
  }
  const client = { _notify() { listeners.forEach(fire); } };
  shared.clients.push(client);
  const dbObj = { ref };
  const fb = { initializeApp() { return {}; }, auth: () => authObj, database: Object.assign(() => dbObj, { ServerValue: { TIMESTAMP: { '.sv': 'timestamp' } } }), _auth: authObj, _ref: ref };
  return fb;
}
module.exports = { makeShared, makeFirebase };
