// Nexabot clip runner 6. Paste in the video-generator tab (Start Frame to Video, Portrait, 1080p, 14 s chosen).
// Needs: IndexedDB fatdb stores files/clips, localStorage __dl2jobs (jobs.json), __okst (approved still ids), __r2done.
// The Drive sender posts every name in __r2done that is not yet in __sent2.
(() => {
  const open = () => new Promise(r => { const q = indexedDB.open('fatdb'); q.onsuccess = () => r(q.result) });
  const get = async (s, k) => { const d = await open(); return new Promise(r => { const q = d.transaction(s).objectStore(s).get(k); q.onsuccess = () => r(q.result) }) };
  const put = async (s, k, v) => { const d = await open(); return new Promise((r, e) => { const t = d.transaction(s, 'readwrite'); t.objectStore(s).put(v, k); t.oncomplete = r; t.onerror = e }) };
  const done = () => JSON.parse(localStorage.__r2done || '{}'), ok = () => JSON.parse(localStorage.__okf2 || '[]'), J = () => JSON.parse(localStorage.__f2jobs);
  const R = window.__R7 = { on: true, log: [], fl: {}, q: J().filter(j => !done()[j.id]).map(j => [j.id, j.id]) };
  const sl = t => new Promise(r => setTimeout(r, t)), lg = s => { R.log.push(new Date().toTimeString().slice(0, 8) + ' ' + s); localStorage.__r7log = JSON.stringify(R.log.slice(-200)) };
  const src = v => (v.currentSrc || v.src || '').split('#')[0], all = () => [...document.querySelectorAll('video')].map(src);
  const urls = tag => { const o = []; document.querySelectorAll('p,div,span').forEach(e => { if (!e.children.length && (e.textContent || '').startsWith(tag + '.')) { let p = e; for (let i = 0; i < 8 && p; i++) { p = p.parentElement; const v = p ? p.querySelectorAll('video') : []; if (v.length == 1) { const u = src(v[0]); if (u && !o.includes(u)) o.push(u); break } if (v.length > 1) break } } }); return o };
  const gb = () => [...document.querySelectorAll('button')].find(b => /^(generate|wait)/i.test(b.innerText.trim())), running = () => /Processing model|RUNNING|QUEUED/i.test(document.body.innerText);
  const sizes = new Set(Object.values(done()));
  (async () => { while (R.on && R.q.length) {
    const jobs = J(), ix = R.q.findIndex(x => ok().includes(jobs.find(j => j.id == x[0]).still)); if (ix < 0) { await sl(4000); continue }
    const it = R.q.splice(ix, 1)[0], [id, name] = it, j = jobs.find(x => x.id == id), tag = id.toUpperCase();
    try { while (R.on && (/wait/i.test(gb().innerText))) await sl(3000); if (!R.on) { R.q.unshift(it); break }
      const ob = [...document.querySelectorAll('button')].find(b => b.innerText.trim() == (j.o || 'Portrait')); if (ob) { ob.click(); await sl(1200) } const before = all(), rm = [...document.querySelectorAll('button')].find(b => b.ariaLabel == 'Remove file'); if (rm) { rm.click(); await sl(1200) }
      const bl = await get('files', j.imgs[0]), dt = new DataTransfer(); dt.items.add(new File([bl], j.imgs[0] + '.png', { type: bl.type || 'image/png' }));
      const inp = document.querySelector('input[type=file]'); inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true })); await sl(2500);
      const ta = document.querySelector('textarea'); Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(ta, j.prompt); ta.dispatchEvent(new Event('input', { bubbles: true }));
      for (let i = 0; i < 60 && gb().disabled; i++) await sl(1000); await sl(1500); if (!ta.value.startsWith(tag)) { R.q.unshift(it); await sl(5000); continue }
      gb().click(); lg('submit ' + name); const t0 = Date.now(); let got = null;
      while (R.on && Date.now() - t0 < 420000) { await sl(4000); let n = urls(tag).filter(u => !before.includes(u)); if (n.length) { got = n[0]; break } if (Date.now() - t0 > 40000 && !running()) { await sl(8000); n = urls(tag).filter(u => !before.includes(u)); if (n.length) got = n[0]; break } }
      if (!got) { R.fl[id] = (R.fl[id] || 0) + 1; lg('blocked ' + name + ' x' + R.fl[id]); R.fl[id] < 4 ? R.q.push(it) : lg('GAVE UP ' + name); continue }
      await sl(3000); const b = await (await fetch(got)).blob(); if (b.size < 4e6 || sizes.has(b.size)) { lg('bad size ' + name); R.q.push(it); await sl(10000); continue }
      sizes.add(b.size); await put('clips', 'ak1_' + name, b); const d = done(); d[name] = b.size; localStorage.__r2done = JSON.stringify(d); lg('ok ' + name + ' ' + b.size)
    } catch (e) { lg('ERR ' + e.message.slice(0, 80)); R.q.push(it); await sl(10000) } } lg('END') })()
})()
