/// <reference lib="webworker" />
// Runs the published ShopRank INT8 cross-encoder in the visitor's browser (onnxruntime-web, WASM, one thread).
// Verified offline against Python ONNX Runtime: same tokens on 127 pairs, logits within 0.04.

import * as ort from 'onnxruntime-web/wasm';
import { Tokenizer } from '@huggingface/tokenizers';

const MAX_LEN = 128;
const CACHE = 'shoprank-model-v1';

type Req =
  | { type: 'load'; base: string }
  | { type: 'rank'; id: number; query: string; texts: string[] };

let session: ort.InferenceSession | null = null;
let tokenizer: Tokenizer | null = null;
let cls = 101;
let sep = 102;

const post = (msg: unknown): void => (self as DedicatedWorkerGlobalScope).postMessage(msg);

async function cachedFetch(url: string, onBytes?: (got: number, total: number) => void): Promise<ArrayBuffer> {
  const cache = 'caches' in self ? await caches.open(CACHE).catch(() => null) : null;
  const hit = await cache?.match(url);
  if (hit) return hit.arrayBuffer();
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error(`download failed: HTTP ${res.status}`);
  const total = Number(res.headers.get('content-length')) || 0;
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    got += value.length;
    onBytes?.(got, total);
  }
  const buf = new Uint8Array(got);
  let off = 0;
  for (const c of chunks) { buf.set(c, off); off += c.length; }
  await cache?.put(url, new Response(buf, { headers: { 'content-type': 'application/octet-stream' } })).catch(() => undefined);
  return buf.buffer;
}

async function load(base: string): Promise<void> {
  // The runtime's .wasm is bundled with the site (same origin); one thread needs no cross-origin isolation headers.
  ort.env.wasm.numThreads = 1;
  const decoder = new TextDecoder();
  const [tj, tc] = await Promise.all([
    cachedFetch(`${base}/tokenizer.json`).then((b) => JSON.parse(decoder.decode(b))),
    cachedFetch(`${base}/tokenizer_config.json`).then((b) => JSON.parse(decoder.decode(b))),
  ]);
  tokenizer = new Tokenizer(tj, tc);
  const ids = tokenizer.encode('', { add_special_tokens: true }).ids;
  cls = ids[0];
  sep = ids[ids.length - 1];
  const model = await cachedFetch(`${base}/model_int8.onnx`, (got, total) => post({ type: 'progress', got, total }));
  session = await ort.InferenceSession.create(new Uint8Array(model), { executionProviders: ['wasm'] });
}

/** [CLS] query [SEP] product [SEP], longest-first truncation to 128 tokens (matches the Python tokenizer). */
function encodePair(q: string, t: string): { ids: number[]; tt: number[] } {
  if (!tokenizer) throw new Error('tokenizer not loaded');
  const a = tokenizer.encode(q, { add_special_tokens: false }).ids.slice();
  const b = tokenizer.encode(t, { add_special_tokens: false }).ids.slice();
  while (a.length + b.length + 3 > MAX_LEN) (b.length >= a.length ? b : a).pop();
  return { ids: [cls, ...a, sep, ...b, sep], tt: [0, ...a.map(() => 0), 0, ...b.map(() => 1), 1] };
}

async function rank(query: string, texts: string[]): Promise<number[]> {
  if (!session) throw new Error('model not loaded');
  const enc = texts.map((t) => encodePair(query, t));
  const len = Math.max(...enc.map((e) => e.ids.length));
  const n = enc.length;
  const ids = new BigInt64Array(n * len);
  const mask = new BigInt64Array(n * len);
  const tt = new BigInt64Array(n * len);
  enc.forEach((e, i) => e.ids.forEach((v, j) => {
    ids[i * len + j] = BigInt(v);
    mask[i * len + j] = 1n;
    tt[i * len + j] = BigInt(e.tt[j]);
  }));
  const out = await session.run({
    input_ids: new ort.Tensor('int64', ids, [n, len]),
    attention_mask: new ort.Tensor('int64', mask, [n, len]),
    token_type_ids: new ort.Tensor('int64', tt, [n, len]),
  });
  return Array.from(out.logits.data as Float32Array);
}

self.onmessage = async (ev: MessageEvent<Req>) => {
  const msg = ev.data;
  try {
    if (msg.type === 'load') {
      await load(msg.base);
      post({ type: 'ready' });
    } else if (msg.type === 'rank') {
      try {
        const t0 = performance.now();
        const scores = await rank(msg.query, msg.texts);
        post({ type: 'ranked', id: msg.id, scores, ms: performance.now() - t0 });
      } catch (err) {
        post({ type: 'rank-error', id: msg.id, message: err instanceof Error ? err.message : String(err) });
      }
    }
  } catch (err) {
    post({ type: 'error', message: err instanceof Error ? err.message : String(err) });
  }
};
