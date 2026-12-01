// Progressive enhancement only: every section and link works without this file.
// The js class is set by an inline script in <head> so layout does not shift after load.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const AUTOPLAY_DELAY_MS = 700;

/** ShopRank sheet: move the same rows between keyword order and ShopRank order. */
function setupRerank(root) {
  const rows = [...root.querySelectorAll('.rr')];
  const buttons = [...root.querySelectorAll('[data-order]')];
  const summary = root.querySelector('[data-rr-summary]');
  if (!rows.length || !buttons.length) return;
  // Rows move by transform only (re-ordering the DOM would cancel the transition), so the visual list is hidden
  // from assistive tech and a text summary of the visible top 8 is kept in step instead.
  root.querySelector('.rerank-list').setAttribute('aria-hidden', 'true');

  function show(order, announce = false) {
    for (const row of rows) {
      const pos = Number(row.dataset[order]);
      row.style.setProperty('--pos', String(pos));
      row.querySelector('.rr-pos').textContent = String(pos);
      row.classList.toggle('is-top', order === 's' && pos <= 3);
    }
    if (summary && announce) {
      const top = [...rows].sort((a, b) => Number(a.dataset[order]) - Number(b.dataset[order])).slice(0, 8);
      const name = order === 's' ? 'ShopRank order' : 'Keyword search order';
      summary.textContent = `${name}: ` + top.map((r, i) =>
        `${i + 1}. ${r.querySelector('.rr-title').textContent} (${r.querySelector('.mark').getAttribute('aria-label')})`).join('; ');
    }
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.order === order));
  }

  for (const b of buttons) b.addEventListener('click', () => show(b.dataset.order, true));

  // Start in keyword order, then re-rank once when the sheet comes into view.
  show('b');
  if (reduceMotion.matches || !('IntersectionObserver' in window)) { show('s'); return; }
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    setTimeout(() => show('s'), AUTOPLAY_DELAY_MS);
  }, { threshold: 0.55 });
  io.observe(root);
}

function setupCopy(button) {
  const status = button.parentElement.querySelector('.copy-status');
  const value = button.dataset.copy;
  button.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(value);
      status.textContent = 'Email copied.';
    } catch {
      status.textContent = `Copy failed. Select ${value} above, or use the email link.`;
    }
  });
  button.disabled = false;
}

function setupNavHighlight() {
  if (!('IntersectionObserver' in window)) return;
  const links = [...document.querySelectorAll('.topbar nav a[href^="#"]')];
  const targets = ['cover', 'work', 'evidence', 'about', 'contact'].map((id) => document.getElementById(id)).filter(Boolean);
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of links) {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
  }, { rootMargin: '-20% 0px -70% 0px' });
  for (const t of targets) io.observe(t);
}

/** Portrait sheet: draw the plate in once, with a glowing scan line, when it first scrolls into view. */
function setupPortrait(root) {
  if (reduceMotion.matches || !('IntersectionObserver' in window)) { root.classList.add('is-drawn'); return; }
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    const plate = root.querySelector('.plate');
    root.style.setProperty('--plate-h', `${plate.getBoundingClientRect().height}px`);
    root.classList.add('is-drawn');
  }, { threshold: 0.45 });
  io.observe(root);
}

const portrait = document.querySelector('[data-portrait]');
if (portrait) setupPortrait(portrait);

const rerank = document.querySelector('[data-rerank]');
if (rerank) setupRerank(rerank);
const copyButton = document.querySelector('[data-copy]');
if (copyButton) setupCopy(copyButton);
setupNavHighlight();

// The cover drawing loads after first paint so the headline stays the largest paint.
const hero = document.querySelector('[data-hero]');
if (hero) {
  const start = () => import('/hero.js').then((m) => m.startHero(hero)).catch(() => { hero.dataset.state = 'failed'; });
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1200 });
  else setTimeout(start, 300);
}
