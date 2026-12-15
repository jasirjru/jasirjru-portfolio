# Jasir Abdul Hameed: portfolio

A static Astro site: five AI/ML projects, each with what it does, how it was tested and where it falls short.
The home page runs the ShopRank re-ranking model live in the visitor's browser.

## Run locally

```sh
npm ci
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/ on http://localhost:4321
```

Node 22 or later. Deployed on Vercel as a static Astro build (`vercel.json`: build `npm run build`, output `dist`).

## How the live demo works

- `public/assets/data/demo.json`: ShopRank's 8 published dev-split example searches (126 products, Amazon's relevance
  labels, keyword-search and ShopRank orders from the ShopRank API; `typed` keeps the shopper's real typo where the
  spell-checker corrected it). Built by `scripts/make_demo_data.py`.
- `src/components/Podium.astro` + `src/scripts/podium.ts`: the "Watch it re-rank" card podium. Server-rendered in
  ShopRank's order, so it reads without JavaScript; with JavaScript the cards are dealt into keyword order and
  re-dealt into ShopRank's (FLIP animation, cards flip over). Still under `prefers-reduced-motion`.
- `src/scripts/rank.worker.ts` + `src/scripts/ranker.ts`: run the published INT8 model
  ([jasirjru/shoprank-reranker-minilm-int8](https://huggingface.co/jasirjru/shoprank-reranker-minilm-int8), pinned
  revision) with onnxruntime-web (WASM, one thread) in a Web Worker, only after the visitor opts in. Tokenisation matches
  the Python tokenizer on all 127 test pairs; scores match Python ONNX Runtime within 0.04 logits.
- `src/scripts/bm25.ts`: keyword search over the demo catalogue, the first stage for searches the visitor types.

## The hero portrait

- `public/assets/portrait/portrait-cut.webp`: the owner's illustrated portrait (FLUX.2 Klein 4B, generated locally),
  cut out with a local region-growing matte.
- `public/assets/portrait/portrait-maps.webp`: RGB = surface normals, A = depth, from MoGe-2 (MIT) run locally in
  ComfyUI. `src/scripts/portrait.ts` (plain WebGL2, no library) uses them for depth parallax, a gold light that follows
  the cursor and a one-time ink reveal. The `<img>` stays for no-JS, reduced motion and devices without WebGL2.
- `public/assets/work/*.webp`: project thumbnails drawn in the portrait's style (FLUX.2 Klein 4B, local);
  `*-site.webp` are screenshots of the live project pages (3 Dec 2026).

## The ShopRank film

- `public/assets/film/`: the 46-second film as 1080p AV1 and a 720p H.264 fallback, with a poster and English captions.
  Shown by `src/components/Film.astro` from a project's optional `film` field; only the poster loads before play.
- Music: "Cat Walk" by Arulo, Mixkit Stock Music Free License (web and social use allowed; not TV, radio or games).

## Content

- `src/data/projects.ts`: every project's text, numbers, results charts and limits. Each number comes from that
  project's own repository and names its test set.
- `src/data/site.ts`: name, links and the pinned model revision.

## Notes

`PRODUCT.md`, `DESIGN.md` and `.impeccable/` are design notes and are not part of the build output.
Fonts (self-hosted via Fontsource, SIL Open Font License): Anton (wordmark), Newsreader (headings and figures), Plus Jakarta Sans (text).
