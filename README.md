# Jasir Abdul Hameed portfolio

A dependency-free personal portfolio: five AI/ML projects and the evidence behind each.

## Run locally

Serve this directory with any static HTTP server. For example:

```sh
python -m http.server 4173
```

Open http://localhost:4173. No package installation or build command is required.

## Update

- `index.html`: profile, the five project sheets, the measurement register and metadata.
- `styles.css`: the drawing-set design (green engineering-pad paper, sheets, title blocks, dimension bars).
- `app.js`: progressive enhancement: ShopRank rerank toggle, copy-email feedback, nav highlight, lazy-loads `hero.js`.
- `hero.js`: the cover drawing, a plain canvas 2D projection (no library) of `assets/data/embedding.json`.
  Pauses off-screen and in hidden tabs, and draws one still frame under `prefers-reduced-motion`.
- `assets/data/embedding.json`, `assets/data/rerank.json`: generated from ShopRank's published dev examples
  (`site/data/examples.json`): product titles embedded with BAAI/bge-small-en-v1.5 and projected to 3D with PCA,
  and the "ps5" example's 16 candidates in keyword and ShopRank order.
- `assets/portrait/portrait.webp`: the illustrated ink-and-gold portrait in About, generated locally from a photo with FLUX.2 Klein 4B (ComfyUI image edit); metadata-free.
- `assets/`: self-hosted fonts (Source Serif 4, Archivo, Geist Mono; SIL Open Font License), favicon and social preview.
- `PRODUCT.md` and `.impeccable/`: design notes, excluded from the deployment by `.vercelignore`.

## Evidence boundaries

Jruva's figures are recorded development retrieval results from a small synthetic corpus, not an independent estimate of production answer quality. Jruva's source code is public at https://github.com/jasirjru/jruva. The timing boundaries and dataset limitations are shown on the page.

CustomerIQ is a demonstration with uncalibrated scores and incomplete original model provenance. DomainTune was evaluated on its 40-example gold set: valid JSON rose from 22.5% to 92.5%, but no output got all five fields right; training counts and logs for that run were not recorded. Jruva's retrieval benchmark is public at github.com/jasirjru/jruva-retrieval-eval.

The portfolio is static and does not access private GitHub data, scrape LinkedIn at runtime, collect visitor submissions or call an LLM. Profile links open the user's existing professional pages. The comparison is a visualization of recorded data, not live inference.

## Hosting

Deploy the repository as a static project on Vercel with Framework Preset `Other`, no build/install commands, and repository root as the output directory. `vercel.json` supplies response headers.

## Fonts

Source Serif 4 (Adobe), Archivo (Omnibus-Type) and Geist Mono (Vercel) are bundled under the SIL Open Font License. See `assets/OFL.txt`.
