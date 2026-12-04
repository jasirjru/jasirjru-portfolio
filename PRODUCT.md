# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
1. A recruiter or HR screener with about 30 seconds, arriving from a resume, LinkedIn or a job application,
   often on a phone. Job: decide whether this candidate is worth a call for an entry-level AI Engineer role.
2. An ML or AI hiring manager or engineer with a few minutes, usually on a laptop. Job: judge whether the work is
   real and sound (baselines, held-out evaluation, honest limits, code they can open) before an interview.

## Product Purpose
The personal portfolio of Jasir Abdul Hameed, an entry-level AI Engineer in Kerala, India (B.Tech Computer Science
and Engineering, MES College of Engineering, Kuttippuram, 2022–2026). It shows five projects and the evidence behind
them, and makes contacting him one step away. Success: a recruiter can say what he builds
and how to reach him after one screen; an engineer reaches a project's numbers, code or model within three minutes.

## Positioning
Every number on the page comes from the project's own repository, names its split and its baseline, and says what it
does not establish. The work spans the applied-AI stack: a local LLM agent (BugTrace, formerly CausaOps), learning-to-rank with model
compression (ShopRank), LLM + hybrid RAG in production (Jruva), OCR + LLM grading (ExamEval) and tabular ML serving
(CustomerIQ). Measuring honestly is the through-line, not hype.

## Operating Context
Visitors arrive from a resume, LinkedIn, GitHub or a job portal. Outbound links: GitHub (github.com/jasirjru),
LinkedIn (linkedin.com/in/jasirjru), Hugging Face (huggingface.co/jasirjru), each project's repo, live pages
(jruva.in, shoprank-jasirjru.vercel.app, jasirjru.github.io/bugtrace). The public email on the
current site is jasirlvl@gmail.com.

## Capabilities and Constraints
- Static Astro 5 site on Vercel (`npm run build`, output `dist/`); `vercel.json` sets security headers.
- Featured projects on the home page, in order (v3, 3 Dec 2026): ShopRank, BugTrace, Jruva, ExamEval; CustomerIQ and
  DomainTune appear only as an "also built" line (CustomerIQ keeps its case-study page).
- Hero role title (owner, 1 Dec 2026): "AI Engineer".
- The old interactive Jruva retrieval comparison is replaced by a cross-project evidence section (owner,
  1 Dec 2026); Jruva's numbers move into its case study.
- BugTrace (renamed from CausaOps on 2 Dec 2026) is public: github.com/jasirjru/bugtrace, live walkthrough at
  jasirjru.github.io/bugtrace. Its final test150 run is done; numbers come only from its README / docs/RESULTS.md.
- ExamEval has no public repo or demo: shown as a CodeTrek 24-Hour Hackathon 2025 build with resume facts only
  (Python, Flask, Google Vision API OCR, Gemini; extracts handwritten answers, compares them with expected answers,
  generates scores, shows results in a web dashboard). No metrics.
- No job-seeking copy (owner, 1 Dec 2026): no "open to roles", "hiring", "available now" or "entry-level" lines.
  Show the projects and personal info (name, location, education, award, contact links) only.
- No resume on the site (owner, 1 Dec 2026): no resume link or PDF.
- Nothing is pushed or deployed without the owner's explicit approval; commits go on a branch.

## Brand Commitments
- Name: Jasir Abdul Hameed; handle jasirjru.
- Voice: plain, careful, evidence-first; "what this does not establish" is part of every project story.
- Visual inspiration (owner): the ShopRank project page (shoprank-jasirjru.vercel.app): its layout, type, colour and
  polish, taken as inspiration, not copied.

## Evidence on Hand
- BugTrace: `C:\Studio\AI-ML\causaops\README.md`, `docs/RESULTS.md`: final test150 JRA 0.473 (0.393-0.553) vs 0.407
  for the first working agent, paired McNemar p = 0.087 (within noise); 0.711 on the 90 most-trusted cases (offline).
- ShopRank: repo README (official ESCI test once, 8,956 queries: served MiniLM nDCG 0.8674 vs BM25 0.8202, exact
  match at #1 74.7% vs 62.7%, 32 MB INT8, p50 69 ms per 16-product query on laptop CPU), Hugging Face model.
- Jruva: live at jruva.in, public code, jruva-retrieval-eval benchmark (dev MRR dense 0.910, BM25 0.810, hybrid 0.900
  on 50 synthetic passages / 90 scored queries; tuned on the same set).
- CustomerIQ: public repo and Render demo; uncalibrated scores, incomplete provenance (stated on site).
- Portrait (owner, 2 Dec 2026): one illustrated green-ink and gold-leaf drawing only, generated locally from an owner
  photo with FLUX.2 Klein 4B; shown cut out in the hero (`public/assets/portrait/portrait-cut.webp`); no realistic
  photos on the site. Gold, glowing.
- Awards: NASA Space Apps Challenge 2024, Global Nominee and People's Choice (Team DarkNova, website developer).
- No testimonials, employers, users or traffic figures exist; never invent them.

## Product Principles
1. Show, then claim: a project's real output or mechanism comes before its number.
2. Every number names its split and its baseline, and links to where it came from.
3. Say what the evidence does not establish, briefly, on the page.
4. Plain words first; jargon gets a one-line meaning.
5. Contact is always one step away.

## Accessibility & Inclusion
WCAG 2.2 AA. Phone-first. Respect `prefers-reduced-motion`; any 3D or motion is decoration that must never hide
content or block reading. Works without JavaScript.

## v2 decisions (owner, 2 Dec 2026)

- Feedback on v1: too much text, UI/UX not good enough, every engineer must understand it, 3D must be meaningful.
- Rebuilt in Astro (static, Vercel). Flagship: ShopRank, with a live in-browser demo of the published INT8 model.
- Hero: a 3D product space (real products placed by embedding similarity) where a search lights up candidates and the
  model ranks them; dark forest and gold design elsewhere; portrait in About.
- Each project gets its own short case-study page; numbers in plain before-to-after words on the home page.
- CausaOps final test150 (2 Dec): 0.473 vs 0.407 before; 0.711 when answering its 60% most trusted cases. Repo is public.
- No human 5-second test (owner skipped it).

## v3 decisions (owner, 2-3 Dec 2026)

- v2's three.js point-cloud hero was rejected ("very bad look"). Owner picked an editorial-poster layout from his own
  references: giant "JASIR" wordmark, the portrait cut out over it on a forest-green disc, numbered project cards,
  a results section, a contact block. Green and gold kept.
- Typography follows the owner's Pulse site (social-stats-site.vercel.app): Newsreader serif headings and figures in
  sentence case, Plus Jakarta Sans text, small tracked caps labels in green. Anton for the wordmark only.
- The portrait gets real depth: MoGe-2 depth + normals (run locally), a WebGL depth parallax, a gold light that follows
  the cursor and a one-time ink reveal. No full 3D model of the face (image-to-3D invents and blurs the drawing).
- Project thumbnails: illustrations in the portrait's ink-and-gold style on the home page; real screenshots of the
  live pages on each case-study page (owner chose this, 3 Dec).
- The ShopRank demo is a card podium ("Watch it re-rank"): results as playing cards, the top three on a podium. It replaced the card drawer on 4 Dec 2026; the owner chose it over a dealt row and a fanned hand.
- Removed at the owner's request: the vertical side labels and the rotating award seal in the hero.
