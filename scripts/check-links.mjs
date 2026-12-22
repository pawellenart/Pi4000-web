// Checks internal links and anchors in dist/. Run after `pnpm build`.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const files = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'));
const pages = new Map(
	files.map((f) => {
		const url = '/' + relative('.', f).split(sep).join('/').replace(/index\.html$/, '');
		return [url, readFileSync(join('dist', f), 'utf8')];
	}),
);
let bad = 0;
for (const [page, html] of pages) {
	for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
		if (!/^[/#]/.test(href)) continue;
		const [path, hash] = href.split('#');
		const target = pages.get(path || page);
		const ok = target ? !hash || target.includes(`id="${hash}"`) : existsSync(join('dist', path));
		if (!ok) {
			console.error(`${page}: broken link ${href}`);
			bad++;
		}
	}
}
console.log(`${pages.size} pages checked, ${bad} broken links`);
process.exit(bad ? 1 : 0);
