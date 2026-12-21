// @ts-check
import { defineConfig } from 'astro/config';

/* Markdown images that stand alone in a paragraph become figures, with the alt text as a caption. */
/** @typedef {{ type: string, tagName?: string, value?: string, properties?: Record<string, any>, children?: Node[] }} Node */
function figures() {
  /** @param {Node} node */
  const walk = node => {
    if (!node.children) return;
    node.children = node.children.map((/** @type {Node} */ c) => {
      const kids = c.type === 'element' && c.tagName === 'p' ? (c.children ?? []).filter((/** @type {Node} */ k) => !(k.type === 'text' && !k.value?.trim())) : null;
      if (kids && kids.length === 1 && kids[0].type === 'element' && kids[0].tagName === 'img') {
        const img = kids[0], alt = img.properties?.alt;
        return { type: 'element', tagName: 'figure', properties: {}, children: [img, ...(alt ? [{ type: 'element', tagName: 'figcaption', properties: { className: ['cap'] }, children: [{ type: 'text', value: alt }] }] : [])] };
      }
      walk(c); return c;
    });
  };
  return (/** @type {Node} */ tree) => walk(tree);
}

export default defineConfig({
  site: 'https://apra.dev',
  trailingSlash: 'ignore',
  markdown: {
    rehypePlugins: [figures],
    shikiConfig: { theme: 'vesper' },
  },
  redirects: {
    '/about': '/#about',
    '/contact': '/#contact',
    '/blog-editor': '/blog/',
    '/nasa-rocksat-2024': '/projects/nasa-rocksat-2024/',
    '/nasa-rocksat-2025': '/projects/nasa-rocksat-2025/',
    '/projects/power-analyzer-utility': '/projects/mini-chris-box/',
  },
});
