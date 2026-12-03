// Types and loader for public/assets/data/demo.json (built by scripts/make_demo_data.py).

export type Label = 'Exact' | 'Substitute' | 'Complement' | 'Irrelevant';

export interface Product {
  id: string;
  title: string;
  brand: string;
  group: number;
  p: [number, number, number];
}

export interface DemoQuery {
  q: string;
  /** What the shopper actually typed, when ShopRank's spell-checker corrected it */
  typed?: string;
  headline: string;
  note: string;
  ndcg: { bm25: number; shoprank: number };
  bm25: string[];
  shoprank: string[];
  labels: Record<string, Label>;
  p: [number, number, number];
}

export interface DemoData {
  products: Product[];
  queries: DemoQuery[];
}

function isDemoData(x: unknown): x is DemoData {
  const d = x as DemoData;
  return Boolean(d) && Array.isArray(d.products) && Array.isArray(d.queries) && d.products.length > 0 && d.queries.length > 0;
}

export async function loadDemo(): Promise<DemoData> {
  const res = await fetch('/assets/data/demo.json');
  if (!res.ok) throw new Error(`demo data: HTTP ${res.status}`);
  const data: unknown = await res.json();
  if (!isDemoData(data)) throw new Error('demo data: unexpected shape');
  return data;
}

/** Product text exactly as the model saw it at training time, restricted to the fields this demo has. */
export const productText = (p: Product): string => `${p.title} ${p.brand}`.trim();
