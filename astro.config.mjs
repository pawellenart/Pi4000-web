// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Vercel sets this while building; it is the site's production domain.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = domain ? `https://${domain}` : undefined;

// https://astro.build/config
export default defineConfig({
	site,
	integrations: [
		starlight({
			title: 'Pi4000',
			description: 'A standalone Amiga on the Raspberry Pi. No Linux, no real Amiga, no PiStorm.',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/simplemusic-repo/Pi4000' }],
			customCss: [
				'@fontsource/pixelify-sans/latin-400.css',
				'@fontsource/pixelify-sans/latin-600.css',
				'./src/styles/custom.css',
			],
			components: { Footer: './src/components/Footer.astro' },
			head: site
				? [
						{ tag: 'meta', attrs: { property: 'og:image', content: `${site}/social-preview.png` } },
						{ tag: 'meta', attrs: { name: 'twitter:image', content: `${site}/social-preview.png` } },
					]
				: [],
			sidebar: [
				{ label: 'Download', slug: 'download' },
				{
					label: 'Guides',
					items: [
						'guides/getting-started',
						'guides/kickstart',
						'guides/disks-and-workbench',
						'guides/picture-sound-controllers',
						'guides/cd-rom',
						'guides/network',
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
