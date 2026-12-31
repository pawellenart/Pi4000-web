# Pi4000 website

Static site (Astro + Starlight) for Pi4000, a bare-metal Amiga 4000 for the Raspberry Pi. Vercel builds it from `main`
and serves it at https://pi4000.com.

@AGENTS.md

## Commands

- `pnpm dev`: local server; `pnpm build`: build into `dist/`; `pnpm preview`: show the build
- `pnpm check:links`: check internal links and anchors in `dist/` (build first)
- `pnpm check:upstream`: compare the pages with the latest Pi4000 release

## Staging

- The branch `staging` is shown at https://staging.pi4000.com, for looking at changes before they go live. It is a Vercel preview:
  the free plan has no custom environments.
- Push changes to `staging` first. When they are fine, bring them to `main` with `git merge --ff-only staging` and push.
  Start new work from `main`, so that `staging` never lacks what is live.
- `vercel.json` keeps the staging address out of search engines, because Vercel does not do so for an address of your own.

## Source of truth

- The Pi4000 checkout next to this folder (`../Pi4000`): README, `docs/`, `KNOWN_ISSUES.md`, `releases/`.
- Docs can be outdated. Code (`../Pi4000/machine/arm`) and proof from tests come first: test results and logs in
  `docs/PI500-ISSUE-TESTS.md`, and users' reports in the GitHub issues. A PC bench test is not proof for a real Pi.
- Without such proof, write "not tested yet".
- That checkout is a fork and can be ahead of the release. Describe what the latest release at
  `simplemusic-repo/Pi4000` does, and mark anything newer as "not released yet".
- Check what a release holds against its tag, not the fork's changelog: the fork can list its own changes under a version
  that was released without them.

## Keeping up with Pi4000

- `src/data/synced.json` says which release (its tag, commit and upload time) and which `KNOWN_ISSUES.md` the pages were
  checked against. Change it only after checking the pages.
- `.github/workflows/upstream-check.yml` compares it with the original repo every 6 hours and opens an issue
  (`upstream-sync`) with the pages to check.
- To update the pages, use the `sync-release` skill.

## Content rules

- Readers are Amiga fans, not developers. Plain, short English; say what to press and what then happens.
- Never promise more than has been tested. Keep "beta", "experimental" and "not tested yet".
- Link to `releases/latest` instead of typing a current version number. "Since v1.47" is fine.
- Developer notes stay on GitHub: link to them.
- Never add Kickstart ROMs, Workbench files, games, or links to unlicensed copies.
- This is a community site; do not call it official unless the project's owner agrees.
- The only support link is the one from the README, https://ko-fi.com/benticker. It goes to Pi4000's developer, and the pages say so.
  Never collect money for this website: Vercel's free plan is for personal or non-commercial use only.
- Keep the credits page in step with the README's "Origins, thanks and licences".

## Look

Colours come from the Pi4000 menu (blue, white, orange) on night blue. They are set in `src/styles/custom.css`.
Jersey 15 is only for the landing page's headings, in the sizes of `--heading` and `--heading-big`: others are not sharp.
Archivo is for text.
`Pi4000 Menu` is the menu's own 8x8 font, for keys, menu paths and small labels; it is sharp at 16 and 32 px only. Its letters
with accents are in a second file, `pi4000-menu-accents.ttf`.

- `src/assets/logo.svg` is the Pi4000 logo, for the header and the label of the disk on the start page. Any size is fine, but
  never change its shapes, colours or proportions (8 to 3). On the disk it is drawn in the same big pixels as the disk.
- Never show the red and white checkered ball ("boing ball"): it is a registered trademark. The site's own sign is a blue
  floppy disk, on the start page (`src/components/Hero.astro`) and as the tab icon (`public/favicon.svg`).
  YouTube's picture of the trailer shows the ball, so `src/components/home/Trailer.astro` has its own and loads YouTube only after a click.
- `public/social-preview.png` is the picture for shared links (1200x630). It holds the headline, the address, the Pi
  models and the logo as pixels: redraw it when one of them changes.
- `src/data/menu.ts`: every row of the F11 menu, for "Try the menu" on the start page. Compare it with the menu code of
  each new release and set `menuVersion`.
- `src/data/models.ts`: what works on which Pi, for the start page and "Supported models".
- In the pages, bold text such as `**F11 → WLAN**` or `**Ctrl**` becomes a menu path or a key (`src/plugins/menu-paths.js`).
- The menu pictures (`src/assets/menu-*.png`, `help-keys.png`, `welcome.png`) are drawn on a PC by the release's own menu
  code, with example values. They are not photos of a Pi and prove nothing about one.
