// Single source of truth for personal details and links used across the site.
export const site = {
  name: 'Jasir Abdul Hameed',
  role: 'AI Engineer',
  place: 'Kerala, India',
  email: 'jasirlvl@gmail.com',
  url: 'https://jasirjru-portfolio.vercel.app',
  links: {
    github: 'https://github.com/jasirjru',
    linkedin: 'https://www.linkedin.com/in/jasirjru',
    huggingface: 'https://huggingface.co/jasirjru',
  },
} as const;

// The published ShopRank model, pinned to one revision so the demo never changes underneath the page.
export const shoprankModel = {
  repo: 'jasirjru/shoprank-reranker-minilm-int8',
  revision: 'ab467f4119cfb6c6acaecc4fbdcf9a52dbacbcd6',
  sizeMB: 32,
  // First visit downloads the model (~34 MB), the WebAssembly runtime (~15 MB, compressed ~4 MB) and the tokenizer.
  downloadMB: 38,
} as const;
