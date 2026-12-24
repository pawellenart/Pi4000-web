# Pi4000 website

[pi4000.com](https://pi4000.com), the community website for [Pi4000](https://github.com/simplemusic-repo/Pi4000), a standalone Amiga on the
Raspberry Pi. Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build).

```sh
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # into dist/
pnpm check:links  # after a build
pnpm check:upstream  # is there a newer Pi4000 release?
```

`main` is live at pi4000.com. The branch `staging` is for looking at changes first, at staging.pi4000.com.

Pages are in `src/content/docs`, the menu is in `astro.config.mjs`. Rules for the content: [CLAUDE.md](CLAUDE.md).
