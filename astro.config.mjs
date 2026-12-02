// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // ▼ 公開するサイトのURLに変更してください（Cloudflare PagesのURL または 独自ドメイン）
  // サイトマップ（sitemap-index.xml）やOGPのURL生成に使われます
  site: 'https://example-affiliate-blog.pages.dev',

  // Cloudflare Pages の静的サイトホスティング向け設定（出力先: dist）
  output: 'static',

  integrations: [
    mdx(),
    sitemap(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  markdown: {
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
