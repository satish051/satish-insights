import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const headTags = (page, url, siteUrl) => {
  const meta = (key, name, value) => `<meta ${key}="${name}" content="${escape(value)}" />`;
  const title = page.shareTitle || page.title;
  if (page.noindex) return [meta('name', 'robots', 'noindex')];
  return [
    `<link rel="canonical" href="${siteUrl}${url}" />`,
    meta('property', 'og:site_name', 'Satish Insights'),
    meta('property', 'og:type', page.type || 'website'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:url', siteUrl + url),
    ...(page.image ? [
      meta('property', 'og:image', siteUrl + page.image),
      meta('property', 'og:image:alt', page.imageAlt),
    ] : []),
    meta('name', 'twitter:card', page.image ? 'summary_large_image' : 'summary'),
  ];
};

// After the normal build, saves every page as its own HTML file with its text and share tags.
// Direct links then open a real file, and 404.html answers every unknown address.
export default function prerender(define) {
  let config;
  return {
    name: 'prerender-pages',
    apply: 'build',
    configResolved(resolved) { config = resolved; },
    async closeBundle() {
      const dist = path.resolve(config.root, config.build.outDir);
      const temp = path.resolve(config.root, 'node_modules/.prerender');
      await build({
        root: config.root,
        configFile: false,
        logLevel: 'warn',
        define,
        plugins: [react()],
        build: { ssr: 'src/entry-server.jsx', outDir: temp, emptyOutDir: true, copyPublicDir: false },
      });
      const { render, pages, notFoundPage, SITE_URL } = await import(`${pathToFileURL(path.join(temp, 'entry-server.js'))}?t=${Date.now()}`);
      const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');

      const save = async (file, url, page) => {
        let html = template
          .replace(/<title>.*?<\/title>/, () => `<title>${escape(page.title)}</title>`)
          .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${escape(page.description)}" />`)
          .replace('</head>', () => `  ${headTags(page, url, SITE_URL).join('\n    ')}\n  </head>`)
          .replace('<div id="root"></div>', () => `<div id="root">${render(url)}</div>`);
        // Only the home page has the intro
        if (url !== '/') html = html.replace(/\s*<!-- intro:start -->[\s\S]*?<!-- intro:end -->/g, '');
        const target = path.join(dist, file);
        await fs.mkdir(path.dirname(target), { recursive: true });
        await fs.writeFile(target, html);
      };

      for (const [url, page] of Object.entries(pages)) await save(path.join(url, 'index.html'), url, page);
      await save('404.html', '/404', notFoundPage);
      await fs.rm(temp, { recursive: true, force: true });
      console.log(`Saved ${Object.keys(pages).length} pages and 404.html`);
    },
  };
}
