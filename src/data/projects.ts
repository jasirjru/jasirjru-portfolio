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

export interface Project {
  slug: string;
  name: string;
  /** One line a non-specialist understands */
  line: string;
  /** Short gloss for cards */
  card: string;
  status: string;
  stack: string[];
  stats: Stat[];
  links: Link[];
  /** Pipeline steps for the "how it works" strip */
  steps: string[];
  results?: Results;
  sections: Section[];
  limits: string[];
}

export const projects: Project[] = [
  {
    slug: 'shoprank',
    name: 'ShopRank',
    line: 'Puts the right product first more often when you search a shop.',
    card: 'Re-ranks product search with a small model that runs on a laptop CPU, or right in your browser.',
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
          'The served model is exported to ONNX and quantised to 8-bit: 32 MB, about 70 ms for a 16-product search on a laptop CPU. A spell-checker built from the catalogue fixes typos first; on development searches with one synthetic typo added, it recovered 88–89% of the quality lost to them.',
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
    limits: [
      'US English only; it re-ranks candidates, it does not retrieve them. My own retriever stayed below keyword search.',
      'The 8-bit file was checked on the development set only (0.0008 lower); the test set was already spent.',
      'It still fails sometimes: for “nintendo switch console” it puts the cheaper Switch Lite first.',
    ],
  },
  {
    slug: 'bugtrace',
    name: 'BugTrace',
    line: 'An AI agent on a laptop that looks for why a Kubernetes app broke, and gets it right about half the time.',
    card: 'A 4-billion-parameter model on an 8 GB laptop GPU investigates incidents with read-only tools and names the root cause.',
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
    status: 'Learning project',
    stack: ['scikit-learn', 'FastAPI', 'Pydantic', 'GitHub Actions'],
    stats: [
      { value: '100', label: 'records per batch request, validated field by field' },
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
    limits: ['The scores are uncalibrated and the original training record is incomplete, so it is not fit for real retention decisions.'],
  },
];

export const getProject = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);
