// Okapi BM25 over the demo catalogue: the same first stage ShopRank re-ranks in the real system.

const K1 = 1.2;
const B = 0.75;

export const tokenize = (s: string): string[] => s.toLowerCase().match(/[a-z0-9]+/g) ?? [];

export interface Bm25Index {
  search: (query: string, k: number) => number[];
}

/** Build an index over documents; search returns document indices, best first, only those matching a query term. */
export function buildBm25(docs: string[]): Bm25Index {
  const toks = docs.map(tokenize);
  const avgLen = toks.reduce((s, t) => s + t.length, 0) / Math.max(1, toks.length);
  const df = new Map<string, number>();
  for (const t of toks) for (const w of new Set(t)) df.set(w, (df.get(w) ?? 0) + 1);
  const n = docs.length;
  const idf = (w: string): number => {
    const d = df.get(w) ?? 0;
    return Math.log(1 + (n - d + 0.5) / (d + 0.5));
  };

  return {
    search(query: string, k: number): number[] {
      const terms = [...new Set(tokenize(query))];
      const scores = toks.map((t) => {
        let s = 0;
        for (const w of terms) {
          const tf = t.filter((x) => x === w).length;
          if (tf === 0) continue;
          s += idf(w) * ((tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * t.length) / avgLen)));
        }
        return s;
      });
      return scores
        .map((s, i) => [s, i] as const)
        .filter(([s]) => s > 0)
        .sort((a, b) => b[0] - a[0])
        .slice(0, k)
        .map(([, i]) => i);
    },
  };
}
