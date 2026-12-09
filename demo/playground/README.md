# @ultralabs/glass playground

Interactive, shareable playground for every public `ULGlass` option: presets, `appearance`, `interiorWarp`, `distortion`, `backdrop` (including `auto`), accent, tier, lens, surface and light controls.

```bash
npm run dev:playground     # from the repo root: installs demo/playground deps, starts Vite
npm run build:playground   # tsc --noEmit + vite build -> demo/playground/dist
```

It imports the package from the repo source (`../../src/index.ts`, alias `@ultralabs/glass`, tokens from `tokens/tokens.css`), so it always shows the current code, not the published build. React is pinned to this app's copy.

- **Controls**: a control left untouched is not passed (the library or tier default applies); the x button or re-clicking a choice resets it. Slider start positions for untouched options are approximate display values, not the token defaults.
- **Backgrounds**: mesh (dark / light), dunes, rings, text page (dark / light). All generated here with CSS and inline SVG.
- **Preview**: drag the panes (or use arrow keys, Shift for bigger steps); double-click resets. The pill and circle reuse your options with `tier="sm"`, `interactive` and `pressable` on unless you set them.
- **Code**: React snippet and a no-bundler (`window.UL`) snippet, both listing only the options you changed. The preview adds demo content and padding that the snippet leaves out.
- **Share**: the state lives in the URL hash (`#preset=dramatic&backdrop=auto&bg=dunes`), updated in place. "Copy link" copies it.
- **Motion**: `prefers-reduced-motion` stops the mesh drift, the crossfade and the UI transitions, and the panes appear without materializing.
- **Mobile**: the stage fills the screen and the controls are a bottom sheet.

Refraction renders in Chromium only; other engines fall back to blur and the page says so.
