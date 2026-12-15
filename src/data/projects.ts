// Project content. Every number comes from the project's own repository (README / results files) and names its
// test set. Plain words on cards; the detail lives on each case-study page.

export interface Stat {
  /** Short figure, e.g. "75%" */
  value: string;
  /** Optional baseline figure, e.g. "63%" */
  before?: string;
  /** What the baseline is, e.g. "keyword search" */
  baseline?: string;
  /** What the figure means, in plain words */
  label: string;
}

export interface Link {
  label: string;
  href: string;
}

export interface Section {
  title: string;
  body: string[];
}

export interface ResultRow {
  label: string;
  value: number;
  lo?: number;
  hi?: number;
  ours?: boolean;
}

export interface Results {
  title: string;
  note: string;
  min: number;
  max: number;
  digits: number;
  rows: ResultRow[];
}

/** An alternative or ablation, with its measured result */
export interface Tried {
  what: string;
  result: string;
}

/** One real case the system got wrong, from the repo's own error analysis */
export interface Failure {
  case: string;
  what: string;
}

/** A short film about the project, in public/assets/film */
export interface Film {
  av1: string;
  h264: string;
  poster: string;
  captions: string;
  /** e.g. "46 s" */
  length: string;
  note: string;
  transcript: string;
}

export interface Project {
  slug: string;
  name: string;
  /** One line a non-specialist understands */
  line: string;
  /** Short gloss for cards */
  card: string;
  /** Meta description for the case page, at most 155 characters */
  description: string;
  status: string;
  stack: string[];
  stats: Stat[];
  links: Link[];
  film?: Film;
  /** Pipeline steps for the "how it works" strip */
  steps: string[];
  results?: Results;
  sections: Section[];
  /** Alternatives and ablations; `note` names the set they were measured on */
  tried?: { note: string; rows: Tried[] };
  failure?: Failure;
  /** How the test set was kept away from training and tuning */
  heldOut?: string;
  /** Measured latency or cost */
  cost?: string;
  /** Exactly what the owner built himself */
  mine?: string;
  limits: string[];
}

export const projects: Project[] = [
  {
    slug: 'shoprank',
    name: 'ShopRank',
    line: 'Puts the right product first more often when you search a shop.',
    card: 'Re-ranks product search with a small model that runs on a laptop CPU, or right in your browser.',
    description: 'ShopRank re-ranks shop search with a 32 MB model: an exact match first in 75% of 8,956 Amazon test searches, against 63% for keyword search.',
    status: 'Finished · tested once on Amazon’s official test set',
    stack: ['PyTorch', 'DeBERTa-v3', 'MiniLM', 'ONNX INT8', 'FastAPI', 'Docker'],
    stats: [
      { before: '63%', baseline: 'keyword search', value: '75%', label: 'of 8,956 Amazon test searches show an exact match first' },
      { value: '32 MB', label: 'model; ranks 16 products in about 70 ms on a laptop CPU' },
      { before: '0.820', baseline: 'keyword search', value: '0.867', label: 'nDCG on 8,956 test searches, scored once' },
    ],
    links: [
      { label: 'Live page', href: 'https://shoprank-jasirjru.vercel.app' },
      { label: 'Code', href: 'https://github.com/jasirjru/shoprank' },
      { label: 'Model', href: 'https://huggingface.co/jasirjru/shoprank-reranker-minilm-int8' },
    ],
    film: {
      av1: '/assets/film/shoprank-film-1080.mp4',
      h264: '/assets/film/shoprank-film-720.mp4',
      poster: '/assets/film/shoprank-film-poster.webp',
      captions: '/assets/film/shoprank-film.en.vtt',
      length: '46 s',
      note: 'Real products, both real rankings. The film follows one console from #8 to #1; keyword search’s first exact match for “ps5” is a PS5 game at #4, and another PS5 console is at #6. Computer-generated voice. Music: “Cat Walk” by Arulo (Mixkit).',
      transcript: 'Search a shop for a PS5. The first three results are all for PlayStation 4. This is a real PS5. It’s down at number eight. The shop matched your words. Not what you meant. ShopRank reads every result, and puts the right one first. It understands “without”. It knows “four” can be a number. It even fixes your typos. On Amazon’s public test, 8,956 searches, keyword search got the top result right 63 percent of the time. ShopRank? 75 percent. It’s one small file, and it runs on a laptop. And it’s live, right now. ShopRank. The right product, first.',
    },
    results: {
      title: 'Official test set, scored once',
      note: 'nDCG over the full candidate list, 8,956 US searches. Lines show 95% confidence intervals. Higher is better.',
      min: 0.8, max: 0.9, digits: 3,
      rows: [
        { label: 'Keyword search (BM25)', value: 0.8202, lo: 0.817, hi: 0.8232 },
        { label: 'LambdaMART, 14 features', value: 0.8337, lo: 0.8305, hi: 0.8368 },
        { label: 'Amazon’s recipe, my re-run', value: 0.8544, lo: 0.8513, hi: 0.8573 },
        { label: 'ShopRank, served model', value: 0.8674, lo: 0.8643, hi: 0.8703, ours: true },
        { label: 'Teacher, 5 × DeBERTa-v3 (too slow to serve)', value: 0.8877, lo: 0.8849, hi: 0.8905 },
      ],
    },
    steps: ['Training: five DeBERTa-v3 models score Amazon’s judged product lists', 'A small MiniLM learns to copy them', 'Exported to ONNX and shrunk to 8-bit (32 MB)', 'Serving: a spell-checker fixes the query', 'The MiniLM re-orders the candidate list'],
    sections: [
      {
        title: 'The problem',
        body: [
          'Keyword search matches words, not meaning. For “ps5” it shows three PlayStation 4 products first.',
          'ShopRank re-orders the candidate list Amazon already judged for each search; keyword search (BM25) is the baseline order it has to beat.',
        ],
      },
      {
        title: 'What I built',
        body: [
          'I trained DeBERTa-v3 cross-encoders on Amazon’s Shopping Queries data (ESCI, US English), averaged five of them as a teacher, and distilled them into a 33-million-parameter MiniLM.',
          'The served model is exported to ONNX and quantised to 8-bit: 32 MB, about 70 ms for a 16-product search on a laptop CPU. A spell-checker built from the catalogue fixes typos first; on two development sets with one synthetic typo per search, it recovered 87–90% of the quality lost to them.',
        ],
      },
      {
        title: 'How I measured it',
        body: [
          'Every design choice was made on development splits. The official test set (8,956 searches) was scored once, at the end, with the systems declared in advance, and every test number has a 95% confidence interval.',
          'Served model 0.867 nDCG against 0.820 for keyword search and 0.854 for my re-run of Amazon’s own recipe. The five-model teacher reaches 0.888 but is too slow to serve.',
        ],
      },
    ],
    tried: {
      note: 'Development set, 2,001 searches, nDCG. Each change compared on the same searches.',
      rows: [
        { what: 'Big ready-made rerankers, no training (BGE-reranker-v2-m3, Qwen3-Reranker-0.6B)', result: '0.859 and 0.854, both below the served 33M model’s 0.867.' },
        { what: 'Training the ranker on misspelled searches', result: 'Won back 14% of the quality lost to typos; a spell-checker in front won back 89%. Rejected.' },
        { what: 'Product brand and colour as extra input', result: '+0.0002, no effect. Bullet points did help: +0.007.' },
        { what: 'Blending or stacking the five teacher models (z-score, LightGBM)', result: 'No gain over a plain average (−0.0003 and +0.0000).' },
      ],
    },
    failure: {
      case: '“nintendo switch console”, a development search',
      what: 'ShopRank puts the cheaper Switch Lite first; keyword search has the exact console at #1. nDCG 0.72 against 0.89 for keyword search.',
    },
    heldOut: 'Amazon’s official test split is used as is. Searches are split by their normalised text, so near-duplicates like “iPhone Case!” and “iphone case” stay on one side, and training searches that also appear in test are dropped. An audit found 0.00% query overlap between training and test. The test split is locked in code and was scored once.',
    cost: 'One search at a time over the 2,001 development searches (median 16 products, up to 84): 69 ms median, 232 ms at p95 on a laptop CPU. The server runs one model call at a time, so 16 searches arriving together wait about 1.4 s each (median). The five-model teacher scores 89 pairs/s on an RTX 4060 GPU, against 230 pairs/s for the served model on CPU.',
    mine: 'A solo project, built with AI coding assistants. The starting checkpoints (DeBERTa-v3 and a MiniLM cross-encoder) are public models.',
    limits: [
      'US English only; it re-ranks candidates, it does not retrieve them. My own retriever stayed below keyword search.',
      'The 8-bit file was checked on the development set only (0.0008 lower); the test set was already spent.',
      'The typos it was tested on are synthetic, and the spell-checker can turn rare non-English words into English ones (“llaves” became “leaves”).',
    ],
  },
  {
    slug: 'bugtrace',
    name: 'BugTrace',
    line: 'An AI agent on a laptop that looks for why a Kubernetes app broke, and gets it right about half the time.',
    card: 'A 4-billion-parameter model on an 8 GB laptop GPU investigates incidents with read-only tools and names the root cause.',
    description: 'BugTrace, a local AI agent on an 8 GB laptop GPU, finds the root cause in 47% of 150 unseen Kubernetes incidents vs 41% before; within noise (p = 0.09).',
    status: 'v1 finished · final test run once',
    stack: ['Gemma 4 E4B', 'llama.cpp', 'Python', 'FastAPI', 'Cloud-OpsBench'],
    stats: [
      { before: '41%', baseline: 'first working agent', value: '47%', label: 'of 150 unseen incidents solved; within noise (p = 0.09)' },
      { value: '71%', label: 'right on the 90 of 150 cases its verifier trusts most (offline check)' },
      { value: '8 GB', label: 'laptop GPU, 4-bit model, no cloud' },
    ],
    links: [
      { label: 'Live walkthrough', href: 'https://jasirjru.github.io/bugtrace/' },
      { label: 'Code', href: 'https://github.com/jasirjru/bugtrace' },
    ],
    results: {
      title: 'Final test: 150 unseen incidents, run once',
      note: 'Share of incidents with both the faulty object and the root cause right. Lines show 95% confidence intervals. A paired test on the same 150 cases gives p = 0.09, so the gain is within noise.',
      min: 0, max: 0.8, digits: 3,
      rows: [
        { label: 'First working agent', value: 0.407, lo: 0.327, hi: 0.487 },
        { label: 'Final agent', value: 0.473, lo: 0.393, hi: 0.553, ours: true },
        { label: 'Final agent, only its 90 most trusted cases (offline)', value: 0.711 },
      ],
    },
    steps: ['A recorded incident arrives', 'The agent lists resources, reads logs, checks connectivity', 'It submits a faulty object and a cause', 'A verifier flags answers it does not trust'],
    sections: [
      {
        title: 'The problem',
        body: [
          'When a service in a Kubernetes cluster fails, someone has to dig through pods, logs and configs to find the cause. Large cloud models can help, but they are expensive and send your data away.',
          'BugTrace asks how far a small model running on a laptop can get.',
        ],
      },
      {
        title: 'What I built',
        body: [
          'An agent around Gemma 4 E4B (4-bit, llama.cpp) that investigates each incident with read-only tools and must name the faulty object, for example app/redis-cart, and the root cause, for example deployment_zero_replicas.',
          'Starting from a first working agent, I fixed the harness step by step (tool schema, forced submission, deterministic runs, context compaction) and added a verifier so the agent can say “I’m not sure”.',
        ],
      },
      {
        title: 'How I measured it',
        body: [
          'The evaluation protocol was written down before the runs. Development used 150 cases; the final test of 150 unseen incidents from the public Cloud-OpsBench benchmark was run once at the end.',
          'Final test: 0.473 joint accuracy (95% CI 0.393–0.553) against 0.407 for the first working agent. The gain is not statistically significant (McNemar p = 0.09). Answering only the 90 cases the verifier trusts most gives 0.711, an offline check.',
        ],
      },
    ],
    tried: {
      note: 'Joint accuracy on development cases, not the test set: models and the output grammar on 50 cases, harness fixes on 150 (one fix removed at a time).',
      rows: [
        { what: 'Three 4B-class models in the same harness', result: 'Gemma 4 E4B 0.40, Qwen3.5-4B 0.36, Nemotron 3 Nano 4B 0.00 at these settings. Gemma kept.' },
        { what: 'Forcing the output format with a grammar (Qwen3.5-4B, 50 cases)', result: 'Same accuracy (0.36), but unparseable cases fell from 36 to 12 and p95 time from 217 s to 69 s. Kept.' },
        { what: 'Hiding older tool outputs to save context', result: 'Removing it raised accuracy from 0.373 to 0.427 (8 more cases; p = 0.115). Dropped.' },
        { what: 'A strict argument schema for each tool', result: 'Removing it gained 4 cases, within noise (p = 0.42), but about 1 step in 20 became invalid. Kept.' },
      ],
    },
    failure: {
      case: 'trainticket/performance/7, a development incident',
      what: 'The cause was network delay on ts-payment-service, whose median latency jumped 29,389%. The agent picked ts-order-service, which only showed CPU throttling, and called it a busy loop. It never predicted network delay in any of the 17 development performance cases.',
    },
    heldOut: 'The agent sees each case under an opaque ID with the label files removed; a runtime hook blocks any attempt to open a label file, and a separate process scores the answers afterwards. The 150 test incidents were frozen at the start and run once, with frozen code.',
    cost: 'On the final test: 65 s per incident at p95 and 3.6 GB peak GPU memory, on an 8 GB RTX 4060 laptop GPU. No cloud calls.',
    mine: 'A solo project, built with AI coding assistants (one commit is co-authored by Claude). The benchmark and its reference agent are Cloud-OpsBench’s public work.',
    limits: [
      'The benchmark replays recorded tool outputs; the agent has not run against a live cluster.',
      'The test splits leave out code-defect faults, so the numbers are not comparable with the published leaderboard.',
      'One model, one quantisation, one machine. Quota and performance faults are almost never solved.',
    ],
  },
  {
    slug: 'jruva',
    name: 'Jruva',
    line: 'An assistant that answers questions from documents; the live beta answers from a built-in knowledge base.',
    card: 'Hybrid search (meaning + keywords) feeds an LLM that switches provider automatically when one fails.',
    description: 'Jruva, a live document Q&A assistant: meaning and keyword search find the passages, and the answer streams from Gemini, Groq or OpenRouter.',
    status: 'Live beta at jruva.in',
    stack: ['FastAPI', 'Next.js', 'Qdrant', 'BM25', 'Gemini · Groq · OpenRouter'],
    stats: [
      { value: 'Live', label: 'public beta at jruva.in' },
      { value: '3', label: 'LLM providers with automatic failover' },
      { before: '0.81', baseline: 'keyword search', value: '0.91', label: 'retrieval score (MRR) for meaning search on 90 hand-built questions' },
    ],
    links: [
      { label: 'Live beta', href: 'https://www.jruva.in/' },
      { label: 'Code', href: 'https://github.com/jasirjru/jruva' },
      { label: 'Benchmark', href: 'https://github.com/jasirjru/jruva-retrieval-eval' },
    ],
    results: {
      title: 'Retrieval on a small development set',
      note: 'Mean reciprocal rank, 90 hand-built questions over 50 sample passages; there is no separate test set, and the production weights were tuned on this one.',
      min: 0.7, max: 1, digits: 3,
      rows: [
        { label: 'Keyword search (BM25)', value: 0.81 },
        { label: 'Hybrid, equal weights', value: 0.9 },
        { label: 'Meaning search (BGE-small)', value: 0.91 },
        { label: 'Hybrid, production weights', value: 0.919, ours: true },
      ],
    },
    steps: ['A question comes in', 'Meaning search (BGE-small in Qdrant) and keyword search (BM25) run side by side', 'Rank fusion picks the context', 'The answer streams from whichever LLM provider is healthy'],
    sections: [
      {
        title: 'What I built',
        body: [
          'A FastAPI backend and Next.js interface. Retrieval combines dense vectors in Qdrant with BM25 keyword search using reciprocal rank fusion.',
          'Answers stream from Gemini, Groq or OpenRouter with retries, a circuit breaker and response caching.',
        ],
      },
      {
        title: 'How I measured it',
        body: [
          'On a small hand-built development set (50 sample passages, 90 answerable questions): meaning search 0.910 MRR, keyword search 0.810, equal-weight fusion 0.900. The production weighting scores 0.919, but its weights were tuned on the same set, so I count it as a tie.',
        ],
      },
    ],
    tried: {
      note: 'Beyond the fusion weights in the chart above.',
      rows: [
        { what: 'A TinyBERT reranker after fusion', result: '0.93 MRR in one older development run, not part of the reproducible benchmark. Off in production, where the server has 512 MB.' },
        { what: 'A calculator built on Python’s eval()', result: 'Replaced by a restricted parser; tests check that injection strings such as __import__(\'os\') are rejected.' },
      ],
    },
    failure: {
      case: 'Ambiguous questions, 10 of the 90',
      what: 'Equal-weight fusion puts the right passage first for 3 of 10, against 6 for meaning search alone and 1 for keyword search. Fusion helps multi-section questions but halves the hits here.',
    },
    mine: 'Developed privately since September 2026; the public repository is a clean snapshot. I built it with heavy use of AI coding assistants: I made the design decisions, tested, debugged and deployed it.',
    limits: [
      'The benchmark is small, has no held-out test set and was reused during tuning; it says nothing about answer quality on real documents.',
      'The public demo runs on a free 512 MB server, so it is small and can be slow. Uploads are off there, and search drops to keyword-only when the server runs low on memory.',
    ],
  },
  {
    slug: 'exameval',
    name: 'ExamEval',
    line: 'Reads handwritten exam answers and drafts a mark.',
    card: 'OCR reads the handwriting, an LLM compares the answers and drafts scores, a dashboard shows the results.',
    description: 'ExamEval, a 24-hour CodeTrek 2025 hackathon build: Google Cloud Vision reads handwritten exam answers, and Gemini compares them and drafts scores.',
    status: '24-hour hackathon build · CodeTrek 2025',
    stack: ['Python', 'Flask', 'Google Cloud Vision', 'Gemini'],
    stats: [
      { value: '24 h', label: 'built during the CodeTrek hackathon, 2025' },
    ],
    links: [],
    steps: ['Scan a handwritten answer sheet', 'Google Cloud Vision reads the text', 'Gemini compares the responses and drafts scores', 'A Flask dashboard shows the results'],
    sections: [
      {
        title: 'What I built',
        body: [
          'An OCR + AI workflow, built in 24 hours: extract handwritten answers, compare them, generate scores and present the results in a web dashboard.',
        ],
      },
    ],
    limits: ['A hackathon prototype: there are no published accuracy figures and no public code or demo.'],
  },
  {
    slug: 'customeriq',
    name: 'CustomerIQ',
    line: 'Predicts which customers may leave, and rejects bad input first.',
    card: 'A churn-scoring API with strict input checks and model files verified at startup.',
    description: 'CustomerIQ, a churn-scoring API: strict input checks, model files verified by SHA-256 at startup, and scores marked plainly as uncalibrated.',
    status: 'Learning project',
    stack: ['scikit-learn', 'FastAPI', 'Pydantic', 'GitHub Actions'],
    stats: [
      { value: '100', label: 'records at most per batch request, each validated field by field' },
    ],
    links: [{ label: 'Code', href: 'https://github.com/jasirjru/CustomerIQ' }],
    steps: ['A request arrives at /predict or /predict-batch', 'Pydantic rejects unknown fields and invalid values', 'SHA-256 checks the model files at startup', 'A Random Forest returns a churn score'],
    sections: [
      {
        title: 'What I built',
        body: [
          'FastAPI endpoints serve scikit-learn preprocessing and a Random Forest. Inputs are validated strictly, and the service refuses to start if the model files do not match their recorded hashes.',
          'GitHub Actions runs tests, browser checks, Docker builds and a vulnerability scan.',
        ],
      },
    ],
    tried: {
      note: 'An early notebook compared five model families on one 1,409-customer test split. That split was looked at repeatedly, so these are not fair estimates.',
      rows: [
        { what: 'Random Forest against logistic regression', result: 'ROC-AUC 0.843 against 0.842, a tie; logistic regression had the higher F1 (0.604 against 0.588). The Random Forest was kept.' },
        { what: 'A decision threshold set from costs', result: '0.135, from illustrative costs (a missed churner 500, a false alarm 100) on validation data. Not deployed until real business costs are approved; the old 0.35 stays, marked unapproved.' },
      ],
    },
    heldOut: 'Model choices now use repeated cross-validation on the training split, with preprocessing refit in every fold. The original 1,409-row holdout was exposed in older notebooks, so it stays sealed and unscored; a fair estimate needs fresh data.',
    cost: 'One local process, synthetic requests: 36 ms at p95 one at a time, and 312 ms with 10 at once, over its own 250 ms target.',
    mine: 'A solo learning project.',
    limits: ['The scores are uncalibrated and the original training record is incomplete, so it is not fit for real retention decisions.'],
  },
];

export const getProject = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);
