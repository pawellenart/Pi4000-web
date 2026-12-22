# Pi4000 website

Static site (Astro + Starlight) for Pi4000, a bare-metal Amiga 4000 for the Raspberry Pi. Vercel builds it from `main`.

@AGENTS.md

## Commands

- `pnpm dev`: local server; `pnpm build`: build into `dist/`; `pnpm preview`: show the build
- `pnpm check:links`: check internal links and anchors in `dist/` (build first)

## Source of truth

- The Pi4000 checkout next to this folder (`../Pi4000`): README, `docs/`, `KNOWN_ISSUES.md`, `releases/`.
- Docs can be outdated. Code (`../Pi4000/machine/arm`) and proof from tests come first: test results and logs in
  `docs/PI500-ISSUE-TESTS.md`, and users' reports in the GitHub issues. A PC bench test is not proof for a real Pi.
- Without such proof, write "not tested yet".
- That checkout is a fork and can be ahead of the release. Describe what the latest release at
  `simplemusic-repo/Pi4000` does, and mark anything newer as "not released yet".
- Check what a release holds against its tag, not the fork's changelog: the fork can list its own changes under a version
  that was released without them.

## Content rules

- Readers are Amiga fans, not developers. Plain, short English; say what to press and what then happens.
- Never promise more than has been tested. Keep "beta", "experimental" and "not tested yet".
- Link to `releases/latest` instead of typing a current version number. "Since v1.47" is fine.
- Developer notes stay on GitHub: link to them.
- Never add Kickstart ROMs, Workbench files, games, or links to unlicensed copies.
- This is a community site; do not call it official unless the project's owner agrees.
- No donation buttons: Vercel's free plan is for personal or non-commercial use only.
- Keep the credits page in step with the README's "Origins, thanks and licences".

## Look

Colours come from the Pi4000 menu (blue, white, orange) and the start picture's red ball. They are set in
`src/styles/custom.css`. Pixelify Sans is only for the site title and the landing page's headings.
