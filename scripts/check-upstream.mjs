// Compares src/data/synced.json (what the pages were checked against) with the original Pi4000 repo.
//   node scripts/check-upstream.mjs            prints a report
//   node scripts/check-upstream.mjs --issue    also opens, updates or closes the GitHub issue (for the Action)
import { readFileSync } from 'node:fs';

const UPSTREAM = 'simplemusic-repo/Pi4000';
const LABEL = 'upstream-sync';
const DOCS = 'src/content/docs/';

// Changed in Pi4000 -> check on the site. A file can match more than one line.
const RULES = [
	[/^releases\//, [`${DOCS}whats-new.md`, `${DOCS}index.mdx`, `${DOCS}guides/updating.md`, `${DOCS}download.md`]],
	[/^README\.md$/, [`${DOCS}credits.md`, `${DOCS}help/faq.md`, `${DOCS}index.mdx`, 'src/data/models.ts']],
	[/^(THIRD_PARTY_NOTICES|LICENSE-FRF|USB-LICENSING)\.md$/, [`${DOCS}credits.md`]],
	[/^(KNOWN_ISSUES|ROADMAP)\.md$/, [`${DOCS}help/known-issues.md`, `${DOCS}help/troubleshooting.md`]],
	[/\/bm_(log|tcpstat|trouble)\./, [`${DOCS}help/troubleshooting.md`]],
	[/^docs\/SETUP\.md$/, [`${DOCS}guides/getting-started.md`, `${DOCS}guides/kickstart.md`, `${DOCS}guides/disks-and-workbench.md`]],
	[/^docs\/PI500|\/pi500[._]/, [`${DOCS}hardware/pi-500.md`, `${DOCS}hardware/pi-5.md`, 'src/data/models.ts']],
	[/^docs\/ZERO2W/, ['src/data/models.ts', `${DOCS}hardware/models.mdx`]],
	[/^docs\/NETWORK\.md$|\/bm_(wlan|net|netsvc|anet|smb)\.|^tools\/waitnet\//, [`${DOCS}guides/network.md`]],
	[/^docs\/CDROM\.md$|\/bm_cd(da)?\./, [`${DOCS}guides/cd-rom.md`]],
	[/^docs\/LEDS\.md$|\/bm_led\./, [`${DOCS}guides/leds.md`]],
	[/^docs\/GPIO_ATARI\.md$|\/bm_(ahi_port|kbd|bt|btle|btpad|lecrypt|gpio_joy|padmap|padprof|pad_proto|port1|usb|usb_pad|xhci)\.|\/frf_cd32pad\./, [`${DOCS}guides/picture-sound-controllers.md`, 'src/data/models.ts']],
	[/^docs\/(USB-STICK|REAL-FLOPPY)\.md$|\/bm_(gw|db|diskmem|fat|fat_usb|hd|msc|sd|sd_again|sd_cache|sd_emmc2)\.|\/((bm_chip|frf_cpu)_speed|frf_jit_att)\.|^tools\/(bmhd|cpuspeed)\//, [`${DOCS}guides/disks-and-workbench.md`]],
	[/^machine\/arm\/(aga_(glue|hvs|hdmi|audio|mix|pwm|fx|rgbout|v3d|crop|sync|sharp)|bm_(floppysnd|follow|lockstep|osd_fit))/, [`${DOCS}guides/picture-sound-controllers.md`]],
	[/^machine\/arm\/(aga_hvs|bm_cfg)\.c$/, ['src/data/menu.ts', `${DOCS}reference/keys-and-menus.md`]],
	[/^docs\/LANGUAGES\.md$|\/bm_(lang|lang_files|shot)\./, ['src/data/menu.ts', `${DOCS}reference/keys-and-menus.md`]],
	[/\/bm_(update|https|fat_boot)\./, [`${DOCS}guides/updating.md`]],
	[/\/bm_quick\./, [`${DOCS}guides/getting-started.md`, `${DOCS}help/troubleshooting.md`, 'src/data/menu.ts']],
	[/^image\/|\/bm_(cfg|default_cfg)\./, [`${DOCS}reference/card-and-config.md`]],
];
// Changes in these files that no rule covers are listed, so that a new feature is not missed.
const READER_FACING = /^([^/]+\.md|docs\/|image\/|machine\/arm\/)/;
// bm_native, bm_p256sig: signed modules for programs, with nothing for readers yet (v1.90).
// ext/, bm_inflate, roots.bin: other projects' code and data for the update (v1.94). Their notices are in THIRD_PARTY_NOTICES.md.
const IGNORED = /^CONTRIBUTING\.md$|^docs\/(CHANGELOG|AENDERUNGEN|BUILDING|RELEASE-CHECKLIST)\.md$|^machine\/arm\/(ext\/|roots\.bin$)|\/(bm_version|bm_native|bm_p256sig|bm_inflate)\.[ch]$/;

const token = process.env.GITHUB_TOKEN;

async function api(path, { method = 'GET', body, allow = [] } = {}) {
	const res = await fetch(`https://api.github.com/repos/${path}`, {
		method,
		headers: {
			accept: 'application/vnd.github+json',
			'user-agent': 'upstream-check',
			...(token && { authorization: `Bearer ${token}` }),
		},
		body: body && JSON.stringify(body),
	});
	if (!res.ok && !allow.includes(res.status)) {
		throw new Error(`${method} ${path}: ${res.status} ${await res.text()}`);
	}
	return res.json();
}

/** Text from the other repo: no markup, and no @names or #numbers that GitHub would turn into notifications. */
const clean = (text) => text.replace(/[`<>[\]\r\n]/g, '').replace(/([@#])(?=\w)/g, '$1\u200b');
const newer = (a, b) => a.localeCompare(b, 'en', { numeric: true }) > 0;

async function makeReport() {
	const synced = JSON.parse(readFileSync(new URL('../src/data/synced.json', import.meta.url), 'utf8'));
	const release = await api(`${UPSTREAM}/releases/latest`);
	const latest = release.tag_name;
	const commit = (await api(`${UPSTREAM}/commits/${latest}`)).sha;
	// The project can replace the files of a release, or move its tag, without a new version number.
	const uploaded = release.assets.map((a) => a.updated_at).sort().at(-1) ?? 'nothing';
	const knownIssues = (await api(`${UPSTREAM}/contents/KNOWN_ISSUES.md`)).sha;
	const newVersion = latest !== synced.release;
	const releaseChanged = newVersion || commit !== synced.commit || uploaded !== synced.uploaded;
	const knownIssuesChanged = knownIssues !== synced.knownIssues;
	if (!releaseChanged && !knownIssuesChanged) {
		return { inSync: true, text: `The pages are in sync with Pi4000 ${synced.release}.` };
	}

	const url = `https://github.com/${UPSTREAM}`;
	const lines = [`The pages were last checked against **${synced.release}** on ${synced.checkedOn}.`, ''];
	const files = [];
	if (releaseChanged) {
		const releases = (await api(`${UPSTREAM}/releases?per_page=100`))
			.filter((r) => !r.draft && !r.prerelease && newer(r.tag_name, synced.release))
			.sort((a, b) => (newer(a.tag_name, b.tag_name) ? 1 : -1));
		lines.push(`The latest release is **${latest}**.`, '');
		if (!newVersion) {
			lines.push(`Its version number is the same, but the release was changed. Files uploaded: ${synced.uploaded} before, ${uploaded} now.`, '');
			if (commit === synced.commit) {
				lines.push(`Its tag did not move, so the source of the new files is not certain. See the [release notes](${release.html_url}) and the [commits since](${url}/compare/${commit}...main).`, '');
			}
		} else if (!releases.length) lines.push(`That is older than ${synced.release}: was a release taken back?`, '');
		for (const r of releases) {
			const headline = r.body?.match(/^#\s+(.+)/)?.[1] ?? r.name ?? r.tag_name;
			lines.push(`- [${clean(headline)}](${r.html_url})`);
		}
		if (commit !== synced.commit) {
			const range = `compare/${synced.commit}...${commit}`;
			lines.push('', `[All changes](${url}/${range})`, '');
			// 404: the commit in synced.json is gone
			const compared = await api(`${UPSTREAM}/${range}`, { allow: [404] });
			if (!compared.files) lines.push('**GitHub cannot compare the two versions, so check all pages.**', '');
			files.push(...(compared.files ?? []).map((f) => f.filename));
		}
		if (files.length >= 300) lines.push('**GitHub lists 300 files at most, so the pages below may not be all.**', '');
	}
	if (knownIssuesChanged) {
		lines.push(`[KNOWN_ISSUES.md](${url}/commits/main/KNOWN_ISSUES.md) has changed.`, '');
		if (!files.includes('KNOWN_ISSUES.md')) files.push('KNOWN_ISSUES.md');
	}

	const pages = new Map();
	const unmatched = [];
	for (const file of files) {
		const hits = RULES.filter(([pattern]) => pattern.test(file)).flatMap(([, targets]) => targets);
		for (const page of hits) pages.set(page, (pages.get(page) ?? new Set()).add(file));
		if (!hits.length && READER_FACING.test(file) && !IGNORED.test(file)) unmatched.push(file);
	}
	if (pages.size) lines.push('## Pages to check', '');
	for (const [page, because] of [...pages].sort(([a], [b]) => a.localeCompare(b))) {
		lines.push(`- [ ] \`${page}\`: ${[...because].map((f) => `\`${clean(f)}\``).join(', ')}`);
	}
	if (unmatched.length) {
		lines.push('', '## Changed, but no page is known for it', '', ...unmatched.map((f) => `- \`${clean(f)}\``));
	}
	lines.push('', 'To update the pages, run `/sync-release` in Claude Code. This issue closes itself when `src/data/synced.json` is up to date on `main`.');
	return {
		inSync: false,
		title: newVersion
			? `Bring the pages up to Pi4000 ${latest}`
			: releaseChanged
				? `Check the changed release of Pi4000 ${latest}`
				: 'Check the changed KNOWN_ISSUES.md of Pi4000',
		// In the issue's text, to see later whether the original repo or synced.json has moved on.
		upstreamMarker: `<!-- upstream: ${latest} ${commit} ${uploaded} ${knownIssues} -->`,
		syncedMarker: `<!-- synced: ${synced.release} ${synced.commit} ${synced.uploaded} ${synced.knownIssues} -->`,
		text: lines.join('\n'),
	};
}

/** Keeps one open issue at most, and comments (which sends a mail) only when there is something new. */
async function updateIssue(report) {
	const repo = process.env.GITHUB_REPOSITORY;
	if (!repo || !token) throw new Error('--issue needs GITHUB_REPOSITORY and GITHUB_TOKEN');
	const [issue] = await api(`${repo}/issues?state=open&labels=${LABEL}`);
	if (report.inSync) {
		if (!issue) return;
		await api(`${repo}/issues/${issue.number}/comments`, { method: 'POST', body: { body: report.text } });
		await api(`${repo}/issues/${issue.number}`, { method: 'PATCH', body: { state: 'closed' } });
		console.log(`Closed issue ${issue.number}`);
		return;
	}
	const { title, upstreamMarker, syncedMarker } = report;
	const body = `${upstreamMarker}\n${syncedMarker}\n${report.text}`;
	if (!issue) {
		// 422: the label is already there
		await api(`${repo}/labels`, { method: 'POST', body: { name: LABEL, color: '0055aa' }, allow: [422] });
		const created = await api(`${repo}/issues`, { method: 'POST', body: { title, body, labels: [LABEL] } });
		console.log(`Opened issue ${created.number}`);
	} else if (!issue.body?.includes(upstreamMarker) || !issue.body.includes(syncedMarker)) {
		await api(`${repo}/issues/${issue.number}`, { method: 'PATCH', body: { title, body } });
		if (!issue.body?.includes(upstreamMarker)) {
			await api(`${repo}/issues/${issue.number}/comments`, { method: 'POST', body: { body: `There is more to check now: ${title}. The list above is up to date.` } });
		}
		console.log(`Updated issue ${issue.number}`);
	} else {
		console.log(`Issue ${issue.number} is already up to date`);
	}
}

const report = await makeReport();
console.log(report.title ? `# ${report.title}\n\n${report.text}` : report.text);
if (process.argv.includes('--issue')) await updateIssue(report);
