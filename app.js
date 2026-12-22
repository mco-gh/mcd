import { CDS } from './cds.js';

const TEXT = {
  fr: {
    title: 'Les CD de Migal', lede: `${CDS.length} CD, rangés comme à la maison.`,
    howMouse: 'Survoler un CD pour un aperçu, cliquer pour l’écouter, le glisser pour le ranger ailleurs.',
    howTouch: 'Toucher un CD pour l’écouter ; appuyer longuement puis glisser pour le ranger ailleurs.',
    reset: 'Rétablir l’ordre d’origine', resetDone: 'Ordre d’origine rétabli', undo: 'Annuler', made: 'Fait avec ❤️ par',
    shelves: ['À l’honneur', 'En haut à gauche', 'Au milieu à gauche', 'Plus bas à gauche', 'Tout en bas à gauche', 'En haut à droite', 'Au milieu à droite', 'En bas à droite, rangée du haut', 'En bas à droite, rangée du bas'],
    genres: { reggae: 'Reggae', world: 'Musiques du monde', jazz: 'Jazz', hiphop: 'Hip-hop', chanson: 'Chanson', soul: 'Soul et funk', blues: 'Blues', rock: 'Rock', pop: 'Pop', soundtrack: 'Bande originale', classical: 'Classique', cdr: 'Disque gravé ou vierge' },
    tracks: n => `${n} titre${n > 1 ? 's' : ''}`, time: m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`,
    closeTip: 'Album proche sur Spotify', noneTip: 'Pas trouvé sur Spotify', blankTip: 'Contenu inconnu',
    closeNote: 'Cette édition n’a pas été retrouvée avec certitude sur Spotify. L’album le plus proche :',
    noneNote: 'Ce disque n’a pas été trouvé sur Spotify.',
    blankNote: 'Un disque gravé ou vierge : seul le CD sait ce qu’il contient.',
    open: 'Ouvrir dans Spotify', search: 'Chercher sur Spotify', player: 'Lecteur Spotify', close: 'Fermer',
    shelf: 'Étagère', left: 'Vers la gauche', right: 'Vers la droite',
    auto: 'Lancer la lecture à l’ouverture d’un CD', help: 'Comment écouter ?',
    helpHtml: `<h2 id="help-title">Comment écouter ?</h2>
      <ol><li><a href="https://accounts.spotify.com/login" target="_blank" rel="noopener">Se connecter à Spotify</a> dans ce navigateur, ou créer un compte. Sans connexion, le lecteur ne joue en général que de courts extraits.</li>
      <li>Revenir ici et recharger la page.</li>
      <li>Cliquer sur un CD : la lecture démarre toute seule. Si le navigateur la bloque, appuyer sur ▶ dans le lecteur.</li></ol>
      <p>Toujours des extraits ? Le navigateur bloque sans doute les cookies de Spotify sur les autres sites : les autoriser, ou utiliser « Ouvrir dans Spotify ». Sur un téléphone, ce bouton est souvent le plus simple.</p>
      <p>La musique s’arrête quand on referme le CD. Pour continuer à naviguer en musique, l’ouvrir dans Spotify.</p>`,
    moved: (t, s, p, n) => `${t} : ${s}, position ${p} sur ${n}`, cancelled: 'Déplacement annulé',
  },
  en: {
    title: 'Migal’s CDs', lede: `${CDS.length} CDs, shelved just like at home.`,
    howMouse: 'Hover over a CD for a preview, click to listen, drag it to put it somewhere else.',
    howTouch: 'Tap a CD to listen; press and hold, then drag, to put it somewhere else.',
    reset: 'Restore original order', resetDone: 'Original order restored', undo: 'Undo', made: 'Made with ❤️ by',
    shelves: ['On display', 'Upper left', 'Middle left', 'Lower left', 'Bottom left', 'Upper right', 'Middle right', 'Lower right, top row', 'Lower right, bottom row'],
    genres: { reggae: 'Reggae', world: 'World music', jazz: 'Jazz', hiphop: 'Hip-hop', chanson: 'French chanson', soul: 'Soul and funk', blues: 'Blues', rock: 'Rock', pop: 'Pop', soundtrack: 'Soundtrack', classical: 'Classical', cdr: 'Burned or blank disc' },
    tracks: n => `${n} track${n > 1 ? 's' : ''}`, time: m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`,
    closeTip: 'Similar album on Spotify', noneTip: 'Not found on Spotify', blankTip: 'Contents unknown',
    closeNote: 'This edition couldn’t be matched for certain on Spotify. The closest album:',
    noneNote: 'This disc wasn’t found on Spotify.',
    blankNote: 'A burned or blank disc: only the CD knows what’s on it.',
    open: 'Open in Spotify', search: 'Search on Spotify', player: 'Spotify player', close: 'Close',
    shelf: 'Shelf', left: 'Move left', right: 'Move right',
    auto: 'Start playing when a CD is opened', help: 'How to listen',
    helpHtml: `<h2 id="help-title">How to listen</h2>
      <ol><li><a href="https://accounts.spotify.com/login" target="_blank" rel="noopener">Log in to Spotify</a> in this browser, or create an account. Without logging in, the player generally only plays short previews.</li>
      <li>Come back here and reload the page.</li>
      <li>Click a CD: it starts playing by itself. If the browser blocks that, press ▶ in the player.</li></ol>
      <p>Still only previews? The browser is probably blocking Spotify’s cookies on other sites: allow them, or use “Open in Spotify”. On a phone, that button is often the easiest way.</p>
      <p>The music stops when the CD is closed. To keep it going while browsing, open it in Spotify.</p>`,
    moved: (t, s, p, n) => `${t}: ${s}, position ${p} of ${n}`, cancelled: 'Move cancelled',
  },
};
const PAPER = ['#e8dcc4', '#d9c9b4', '#e3d3cf', '#cfd6cb'];
const $ = s => document.querySelector(s);
const byId = new Map(CDS.map(c => [c.id, c]));
const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const load = k => { try { return localStorage.getItem(k); } catch { return null; } };
const save = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };
const coverUrl = (cd, size) => `https://i.scdn.co/image/${size > 300 ? 'ab67616d0000b273' : 'ab67616d00001e02'}${cd.cover}`;
const color = cd => cd.color ?? (cd.match === 'blank' ? '#d5d6d6' : PAPER[cd.id % PAPER.length]);
const nameOf = cd => cd.artist && cd.artist !== cd.title ? `${cd.artist}, ${cd.title}` : cd.title;

let lang = load('mcd-lang') === 'en' ? 'en' : 'fr';
let t = TEXT[lang];

/* ---------- Order ---------- */
const original = () => TEXT.fr.shelves.map((_, s) => CDS.filter(c => c.shelf === s).map(c => c.id));
function savedOrder() {
  let saved; try { saved = JSON.parse(load('mcd-order')); } catch {}
  const base = original();
  if (!Array.isArray(saved)) return base;
  const seen = new Set();
  const order = base.map((_, s) => (Array.isArray(saved[s]) ? saved[s] : []).filter(id => byId.has(id) && !seen.has(id) && seen.add(id)));
  // CDs added to the collection since this browser last saved go to their own shelf.
  base.forEach((ids, s) => ids.forEach(id => { if (!seen.has(id)) order[s].push(id); }));
  return order;
}
const rows = () => [...document.querySelectorAll('.row')];
const currentOrder = () => rows().map(r => [...r.querySelectorAll('.cd')].map(li => +li.dataset.id));
function saveOrder() {
  const now = JSON.stringify(currentOrder());
  const changed = now !== JSON.stringify(original());
  save('mcd-order', changed ? now : null);
  $('#reset').hidden = !changed;
}

/* ---------- Shelves ---------- */
function cdEl(cd) {
  const li = document.createElement('li');
  li.className = `cd is-${cd.match}`;
  li.dataset.id = cd.id;
  li.style.setProperty('--c', color(cd));
  const who = cd.artist && cd.artist !== cd.title ? `<b>${esc(cd.artist)}</b>` : '';
  const art = cd.cover ? ` style="background-image:url(${coverUrl(cd, 300)})"` : '';
  li.innerHTML = `<button type="button" aria-label="${esc(nameOf(cd))}"><span class="spine">${who}<i>${esc(cd.title)}</i></span><span class="cover"${art}>${cd.cover ? '' : esc(nameOf(cd))}</span></button>`;
  return li;
}
function shelfEl(s, ids) {
  const el = document.createElement('section');
  el.className = s ? 'shelf' : 'shelf ledge';
  el.innerHTML = `<h2 id="s${s}"></h2><ul class="row" role="list" aria-labelledby="s${s}"></ul>`;
  el.lastChild.append(...ids.map(id => cdEl(byId.get(id))));
  // The ledge's name goes under it, the other names on the plank above each shelf.
  if (!s) el.append(el.firstChild);
  return el;
}
function render(order) {
  const shelves = order.map((ids, s) => shelfEl(s, ids));
  const cases = [shelves.slice(1, 5), shelves.slice(5)].map(list => {
    const c = document.createElement('div'); c.className = 'case'; c.append(...list); return c;
  });
  $('#shelves').replaceChildren(shelves[0], ...cases);
  labelShelves();
  saveOrder();
}
const labelShelves = () => t.shelves.forEach((name, s) => { $(`#s${s}`).textContent = name; });

function setLang(next) {
  lang = next; t = TEXT[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t[el.dataset.t]; });
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
}

/* ---------- Hover preview ---------- */
const tip = $('#tip');
function facts(cd) {
  return [t.genres[cd.genre], cd.year, cd.match === 'exact' && t.tracks(cd.tracks), cd.match === 'exact' && t.time(cd.minutes)].filter(Boolean).join(' · ');
}
function showTip(li) {
  if (drag || $('#card').open) return;
  const cd = byId.get(+li.dataset.id);
  const status = { close: t.closeTip, none: t.noneTip, blank: t.blankTip }[cd.match];
  tip.innerHTML = `${cd.cover ? `<img src="${coverUrl(cd, 300)}" alt="">` : ''}<div><strong>${esc(cd.title)}</strong>${cd.artist && cd.artist !== cd.title ? `<span class="artist">${esc(cd.artist)}</span>` : ''}<span>${facts(cd)}</span>${status ? `<span>${status}</span>` : ''}</div>`;
  tip.showPopover?.();
  const r = li.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
  tip.style.left = `${Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2))}px`;
  tip.style.top = `${r.top - h - 20 > 8 ? r.top - h - 20 : Math.min(innerHeight - h - 8, r.bottom + 10)}px`;
}
const hideTip = () => { if (tip.matches(':popover-open')) tip.hidePopover(); };
const main = $('#shelves');
main.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const li = e.target.closest('.cd'); li ? showTip(li) : hideTip(); });
main.addEventListener('pointerleave', hideTip);
main.addEventListener('focusin', e => { const li = e.target.closest('.cd'); if (li && e.target.matches(':focus-visible')) showTip(li); });
main.addEventListener('focusout', hideTip);
addEventListener('scroll', hideTip, { passive: true, capture: true });

/* ---------- Details ---------- */
const card = $('#card');
const autoplay = () => load('mcd-autoplay') !== 'off';
// Spotify's player script is only fetched once a CD is opened.
let api;
const spotifyApi = () => api ??= new Promise((ok, fail) => {
  window.onSpotifyIframeApiReady = ok;
  const s = document.createElement('script');
  s.src = 'https://open.spotify.com/embed/iframe-api/v1';
  s.onerror = () => { api = null; fail(new Error('Spotify player script blocked')); };
  document.head.append(s);
});
async function startPlayer(box, album) {
  try {
    const player = await spotifyApi();
    if (!box.isConnected) return;
    player.createController(box.firstChild, { uri: `spotify:album:${album}`, width: '100%', height: 352 }, c => {
      let started = false;
      c.addListener('ready', () => { if (!started && box.isConnected && autoplay()) { started = true; c.play(); } });
    });
  } catch {
    // Without the script the plain player still works; it just can't start by itself.
    if (box.isConnected) box.innerHTML = `<iframe title="${t.player}" src="https://open.spotify.com/embed/album/${album}" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
  }
}
function openCard(li) {
  hideTip();
  const cd = byId.get(+li.dataset.id);
  const link = cd.spotify ? `https://open.spotify.com/album/${cd.spotify}` : `https://open.spotify.com/search/${encodeURIComponent([...new Set([cd.artist, cd.title])].filter(Boolean).join(' '))}`;
  const note = {
    close: `${t.closeNote} <strong>${esc(cd.foundTitle ?? '')}</strong>, ${esc(cd.foundArtist ?? '')} (${t.tracks(cd.tracks)}, ${t.time(cd.minutes)}).`,
    none: t.noneNote, blank: t.blankNote,
  }[cd.match];
  card.style.setProperty('--c', color(cd));
  card.innerHTML = `<button type="button" class="close" aria-label="${t.close}">×</button>
    <div class="info">${cd.cover ? `<img src="${coverUrl(cd, 640)}" alt="">` : '<div class="noart"></div>'}
      <div><h2 id="card-title">${esc(cd.title)}</h2>
        ${cd.artist && cd.artist !== cd.title ? `<p class="artist">${esc(cd.artist)}</p>` : ''}
        <p class="facts">${facts(cd)}</p>${note ? `<p class="note">${note}</p>` : ''}
        ${cd.match === 'blank' ? '' : `<a class="primary" href="${link}" target="_blank" rel="noopener">${cd.spotify ? t.open : t.search}</a>`}
      </div></div>
    ${cd.spotify ? `<div class="player"><div></div></div><label class="auto"><input type="checkbox"${autoplay() ? ' checked' : ''}> ${t.auto}</label>` : ''}
    <div class="move"><label for="to">${t.shelf}</label><select id="to">${t.shelves.map((n, s) => `<option value="${s}">${n}</option>`).join('')}</select>
      <button type="button" data-step="-1">← ${t.left}</button><button type="button" data-step="1">${t.right} →</button></div>`;
  const sync = () => {
    card.querySelector('#to').value = rows().indexOf(li.parentElement);
    card.querySelector('[data-step="-1"]').disabled = !li.previousElementSibling;
    card.querySelector('[data-step="1"]').disabled = !li.nextElementSibling;
  };
  card.querySelector('.close').onclick = () => card.close();
  card.querySelector('#to').onchange = e => { place(li, rows()[e.target.value], null); sync(); };
  card.querySelectorAll('[data-step]').forEach(b => { b.onclick = () => { step(li, +b.dataset.step); sync(); }; });
  sync();
  if (cd.spotify) {
    card.querySelector('.auto input').onchange = e => save('mcd-autoplay', e.target.checked ? null : 'off');
    startPlayer(card.querySelector('.player'), cd.spotify);
  }
  card.onclose = () => { if (card.open) return; card.innerHTML = ''; li.firstChild.focus({ preventScroll: true }); hideTip(); };
  card.showModal();
}
const help = $('#help');
$('#how').onclick = () => {
  help.innerHTML = `<button type="button" class="close" aria-label="${t.close}">×</button>${t.helpHtml}`;
  help.firstChild.onclick = () => help.close();
  help.showModal();
};
if (!('closedBy' in HTMLDialogElement.prototype)) for (const box of [card, help]) box.addEventListener('click', e => {
  if (e.target !== box) return;
  const r = box.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) box.close();
});
let suppressClick = false;
main.addEventListener('click', e => { const li = e.target.closest('.cd'); if (li && !suppressClick) openCard(li); });

/* ---------- Moving ---------- */
const still = matchMedia('(prefers-reduced-motion: reduce)');
// Put li before ref (null: at the end) in row, and let everything slide to its new place.
function place(li, row, ref, from) {
  const near = new Set([...li.parentElement.children, ...row.children, li]);
  const old = new Map([...near].map(el => [el, el === li && from ? from : el.getBoundingClientRect()]));
  row.moveBefore && li.isConnected ? row.moveBefore(li, ref) : row.insertBefore(li, ref);
  if (!still.matches) for (const el of near) {
    const a = old.get(el), b = el.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
    if (dx || dy) el.animate([{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }], { duration: 220, easing: 'ease-out' });
  }
  saveOrder();
  const list = [...row.querySelectorAll('.cd')];
  $('#live').textContent = t.moved(byId.get(+li.dataset.id).title, t.shelves[rows().indexOf(row)], list.indexOf(li) + 1, list.length);
}
function step(li, by) {
  const row = li.parentElement, sib = by < 0 ? li.previousElementSibling : li.nextElementSibling;
  if (sib) place(li, row, by < 0 ? sib : sib.nextElementSibling);
}
// Alt + arrows move the focused CD; plain arrows move between CDs.
main.addEventListener('keydown', e => {
  const li = e.target.closest('.cd'); if (!li || drag) return;
  const h = { ArrowLeft: -1, ArrowRight: 1 }[e.key], v = { ArrowUp: -1, ArrowDown: 1 }[e.key];
  if (!h && !v) return;
  e.preventDefault();
  const all = rows(), row = li.parentElement, i = [...row.children].indexOf(li);
  if (e.altKey) {
    if (h) step(li, h); else { const to = all[all.indexOf(row) + v]; if (to) place(li, to, to.children[i] ?? null); }
    li.firstChild.focus();
  } else if (h) (h < 0 ? li.previousElementSibling : li.nextElementSibling)?.firstChild.focus();
  else { let s = all.indexOf(row) + v; while (all[s] && !all[s].children.length) s += v; const k = all[s]?.children; if (k) k[Math.min(i, k.length - 1)].firstChild.focus(); }
  li.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
});

/* Dragging: a mouse lifts a CD after a small movement, a finger after a long press,
   so that swiping still scrolls the page and the shelves. */
let press = null, drag = null;
const marker = $('#marker');
main.addEventListener('dragstart', e => e.preventDefault());
main.addEventListener('contextmenu', e => { if (press?.touch || drag) e.preventDefault(); });
main.addEventListener('pointerdown', e => {
  const li = e.target.closest('.cd');
  if (!li || e.button || press || drag) return;
  suppressClick = false;
  press = { li, id: e.pointerId, x: e.clientX, y: e.clientY, touch: e.pointerType === 'touch' };
  if (press.touch) press.timer = setTimeout(() => { lift(); navigator.vibrate?.(15); }, 380);
});
addEventListener('pointermove', e => {
  if (press && e.pointerId === press.id) {
    const far = Math.hypot(e.clientX - press.x, e.clientY - press.y);
    if (press.touch) { if (far > 10) endPress(); } else if (far > 5) lift();
  }
  if (drag && e.pointerId === drag.id) { drag.x = e.clientX; drag.y = e.clientY; follow(); }
});
addEventListener('pointerup', e => { if (press?.id === e.pointerId) endPress(); if (drag?.id === e.pointerId) drop(true); });
addEventListener('pointercancel', e => { if (press?.id === e.pointerId) endPress(); if (drag?.id === e.pointerId) drop(false); });
addEventListener('blur', () => { endPress(); if (drag) drop(false); });
addEventListener('keydown', e => { if (drag && e.key === 'Escape') { e.preventDefault(); drop(false); } });
main.addEventListener('touchmove', e => { if (drag) e.preventDefault(); }, { passive: false });
function endPress() { clearTimeout(press?.timer); press = null; }

function lift() {
  const { li, id, x, y } = press; endPress(); hideTip();
  const r = li.getBoundingClientRect();
  const gap = document.createElement('li');
  gap.className = 'gap'; gap.ariaHidden = 'true'; gap.style.cssText = `width:${r.width}px;height:${r.height}px`;
  drag = { li, gap, id, x, y, dx: x - r.left, dy: y - r.top, row: null, ref: null, next: li.nextElementSibling };
  li.before(gap);
  li.classList.add('lifted');
  document.documentElement.classList.add('dragging');
  try { li.firstChild.setPointerCapture(id); } catch {}
  follow();
  let last = performance.now();
  requestAnimationFrame(function scroll(now) {
    if (!drag) return;
    const dt = Math.min(40, now - last); last = now;
    const edge = (p, a, b, zone) => p < a + zone ? -Math.min(1.5, (a + zone - p) / zone) : p > b - zone ? Math.min(1.5, (p - b + zone) / zone) : 0;
    const v = edge(drag.y, 0, innerHeight, 70);
    if (v) window.scrollBy(0, v * dt * .7);
    if (drag.over && drag.over.scrollWidth > drag.over.clientWidth) {
      const b = drag.over.getBoundingClientRect();
      const s = edge(drag.x, Math.max(0, b.left), Math.min(innerWidth, b.right), 40);
      if (s) drag.over.scrollLeft += s * dt * .5;
    }
    follow();
    requestAnimationFrame(scroll);
  });
}
function follow() {
  const { li, gap, x, y } = drag;
  li.style.left = `${x - drag.dx}px`; li.style.top = `${y - drag.dy}px`;
  // The nearest shelf wins, so a CD can be let go over a plank or beside the furniture.
  let row = null, best = Infinity;
  for (const r of rows()) {
    const b = r.getBoundingClientRect();
    const d = Math.hypot(Math.max(b.left - x, 0, x - b.right), Math.max(b.top - y, 0, y - b.bottom));
    if (d < best) { best = d; row = r; }
  }
  const cds = [...row.querySelectorAll('.cd:not(.lifted)')];
  const ref = cds.find(c => { const b = c.getBoundingClientRect(); return x < b.left + b.width / 2; }) ?? null;
  drag.over = row;
  const same = best > 160 || (row === gap.parentElement && ref === drag.next);
  drag.row = same ? null : row; drag.ref = ref;
  marker.hidden = same;
  if (same) return;
  const box = row.getBoundingClientRect(), prev = ref ? cds[cds.indexOf(ref) - 1] : cds.at(-1);
  const p = prev?.getBoundingClientRect(), n = ref?.getBoundingClientRect();
  const at = p && n && n.left - p.right < 24 ? (p.right + n.left) / 2 : n ? n.left : p ? p.right : box.left + 12;
  marker.style.left = `${Math.max(box.left, Math.min(box.right, at)) - 2.5}px`;
  marker.style.top = `${box.top + 12}px`; marker.style.height = `${box.height - 20}px`;
}
function drop(commit) {
  const { li, gap, row, ref } = drag;
  const from = li.getBoundingClientRect();
  suppressClick = true; setTimeout(() => { suppressClick = false; }, 50);
  drag = null; marker.hidden = true;
  li.classList.remove('lifted'); li.style.left = li.style.top = '';
  document.documentElement.classList.remove('dragging');
  gap.remove();
  if (commit && row) return place(li, row, ref, from);
  const b = li.getBoundingClientRect();
  if (!still.matches) li.animate([{ translate: `${from.left - b.left}px ${from.top - b.top}px` }, { translate: '0 0' }], { duration: 180, easing: 'ease-out' });
  if (!commit) $('#live').textContent = t.cancelled;
}

/* ---------- Controls ---------- */
document.querySelectorAll('.lang button').forEach(b => { b.onclick = () => { setLang(b.dataset.lang); labelShelves(); save('mcd-lang', lang); }; });
let toastTimer;
$('#reset').onclick = () => {
  const before = currentOrder(), toast = $('#toast');
  render(original());
  toast.firstElementChild.textContent = t.resetDone; toast.hidden = false;
  toast.lastElementChild.onclick = () => { render(before); toast.hidden = true; };
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { toast.hidden = true; }, 8000);
};

setLang(lang);
render(savedOrder());
