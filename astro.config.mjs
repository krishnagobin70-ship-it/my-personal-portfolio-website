import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ai-marketing-expert-madhu.perkyknot32.chatgpt.site',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
});
