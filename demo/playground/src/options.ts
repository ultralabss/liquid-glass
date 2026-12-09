// Declarative schema of every public ULGlass option the playground exposes.
// It drives the controls, the URL hash and the code snippet, so the three can never disagree.
// Option names, values and ranges come from src/glass/ULGlass.tsx and README "ULGlass props".

export type Val = string | number | boolean | undefined;
export type Cfg = Record<string, Val>;

export type Ctl =
  | { kind: 'sel'; key: string; label: string; options: readonly string[]; hint?: string }
  | { kind: 'num'; key: string; label: string; min: number; max: number; step: number; def: number; unit?: string; hint?: string }
  | { kind: 'bool'; key: string; label: string; def: boolean; hint?: string }
  | { kind: 'color'; key: string; label: string; hint?: string };

export interface Group { id: string; title: string; open?: boolean; ctls: Ctl[] }

export const PRESETS = ['clear', 'dramatic', 'calm', 'frosted'] as const;
export const ACCENTS = ['ice', 'violet', 'emerald', 'amber', 'rose'] as const;

export const GROUPS: Group[] = [
  {
    id: 'look', title: 'Look', open: true, ctls: [
      { kind: 'sel', key: 'preset', label: 'preset', options: PRESETS, hint: 'Ready-made look. Explicit options below win over it.' },
      { kind: 'sel', key: 'appearance', label: 'appearance', options: ['liquid', 'frosted', 'solid'], hint: 'liquid lens, ordinary frosted glass, or no transparency.' },
      { kind: 'sel', key: 'tier', label: 'tier', options: ['sm', 'md', 'lg', 'xl'], hint: 'Material thickness: controls, cards, menus, sheets.' },
      { kind: 'sel', key: 'variant', label: 'variant', options: ['clear', 'chrome'], hint: 'chrome adds a silver / ice sheen.' },
      { kind: 'sel', key: 'backdrop', label: 'backdrop', options: ['dark', 'mid', 'light', 'auto'], hint: 'What is behind the glass. auto measures it and follows the background.' },
      { kind: 'sel', key: 'accent', label: 'accent', options: ACCENTS },
      { kind: 'sel', key: 'accentStrength', label: 'accentStrength', options: ['subtle', 'tinted', 'vivid'] },
    ],
  },
  {
    id: 'lens', title: 'Lens', open: true, ctls: [
      { kind: 'num', key: 'distortion', label: 'distortion', min: 0, max: 1, step: 0.01, def: 0.5, hint: 'One lever: 0 none, 0.5 designed, 1 double lens plus whole-surface warp.' },
      { kind: 'num', key: 'refraction', label: 'refraction', min: 0, max: 3, step: 0.05, def: 1, hint: 'Multiplier on the tier lens scale. 0 = no lens.' },
      { kind: 'num', key: 'interiorWarp', label: 'interiorWarp', min: 0, max: 1, step: 0.01, def: 0, hint: 'Wavy warp across the whole surface. Needs quality "full"; pair with blur 0.' },
      { kind: 'num', key: 'bezel', label: 'bezel', min: 0, max: 80, step: 1, def: 32, unit: 'px', hint: 'Width of the refracting edge.' },
      { kind: 'num', key: 'aberration', label: 'aberration', min: 0, max: 8, step: 0.1, def: 2, hint: 'Colour fringe on the lens edge.' },
      { kind: 'num', key: 'magnify', label: 'magnify', min: 0.8, max: 1.4, step: 0.01, def: 1, hint: 'Magnification inside the lens.' },
      { kind: 'num', key: 'scale', label: 'scale', min: 0, max: 200, step: 1, def: 60, hint: 'Absolute displacement scale (overrides the tier).' },
      { kind: 'sel', key: 'mode', label: 'mode', options: ['standard', 'polar', 'prominent'], hint: 'Lens profile.' },
      { kind: 'sel', key: 'quality', label: 'quality', options: ['auto', 'full', 'lite', 'flat'], hint: 'full skips the refraction budget (Chromium only). lite = blur only. flat = no backdrop-filter.' },
    ],
  },
  {
    id: 'surface', title: 'Surface', ctls: [
      { kind: 'num', key: 'clarity', label: 'clarity', min: 0, max: 1, step: 0.01, def: 0.5, hint: '1 clear, 0 tinted. Never touches the lens.' },
      { kind: 'num', key: 'frost', label: 'frost', min: 0, max: 1, step: 0.01, def: 0.3, hint: 'Backdrop blur, 1 = 32 px.' },
      { kind: 'num', key: 'blur', label: 'blur', min: 0, max: 48, step: 1, def: 12, unit: 'px', hint: 'Absolute blur override; wins over frost.' },
      { kind: 'num', key: 'tint', label: 'tint', min: 0, max: 1, step: 0.01, def: 0.3, hint: 'Body tint amount. 0 = pure distortion.' },
      { kind: 'color', key: 'tintColor', label: 'tintColor' },
      { kind: 'num', key: 'rim', label: 'rim', min: 0, max: 1, step: 0.01, def: 1, hint: 'Specular rim strength.' },
      { kind: 'num', key: 'glow', label: 'glow', min: 0, max: 1, step: 0.01, def: 1, hint: 'Accent glow strength.' },
      { kind: 'sel', key: 'shadow', label: 'shadow', options: ['none', 'soft', 'deep'] },
      { kind: 'sel', key: 'material', label: 'material', options: ['glass', 'flat'], hint: 'flat = the reduced-transparency fallback.' },
    ],
  },
  {
    id: 'shape', title: 'Shape', ctls: [
      { kind: 'num', key: 'radius', label: 'radius', min: 0, max: 120, step: 1, def: 28, unit: 'px' },
      { kind: 'num', key: 'padding', label: 'padding', min: 0, max: 64, step: 1, def: 0, unit: 'px' },
    ],
  },
  {
    id: 'light', title: 'Light and touch', ctls: [
      { kind: 'bool', key: 'light', label: 'light', def: true, hint: 'Pointer light + rim rotation.' },
      { kind: 'num', key: 'pointerLight', label: 'pointerLight', min: 0, max: 2, step: 0.05, def: 1, hint: '0 off, 1 designed, above 1 brighter.' },
      { kind: 'num', key: 'proximity', label: 'proximity', min: 1, max: 400, step: 1, def: 140, unit: 'px', hint: 'How far the pointer still lights the surface.' },
      { kind: 'bool', key: 'interactive', label: 'interactive', def: false, hint: 'Elastic control: hover pull, press stretch.' },
      { kind: 'num', key: 'elasticity', label: 'elasticity', min: 0, max: 2, step: 0.05, def: 1, hint: 'Only with interactive.' },
      { kind: 'bool', key: 'pressable', label: 'pressable', def: false, hint: 'Press scale + flare.' },
      { kind: 'bool', key: 'debug', label: 'debug', def: false, hint: 'Paints the displacement map.' },
    ],
  },
];

export const ALL_CTLS: Ctl[] = GROUPS.flatMap((g) => g.ctls);

/** Page backgrounds (not part of the package). */
export const BACKGROUNDS = [
  { id: 'mesh-dark', label: 'Mesh dark', tone: 'dark' },
  { id: 'mesh-light', label: 'Mesh light', tone: 'light' },
  { id: 'dunes', label: 'Dunes', tone: 'dark' },
  { id: 'rings', label: 'Rings', tone: 'dark' },
  { id: 'text-dark', label: 'Text dark', tone: 'dark' },
  { id: 'text-light', label: 'Text light', tone: 'light' },
] as const;
export type BgId = (typeof BACKGROUNDS)[number]['id'];

export interface Playground { cfg: Cfg; bg: BgId; code: 'react' | 'cdn' }
export const DEFAULT_PG: Playground = { cfg: {}, bg: 'mesh-dark', code: 'react' };

/** Controls whose value equals the library default are not "set" and never reach the snippet or the hash. */
export const isSet = (c: Ctl, v: Val): boolean => v !== undefined && !(c.kind === 'bool' && v === c.def);

// ---- URL hash ---------------------------------------------------------------------------------------------------

export function toHash(pg: Playground): string {
  const p = new URLSearchParams();
  if (pg.bg !== DEFAULT_PG.bg) p.set('bg', pg.bg);
  if (pg.code !== DEFAULT_PG.code) p.set('code', pg.code);
  for (const c of ALL_CTLS) {
    const v = pg.cfg[c.key];
    if (!isSet(c, v)) continue;
    p.set(c.key, c.kind === 'bool' ? (v ? '1' : '0') : String(v));
  }
  return p.toString();
}

export function fromHash(hash: string): Playground {
  const p = new URLSearchParams(hash.replace(/^#/, ''));
  const pg: Playground = { cfg: {}, bg: DEFAULT_PG.bg, code: DEFAULT_PG.code };
  const bg = p.get('bg');
  if (BACKGROUNDS.some((b) => b.id === bg)) pg.bg = bg as BgId;
  if (p.get('code') === 'cdn') pg.code = 'cdn';
  for (const c of ALL_CTLS) {
    const raw = p.get(c.key);
    if (raw === null) continue;
    if (c.kind === 'sel') { if (c.options.includes(raw)) pg.cfg[c.key] = raw; }
    else if (c.kind === 'bool') pg.cfg[c.key] = raw === '1';
    else if (c.kind === 'color') { if (/^#[0-9a-f]{6}$/i.test(raw)) pg.cfg[c.key] = raw; }
    else {
      const n = Number(raw);
      if (Number.isFinite(n)) pg.cfg[c.key] = Math.min(c.max, Math.max(c.min, n));
    }
  }
  return pg;
}

// ---- props + snippet --------------------------------------------------------------------------------------------

/** Props actually passed to <ULGlass>: only what the user changed. */
export function toProps(cfg: Cfg): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  for (const c of ALL_CTLS) { const v = cfg[c.key]; if (v !== undefined && isSet(c, v)) out[c.key] = v as string | number | boolean; }
  return out;
}

const content = 'Hello, glass';

export function reactSnippet(cfg: Cfg): string {
  const props = Object.entries(toProps(cfg));
  const attrs = props.map(([k, v]) => (typeof v === 'string' ? `${k}="${v}"` : v === true ? k : `${k}={${v}}`));
  const open = attrs.length <= 2 ? `<ULGlass${attrs.length ? ' ' + attrs.join(' ') : ''}>` : `<ULGlass\n${attrs.map((a) => '  ' + a).join('\n')}\n>`;
  return [
    "import '@ultralabs/glass/tokens.css';",
    "import '@ultralabs/glass/dist/ul-glass.css';",
    "import { ULGlass } from '@ultralabs/glass';",
    '',
    'export function Card() {',
    '  return (',
    ...(open + `\n  ${content}\n</ULGlass>`).split('\n').map((l) => '    ' + l),
    '  );',
    '}',
    '',
    '// Put it over a detailed background (image, gradient, type): glass over a flat colour has nothing to refract.',
  ].join('\n');
}

export function cdnSnippet(cfg: Cfg): string {
  const props = Object.entries(toProps(cfg));
  const obj = props.length
    ? '{ ' + props.map(([k, v]) => `${k}: ${typeof v === 'string' ? `'${v}'` : v}`).join(', ') + ' }'
    : 'null';
  return [
    '<link rel="stylesheet" href="https://unpkg.com/@ultralabs/glass/tokens/tokens.css" />',
    '<!-- window.React and window.ReactDOM must exist first (React 19 ships no UMD build: use your own global bundle) -->',
    '<script src="https://unpkg.com/@ultralabs/glass/dist/ul-glass.min.js"></script> <!-- window.UL, injects its CSS -->',
    '<div id="root"></div>',
    '<script>',
    '  const { ULGlass } = window.UL;',
    '  ReactDOM.createRoot(document.getElementById("root")).render(',
    `    React.createElement(ULGlass, ${obj}, '${content}')`,
    '  );',
    '</script>',
  ].join('\n');
}
