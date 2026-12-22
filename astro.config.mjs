// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import starlight from '@astrojs/starlight';
import { menuPaths } from './src/plugins/menu-paths.js';

// Vercel sets this while building; it is the site's production domain.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = domain ? `https://${domain}` : undefined;

// https://astro.build/config
export default defineConfig({
	site,
	// The pictures are menus and pixel art: lossless is both sharper and smaller.
	image: { service: { entrypoint: 'astro/assets/services/sharp', config: { webp: { lossless: true } } } },
	markdown: { processor: satteri({ hastPlugins: [menuPaths] }) },
	integrations: [
		starlight({
			title: 'Pi4000',
			description: 'A standalone Amiga on the Raspberry Pi. No Linux, no real Amiga, no PiStorm.',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/simplemusic-repo/Pi4000' }],
			customCss: [
				'@fontsource-variable/archivo/wght.css',
				'@fontsource/pixelify-sans/latin-600.css',
				'./src/styles/custom.css',
			],
			components: {
				Header: './src/components/Header.astro',
				Hero: './src/components/Hero.astro',
				PageTitle: './src/components/PageTitle.astro',
				Footer: './src/components/Footer.astro',
			},
			disable404Route: true,
			head: site
				? [
						{ tag: 'meta', attrs: { property: 'og:image', content: `${site}/social-preview.png` } },
						{ tag: 'meta', attrs: { name: 'twitter:image', content: `${site}/social-preview.png` } },
					]
				: [],
			sidebar: [
				{ label: 'Download', slug: 'download' },
				{ label: 'What’s new', slug: 'whats-new' },
				{
					label: 'Guides',
					items: [
						'guides/getting-started',
						'guides/kickstart',
						'guides/disks-and-workbench',
						'guides/picture-sound-controllers',
						'guides/cd-rom',
						'guides/network',
						'guides/leds',
						'guides/updating',
					],
				},
				{ label: 'Hardware', items: ['hardware/models', 'hardware/pi-500'] },
				{ label: 'Reference', items: ['reference/keys-and-menus', 'reference/card-and-config'] },
				{ label: 'Help', items: ['help/troubleshooting', 'help/known-issues'] },
				{ label: 'Credits and licences', slug: 'credits' },
			],
		}),
	],
});
