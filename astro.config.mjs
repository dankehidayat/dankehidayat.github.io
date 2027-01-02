import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

const site = process.env.PUBLIC_SITE_URL || 'https://dankehidayat.my.id';

export default defineConfig({
    site,
    output: 'static',
    trailingSlash: 'always',
    compressHTML: true,
    devToolbar: { enabled: false },
    build: { inlineStylesheets: 'auto' },
    markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
    integrations: [mdx(), sitemap(), icon()]
});
