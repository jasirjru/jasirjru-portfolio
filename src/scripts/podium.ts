// The podium controller: deals the cards into keyword-search order, then re-deals them into ShopRank's order.
// Card positions live in CSS (data-slot); this script changes slots and animates each card from its old box to its
// new one (FLIP), flipping it over on the way. Visitors can switch searches, flip between the two orders, or run the
// real model in their browser.
import { loadDemo, productText, type DemoData, type DemoQuery, type Product } from './demo-data';
import { buildBm25 } from './bm25';
import { MARKS, type Label } from './marks';
import { createRanker, type Ranker } from './ranker';

type Order = 'bm25' | 'sr';
interface View {
  title: string;
  bm25: string[];
  sr: string[];
  labels: Record<string, Label> | null;
  source: string;
}
interface Box { cx: number; cy: number; w: number; h: number }

const VISIBLE = 8;
const PODIUM = 3;
const CANDIDATES = 16;
const HOLD_MS = 2600; // how long keyword order stays up before the re-deal
const MOVE_MS = 950;
const STAGGER_MS = 55;
const LIFT = 0.06; // how high a card rises mid-flight, as a share of the bench width
const SMALL = 560; // container width where the layout switches to phones (matches the CSS)
const EASE = 'cubic-bezier(0.45, 0.05, 0.25, 1)';
const FLIP = (deg: number): string => `perspective(900px) rotateY(${deg}deg)`;

const $ = <T extends Element>(root: ParentNode, sel: string): T => {
  const el = root.querySelector<T>(sel);
  if (!el) throw new Error(`podium: missing ${sel}`);
  return el;
};

const boxOf = (el: HTMLElement): Box => ({
  cx: el.offsetLeft + el.offsetWidth / 2,
  cy: el.offsetTop + el.offsetHeight / 2,
  w: el.offsetWidth,
  h: el.offsetHeight,
});

export function initPodium(): void {
  const found = document.querySelector<HTMLElement>('[data-podium]');
  if (!found) return;
  const root: HTMLElement = found;
  const list = $<HTMLOListElement>(root, '[data-cards]');
  const verdict = $<HTMLElement>(root, '[data-verdict]');
  const announce = $<HTMLElement>(root, '[data-announce]');
  const toggle = $<HTMLElement>(root, '[data-toggle]');
  const chipBox = $<HTMLElement>(root, '[data-chips]');
  const live = $<HTMLDetailsElement>(root, '[data-live]');
  const form = $<HTMLFormElement>(root, '[data-form]');
  const runBtn = $<HTMLButtonElement>(root, '[data-run]');
  const bar = $<HTMLElement>(root, '[data-bar]');
  const chips = [...chipBox.querySelectorAll<HTMLButtonElement>('button')];
  const orderBtns = [...toggle.querySelectorAll<HTMLButtonElement>('button')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  let data: DemoData | null = null;
  const products = new Map<string, Product>();
  let view: View | null = null;
  let order: Order = 'sr';
  let holdTimer = 0;
  let token = 0;
  let ranker: Ranker | null = null;
  let acted = false; // announce changes only after the visitor does something

  const cardsById = (): Map<string, HTMLLIElement> =>
    new Map([...list.querySelectorAll<HTMLLIElement>('li.card')].map((li) => [li.dataset.id ?? '', li]));

  const span = (className: string, text = ''): HTMLSpanElement => Object.assign(document.createElement('span'), { className, textContent: text });

  function makeCard(id: string, label: Label | undefined): HTMLLIElement {
    const p = products.get(id);
    const li = document.createElement('li');
    li.className = `card is-out ${label ? MARKS[label].cls : ''}`;
    li.dataset.id = id;
    li.dataset.slot = 'out';
    const mark = span('mark');
    if (label) mark.innerHTML = MARKS[label].svg; // constant SVG, no visitor data
    const idx = span('idx');
    idx.append(span('rank'), ' ', mark);
    const body = span('body');
    body.append(span('ptitle', p?.title ?? id), ' ', span('meta', [p?.brand, label ? MARKS[label].text : ''].filter(Boolean).join(' · ')));
    const face = span('face');
    const corner = span('corner');
    corner.setAttribute('aria-hidden', 'true');
    face.append(idx, ' ', body, ' ', span('move'), corner);
    const back = span('back');
    back.setAttribute('aria-hidden', 'true');
    const inner = span('inner');
    inner.append(face, back);
    li.append(inner);
    return li;
  }

  /** Rank in the corners; in ShopRank's order, a badge says where keyword search had the card. */
  function writeRank(li: HTMLLIElement, slot: number, was: number): void {
    li.querySelectorAll('.rank, .corner').forEach((el) => { el.textContent = `#${slot + 1}`; });
    const move = li.querySelector('.move');
    const moved = order === 'sr' && was > 0 && was !== slot + 1;
    if (move) {
      move.textContent = moved ? `${was > slot + 1 ? '↑' : '↓'} from #${was}` : '';
      move.className = `move ${was > slot + 1 ? 'up' : 'down'}`;
    }
    li.classList.toggle('is-up', moved && was > slot + 1 && slot < PODIUM);
  }

  /** Put every card in its slot for the current order; with motion, each one flies there and flips over on the way. */
  function place(animate: boolean): void {
    if (!view) return;
    const ids = order === 'sr' ? view.sr : view.bm25;
    const cards = cardsById();
    const motion = animate && !reduce.matches;
    const before = new Map<string, Box>();
    if (motion) cards.forEach((li, id) => before.set(id, boxOf(li)));

    ids.forEach((id, slot) => {
      const li = cards.get(id);
      if (!li) return;
      const inHand = slot < VISIBLE;
      writeRank(li, slot, view!.bm25.indexOf(id) + 1);
      li.dataset.slot = inHand ? String(slot) : 'out';
      li.classList.toggle('is-row', inHand && slot >= PODIUM);
      li.classList.add('dealt');
      if (!motion) li.classList.toggle('is-out', !inHand);
    });
    // Screen readers follow DOM order, so keep it equal to the visible order.
    ids.forEach((id) => { const li = cards.get(id); if (li) list.append(li); });

    if (motion) {
      const lift = root.clientWidth * LIFT;
      let k = 0;
      ids.forEach((id, slot) => {
        const li = cards.get(id);
        const from = before.get(id);
        if (!li || !from) return;
        const wasOut = li.classList.contains('is-out');
        const goingOut = slot >= VISIBLE;
        if (wasOut && goingOut) return;
        li.classList.remove('is-out');
        const to = boxOf(li);
        const dx = from.cx - to.cx;
        const dy = from.cy - to.cy;
        if (Math.abs(dx) + Math.abs(dy) < 1 && from.w === to.w) return;
        const sx = from.w / to.w;
        const sy = from.h / to.h;
        const timing = { duration: MOVE_MS, delay: k++ * STAGGER_MS, easing: EASE };
        const anim = li.animate([
          { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, opacity: wasOut ? 0 : 1 },
          // Mid-flight the card is edge-on, so it takes its new shape there; a strip turning into a podium card never stretches in view.
          { transform: `translate(${dx / 2}px, ${dy / 2 - lift}px) scale(1.06)`, opacity: 1, offset: 0.5 },
          { transform: 'none', opacity: goingOut ? 0 : 1 },
        ], timing);
        const inner = li.querySelector<HTMLElement>('.inner');
        inner?.animate(wasOut
          ? [{ transform: FLIP(180) }, { transform: FLIP(180), offset: 0.45 }, { transform: FLIP(360) }]
          : [{ transform: FLIP(0) }, { transform: FLIP(180), offset: 0.5 }, { transform: FLIP(360) }], timing);
        // Re-check on finish: a later re-deal may have moved this card back into a visible slot.
        if (goingOut) anim.addEventListener('finish', () => { if (li.dataset.slot === 'out') li.classList.add('is-out'); }, { once: true });
      });
    }
    sync();
  }

  function top5(ids: string[]): number {
    return ids.slice(0, 5).filter((id) => view?.labels?.[id] === 'Exact').length;
  }

  function firstExact(ids: string[]): number {
    if (!view?.labels) return 0;
    return ids.findIndex((id) => view!.labels![id] === 'Exact') + 1;
  }

  const strong = (t: string): HTMLElement => Object.assign(document.createElement('strong'), { textContent: t });

  function sync(): void {
    if (!view) return;
    orderBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.order === order)));
    list.setAttribute('aria-label', `Results for “${view.title}”, in ${order === 'sr' ? 'ShopRank’s' : 'keyword search’s'} order`);
    const kw = firstExact(view.bm25);
    const sr = firstExact(view.sr);
    if (view.labels && kw > 0 && sr > 0) {
      verdict.replaceChildren(
        'Exact matches in the top 5: ', strong(String(top5(view.bm25))), ' with keyword search, ', strong(String(top5(view.sr))),
        ` with ShopRank. First exact match: #${kw} with keyword search, #${sr} with ShopRank.`,
      );
      if (view.source) verdict.append(` ${view.source}`);
    } else {
      verdict.textContent = view.source;
    }
  }

  /** Tell screen readers which order is on the table, once it has settled. Silent until the visitor does something. */
  function announceOrder(): void {
    if (!acted || !view) return;
    announce.textContent = `${order === 'sr' ? 'ShopRank' : 'Keyword search'} order for ${view.title}. ${verdict.textContent ?? ''}`;
  }

  /** Swap in a new set of cards, then show keyword order and re-deal into ShopRank's. */
  function show(next: View, replay: boolean): void {
    clearTimeout(holdTimer);
    const old = view;
    view = next;
    const keep = cardsById();
    const ids = new Set(next.bm25);
    if (!old || old.labels !== next.labels || old.bm25.join('|') !== next.bm25.join('|')) {
      keep.forEach((li, id) => { if (!ids.has(id)) li.remove(); });
      next.bm25.forEach((id) => {
        if (!keep.has(id)) list.append(makeCard(id, next.labels?.[id]));
      });
      // Gather every card back to the deck so the new search is dealt from it.
      list.querySelectorAll<HTMLLIElement>('li.card').forEach((li) => {
        li.getAnimations({ subtree: true }).forEach((a) => a.cancel());
        li.dataset.slot = 'out';
        li.classList.add('is-out');
        li.classList.remove('is-row', 'dealt');
      });
    }
    // A new search is announced once, in ShopRank's order; the keyword-order deal before it stays silent.
    if (reduce.matches || !replay) { order = 'sr'; place(false); announceOrder(); return; }
    order = 'bm25';
    place(true);
    holdTimer = window.setTimeout(() => { holdTimer = 0; order = 'sr'; place(true); announceOrder(); }, MOVE_MS + HOLD_MS);
  }

  function exampleView(q: DemoQuery, liveOrder?: string[], ms?: number): View {
    return {
      title: q.typed ?? q.q,
      bm25: q.bm25,
      sr: liveOrder ?? q.shoprank,
      labels: q.labels,
      source: [
        q.typed ? `Keyword search used the typo as typed; ShopRank’s spell-checker first fixed it to “${q.q}”.` : '',
        liveOrder ? `Ranked on your device in ${((ms ?? 0) / 1000).toFixed(2)} s (titles and brands only).` : '',
      ].filter(Boolean).join(' '),
    };
  }

  async function pickExample(i: number): Promise<void> {
    if (!data) return;
    const my = ++token;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(Number(c.dataset.q) === i)));
    const q = data.queries[i];
    if (!ranker?.ready) { show(exampleView(q), true); return; }
    try {
      const r = await ranker.rank(q.q, q.bm25.map((id) => productText(products.get(id)!)));
      if (my === token) show(exampleView(q, r.order.map((k) => q.bm25[k]), r.ms), true);
    } catch {
      if (my === token) show(exampleView(q), true);
    }
  }

  async function searchOwn(query: string): Promise<void> {
    if (!data) return;
    const my = ++token;
    const all = data.products;
    const hits = buildBm25(all.map(productText)).search(query, CANDIDATES).map((k) => all[k].id);
    chips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
    if (hits.length === 0) {
      announce.textContent = 'Nothing in the demo catalogue matches that search.';
      clearTimeout(holdTimer); // a pending re-deal must not overwrite this message
      holdTimer = 0;
      verdict.textContent = `Nothing in these ${all.length} demo products matches. Try iphone, chromebook, fridge, airpods or nintendo.`;
      return;
    }
    try {
      ranker ??= createRanker(`https://huggingface.co/${root.dataset.modelRepo}/resolve/${root.dataset.modelRev}`, {
        onProgress: (pct) => { bar.hidden = false; (bar.firstElementChild as HTMLElement).style.width = `${pct}%`; bar.setAttribute('aria-valuenow', String(pct)); },
      });
      runBtn.disabled = true;
      runBtn.textContent = ranker.ready ? 'Ranking…' : 'Loading model…';
      const r = await ranker.rank(query, hits.map((id) => productText(products.get(id)!)));
      bar.hidden = true;
      if (my !== token) return;
      show({ title: query, bm25: hits, sr: r.order.map((k) => hits[k]), labels: null, source: `Ranked on your device in ${(r.ms / 1000).toFixed(2)} s. No human labels for your own searches.` }, true);
    } catch {
      bar.hidden = true;
      ranker = null;
      clearTimeout(holdTimer);
      holdTimer = 0;
      verdict.textContent = 'The model could not load here, so the cards keep the example searches.';
      announce.textContent = verdict.textContent;
    } finally {
      runBtn.disabled = false;
      runBtn.textContent = 'Re-deal';
    }
  }

  chips.forEach((c) => c.addEventListener('click', () => { acted = true; void pickExample(Number(c.dataset.q)); }));
  // On phones the chips scroll sideways and the browser's own focus scroll can leave a chip half under the edge fade
  // (its width is the scroller's end scroll-padding), so bring a focused chip to a snap point.
  chipBox.addEventListener('focusin', (e) => {
    if (!(e.target instanceof HTMLElement)) return;
    const box = chipBox.getBoundingClientRect();
    const chip = e.target.getBoundingClientRect();
    const fade = parseFloat(getComputedStyle(chipBox).scrollPaddingInlineEnd) || 0;
    if (chip.left >= box.left && chip.right <= box.right - fade) return;
    e.target.scrollIntoView({ block: 'nearest', inline: 'start', behavior: reduce.matches ? 'auto' : 'smooth' });
  });
  orderBtns.forEach((b) => b.addEventListener('click', () => {
    clearTimeout(holdTimer);
    holdTimer = 0;
    acted = true;
    order = b.dataset.order === 'bm25' ? 'bm25' : 'sr';
    place(true);
    announceOrder();
  }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = String(new FormData(form).get('q') ?? '').trim().slice(0, 80);
    if (q) { acted = true; void searchOwn(q); }
  });
  // Crossing the phone breakpoint moves every slot, so jump any running flight to its end.
  let lastWide = root.clientWidth > SMALL;
  new ResizeObserver(() => {
    const wide = root.clientWidth > SMALL;
    if (wide !== lastWide) { lastWide = wide; list.getAnimations({ subtree: true }).forEach((a) => a.finish()); }
  }).observe(root);

  loadDemo().then((d) => {
    data = d;
    d.products.forEach((p) => products.set(p.id, p));
    toggle.hidden = false;
    chipBox.hidden = false;
    live.hidden = false;
    // Deal once the table is on screen, so a visitor arriving mid-page still sees it.
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      show(exampleView(d.queries[0]), true);
    }, { threshold: 0.35 });
    io.observe(root);
  }).catch(() => {
    root.classList.add('is-static'); // keep the server-rendered ShopRank order
  });
}
