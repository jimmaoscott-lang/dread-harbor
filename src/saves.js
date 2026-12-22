// One saved game, kept in this browser. IndexedDB can hold the simulation as it is, links between objects included.
const open = () => new Promise((ok, no) => { const r = indexedDB.open('dread-harbor', 1); r.onupgradeneeded = () => r.result.createObjectStore('saves'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const run = async (mode, fn) => { const db = await open(); try { return await new Promise((ok, no) => { const t = db.transaction('saves', mode), q = fn(t.objectStore('saves')); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error); }); } finally { db.close(); } };
export const VERSION = 1; // raise this when old saves can no longer be read
export const writeSave = d => run('readwrite', s => s.put({ ...d, version: VERSION }, 'auto'));
export const clearSave = () => run('readwrite', s => s.delete('auto'));
export const readSave = async () => { const d = await run('readonly', s => s.get('auto')); return d?.version === VERSION ? d : null; };
