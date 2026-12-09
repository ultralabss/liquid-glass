import * as React from 'react';
import type { BgId } from './options.ts';

// All artwork is generated here (CSS + inline SVG + original text). Nothing is a third-party image.

const Dunes = () => (
  <svg className="bg__fill" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="d-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1b1446" /><stop offset=".45" stopColor="#7a2f6e" /><stop offset=".75" stopColor="#f08a5d" /><stop offset="1" stopColor="#ffd8a0" />
      </linearGradient>
      <radialGradient id="d-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff4d6" /><stop offset=".55" stopColor="#ffc27a" /><stop offset="1" stopColor="#ffc27a" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#d-sky)" />
    {Array.from({ length: 46 }, (_, i) => <circle key={i} cx={(i * 263) % 1200} cy={(i * 97) % 330} r={(i % 3) * 0.6 + 0.8} fill="#fff" opacity={0.35 + (i % 4) * 0.15} />)}
    <circle cx="820" cy="470" r="190" fill="url(#d-sun)" />
    <circle cx="820" cy="470" r="70" fill="#fff0cf" />
    <path d="M0 560 C180 500 320 540 500 520 S860 470 1200 540 V800 H0Z" fill="#c2587a" />
    <path d="M0 620 C220 560 380 640 600 600 S980 540 1200 610 V800 H0Z" fill="#7d2f69" />
    <path d="M0 700 C200 650 420 720 640 690 S1020 640 1200 700 V800 H0Z" fill="#3f1b57" />
    <path d="M0 770 C260 730 520 790 760 760 S1060 730 1200 765 V800 H0Z" fill="#1a0f33" />
  </svg>
);

const Rings = () => (
  <svg className="bg__fill" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="r-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#06121c" /><stop offset="1" stopColor="#0d2a3a" /></linearGradient>
      <pattern id="r-stripes" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><rect width="7" height="14" fill="#5ee0c8" opacity=".18" /></pattern>
    </defs>
    <rect width="1200" height="800" fill="url(#r-bg)" />
    <rect x="620" y="-40" width="640" height="880" fill="url(#r-stripes)" />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx="430" cy="400" r={40 + i * 34} fill="none" stroke={i % 3 === 0 ? '#ffd166' : '#5ee0c8'} strokeWidth={i % 3 === 0 ? 5 : 2} opacity={0.9 - i * 0.04} />)}
    {Array.from({ length: 9 }, (_, i) => <circle key={`d${i}`} cx={760 + (i % 3) * 120} cy={180 + Math.floor(i / 3) * 150} r="42" fill={['#ff6b9a', '#ffd166', '#5ee0c8'][i % 3]} opacity=".85" />)}
    <path d="M0 680h1200" stroke="#fff" strokeOpacity=".25" strokeWidth="2" strokeDasharray="4 12" />
  </svg>
);

const TEXT: [string, string][] = [
  ['Why a lens, not a blur', 'A blur only hides what is behind a surface. A lens bends it. Near the edge of a thick piece of glass the picture curves, shifts and splits into faint colour fringes, and that is what tells your eye the surface is a real object with weight and thickness.'],
  ['Edges carry the information', 'The centre of a pane can stay calm. The bezel does the work: it refracts the letters that sit just behind it, catches a thin specular rim, and lets the page behind show through without losing the hierarchy in front.'],
  ['Contrast first', 'Text on glass is only readable if the glass knows what is behind it. Declare the backdrop as dark, mid or light, or let it measure the page and follow scrolling, theme changes and resizes on its own.'],
  ['Motion has a job', 'Surfaces grow into place instead of fading. Controls give a little under the pointer and settle back. When the system asks for reduced motion, the movement goes and the material stays.'],
  ['Budgets are real', 'Every refracting surface costs a backdrop filter. A governor grants the full lens inside a pixel budget and quietly steps the rest down to blur, then to flat, so a busy screen stays smooth.'],
  ['Try it on type', 'Drag the pane over this column. Raise interiorWarp until the lines wave, lower it again, switch between liquid, frosted and solid, and watch which words stay legible. That is the whole test.'],
];

const rotate = (p: string) => { const s = p.match(/[^.]+\./g)?.map((x) => x.trim()) ?? [p]; return [...s.slice(1), s[0]].join(' '); };

const TextPage = ({ tone }: { tone: 'dark' | 'light' }) => (
  <div className={`bg__text bg__text--${tone}`} aria-hidden="true">
    <div className="bg__cols">
      {TEXT.concat(TEXT).map(([h, p], i) => (
        <section key={i}><h3>{h}</h3><p>{p}</p><p>{rotate(p)}</p></section>
      ))}
    </div>
  </div>
);

function layer(id: BgId): React.ReactNode {
  switch (id) {
    case 'mesh-dark': return <div className="bg__mesh bg__mesh--dark" aria-hidden="true"><i /><i /><i /><i /></div>;
    case 'mesh-light': return <div className="bg__mesh bg__mesh--light" aria-hidden="true"><i /><i /><i /><i /></div>;
    case 'dunes': return <Dunes />;
    case 'rings': return <Rings />;
    case 'text-dark': return <TextPage tone="dark" />;
    case 'text-light': return <TextPage tone="light" />;
  }
}

/** Crossfades between backgrounds: the previous one stays underneath until the new one has faded in. */
export function Background({ id }: { id: BgId }) {
  const [prev, setPrev] = React.useState<BgId | null>(null);
  const cur = React.useRef(id);
  React.useEffect(() => {
    if (cur.current === id) return;
    setPrev(cur.current);
    cur.current = id;
    const t = window.setTimeout(() => setPrev(null), 420);
    return () => window.clearTimeout(t);
  }, [id]);
  return (
    <div className="bg" data-bg={id}>
      {prev && <div className="bg__layer" key={`p-${prev}`}>{layer(prev)}</div>}
      <div className="bg__layer bg__layer--in" key={id}>{layer(id)}</div>
    </div>
  );
}
