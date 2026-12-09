import * as React from 'react';
import { ULGlass, supportsRefraction, useReducedMotion, type ULGlassProps } from '@ultralabs/glass';
import { BACKGROUNDS, DEFAULT_PG, cdnSnippet, fromHash, reactSnippet, toHash, toProps, type Cfg, type Playground, type Val } from './options.ts';
import { Background } from './backgrounds.tsx';
import { Controls } from './Controls.tsx';

/** Drag with the pointer or nudge with the arrow keys; double-click resets. Moves via transform on a wrapper, never on an ancestor of the glass sampling path. */
function Draggable({ className, label, children }: { className: string; label: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const pos = React.useRef({ x: 0, y: 0 });
  const drag = React.useRef<{ id: number; sx: number; sy: number; ox: number; oy: number } | null>(null);
  const apply = () => { if (ref.current) ref.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`; };
  return (
    <div
      ref={ref}
      className={`drag ${className}`}
      tabIndex={0}
      role="group"
      aria-label={`${label}. Drag or use arrow keys to move, double-click to reset.`}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest('a,input,select,textarea')) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: pos.current.x, oy: pos.current.y };
        e.currentTarget.dataset.dragging = '';
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d || d.id !== e.pointerId) return;
        pos.current = { x: d.ox + e.clientX - d.sx, y: d.oy + e.clientY - d.sy };
        apply();
      }}
      onPointerUp={(e) => { drag.current = null; delete e.currentTarget.dataset.dragging; }}
      onPointerCancel={(e) => { drag.current = null; delete e.currentTarget.dataset.dragging; }}
      onDoubleClick={() => { pos.current = { x: 0, y: 0 }; apply(); }}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 48 : 12;
        const m: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
        const d = m[e.key];
        if (!d) return;
        e.preventDefault();
        pos.current = { x: pos.current.x + d[0], y: pos.current.y + d[1] };
        apply();
      }}
    >
      {children}
    </div>
  );
}

function useHashState(): [Playground, (u: (p: Playground) => Playground) => void] {
  const [pg, setPg] = React.useState<Playground>(() => fromHash(window.location.hash));
  React.useEffect(() => {
    const h = toHash(pg);
    const url = h ? `#${h}` : window.location.pathname + window.location.search;
    if (window.location.hash.replace(/^#/, '') !== h) window.history.replaceState(null, '', url);
  }, [pg]);
  React.useEffect(() => {
    const on = () => setPg(fromHash(window.location.hash));
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return [pg, setPg];
}

function CopyButton({ text, label }: { text: string | (() => string); label: string }) {
  const [done, setDone] = React.useState(false);
  const t = React.useRef(0);
  const str = () => (typeof text === 'function' ? text() : text);
  const copy = async () => {
    try { await navigator.clipboard.writeText(str()); }
    catch {
      const ta = document.createElement('textarea'); ta.value = str(); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    setDone(true);
    window.clearTimeout(t.current);
    t.current = window.setTimeout(() => setDone(false), 1600);
  };
  return (
    <button type="button" className="btn" onClick={copy} data-done={done || undefined}>
      <span className="btn__swap" aria-live="polite">
        <span className="btn__a">{label}</span><span className="btn__b" aria-hidden={!done}>Copied</span>
      </span>
    </button>
  );
}

export function App() {
  const [pg, setPg] = useHashState();
  const reduced = useReducedMotion();
  const [shown, setShown] = React.useState(false);
  const [sheet, setSheet] = React.useState(false);
  const refracts = React.useMemo(() => supportsRefraction(), []);

  // The surfaces materialize on first load (a one-time moment), unless motion is reduced.
  React.useEffect(() => { const t = window.setTimeout(() => setShown(true), reduced ? 0 : 140); return () => window.clearTimeout(t); }, [reduced]);

  const set = React.useCallback((key: string, v: Val) => setPg((p) => ({ ...p, cfg: { ...p.cfg, [key]: v } })), [setPg]);
  const props = toProps(pg.cfg) as Partial<ULGlassProps>;
  const bg = BACKGROUNDS.find((b) => b.id === pg.bg)!;
  const code = pg.code === 'react' ? reactSnippet(pg.cfg) : cdnSnippet(pg.cfg);
  const padded = props.padding === undefined;
  const cfg: Cfg = pg.cfg;

  const pill = { ...props, tier: props.tier ?? 'sm', radius: props.radius ?? 999, interactive: cfg.interactive ?? true, pressable: cfg.pressable ?? true } as ULGlassProps;

  return (
    <div className="app" data-tone={bg.tone}>
      <main className="stage" aria-label="Preview">
        <Background id={pg.bg} />
        <Draggable className="drag--panel" label="Glass panel">
          <ULGlass {...(props as ULGlassProps)} visible={shown} className="pg-panel">
            <div className={padded ? 'pg-panel__in' : undefined}>
              <p className="pg-eyebrow">@ultralabs/glass</p>
              <h1>Hello, glass</h1>
              <p>Drag this pane over the background. The lens bends whatever sits behind its edge, so busy type and sharp lines show it best.</p>
              <p className="pg-meta">Double-click to put it back.</p>
            </div>
          </ULGlass>
        </Draggable>
        <Draggable className="drag--pill" label="Glass button">
          <ULGlass {...pill} as="button" type="button" visible={shown} className="pg-pill"><span className="pg-pill__in">Get started</span></ULGlass>
        </Draggable>
        <Draggable className="drag--dot" label="Glass circle">
          <ULGlass {...pill} as="button" type="button" radius={999} visible={shown} className="pg-dot" aria-label="Glass circle">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3l2.4 6.1L21 10l-5 4.2L17.6 21 12 17.4 6.4 21 8 14.2 3 10l6.6-.9z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
          </ULGlass>
        </Draggable>
        {bg.tone === 'light' && props.backdrop === undefined && <p className="note note--tip" role="status">Light background: set backdrop to auto or light so the text on the glass stays readable.</p>}
        {!refracts && <p className="note" role="status">This browser (or a reduced-transparency setting) cannot refract, so glass falls back to blur. Open it in Chrome or Edge for the full lens.</p>}
      </main>

      <aside className="panel" data-open={sheet} aria-label="Controls">
        <header className="panel__top">
          <div>
            <h1 className="panel__title">Glass playground</h1>
            <p className="panel__sub">Tune every option, copy the code, share the link.</p>
          </div>
          <button type="button" className="sheet-toggle" aria-expanded={sheet} onClick={() => setSheet(!sheet)}>{sheet ? 'Hide controls' : 'Controls'}</button>
        </header>

        <div className="panel__scroll">
          <div className="bgs" role="group" aria-label="Background">
            {BACKGROUNDS.map((b) => (
              <button key={b.id} type="button" className="bgs__b" data-bg={b.id} aria-pressed={pg.bg === b.id} onClick={() => setPg((p) => ({ ...p, bg: b.id }))}>
                <i aria-hidden="true" /><span>{b.label}</span>
              </button>
            ))}
          </div>

          <Controls cfg={cfg} set={set} />

          <section className="code" aria-label="Code">
            <div className="code__bar">
              <div className="tabs" role="tablist" aria-label="Snippet format">
                <button type="button" role="tab" aria-selected={pg.code === 'react'} onClick={() => setPg((p) => ({ ...p, code: 'react' }))}>React</button>
                <button type="button" role="tab" aria-selected={pg.code === 'cdn'} onClick={() => setPg((p) => ({ ...p, code: 'cdn' }))}>No bundler</button>
              </div>
              <CopyButton text={code} label="Copy code" />
            </div>
            <pre className="code__pre" tabIndex={0}><code>{code}</code></pre>
          </section>
        </div>

        <footer className="panel__foot">
          <CopyButton text={() => window.location.href} label="Copy link" />
          <button type="button" className="btn btn--ghost" onClick={() => setPg(() => ({ ...DEFAULT_PG, bg: pg.bg, code: pg.code }))}>Reset</button>
        </footer>
      </aside>
    </div>
  );
}
