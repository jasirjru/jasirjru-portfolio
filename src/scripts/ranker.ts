// Loads the published ShopRank model into a Web Worker on first use and scores (query, product) pairs.

const LOAD_TIMEOUT_MS = 120_000;

export interface Ranked {
  /** Indices into the texts passed to rank(), best first */
  order: number[];
  ms: number;
}

export interface Ranker {
  readonly ready: boolean;
  rank: (query: string, texts: string[]) => Promise<Ranked>;
}

interface Options {
  onProgress?: (pct: number) => void;
}

export function createRanker(base: string, opts: Options = {}): Ranker {
  const worker = new Worker(new URL('./rank.worker.ts', import.meta.url), { type: 'module' });
  const pending = new Map<number, (r: { scores: number[]; ms: number } | Error) => void>();
  let ready = false;
  let nextId = 0;

  const loaded = new Promise<void>((resolve, reject) => {
    const fail = (message: string): void => {
      clearTimeout(watchdog);
      worker.terminate();
      pending.forEach((done) => done(new Error(message)));
      pending.clear();
      reject(new Error(message));
    };
    const watchdog = window.setTimeout(() => fail('model load timed out'), LOAD_TIMEOUT_MS);
    worker.onerror = () => fail('worker failed to start');
    worker.onmessageerror = () => fail('worker message error');
    worker.onmessage = (ev: MessageEvent) => {
      const m = ev.data as { type: string; id?: number; got?: number; total?: number; scores?: number[]; ms?: number; message?: string };
      if (m.type === 'progress' && m.total) opts.onProgress?.(Math.round(((m.got ?? 0) / m.total) * 100));
      else if (m.type === 'ready') { clearTimeout(watchdog); ready = true; opts.onProgress?.(100); resolve(); }
      else if (m.type === 'ranked' && m.id !== undefined) pending.get(m.id)?.({ scores: m.scores ?? [], ms: m.ms ?? 0 });
      else if (m.type === 'rank-error' && m.id !== undefined) pending.get(m.id)?.(new Error(m.message ?? 'ranking failed'));
      else if (m.type === 'error') fail(m.message ?? 'model failed');
    };
    worker.postMessage({ type: 'load', base });
  });

  return {
    get ready() { return ready; },
    async rank(query: string, texts: string[]): Promise<Ranked> {
      await loaded;
      const id = ++nextId;
      const res = await new Promise<{ scores: number[]; ms: number } | Error>((resolve) => {
        pending.set(id, resolve);
        worker.postMessage({ type: 'rank', id, query, texts });
      });
      pending.delete(id);
      if (res instanceof Error) throw res;
      if (res.scores.length !== texts.length) throw new Error('ranking returned the wrong number of scores');
      const order = texts.map((_, k) => k).sort((a, b) => res.scores[b] - res.scores[a]);
      return { order, ms: res.ms };
    },
  };
}
