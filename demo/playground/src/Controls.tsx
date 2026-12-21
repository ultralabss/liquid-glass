import * as React from 'react';
import { GROUPS, type Cfg, type Ctl, type Group, type Val, isSet } from './options.ts';

type Set = (key: string, v: Val) => void;

function Row({ c, set, v, children, readout }: { c: Ctl; set: Set; v: Val; children: React.ReactNode; readout?: React.ReactNode }) {
  const on = isSet(c, v) || (c.kind === 'bool' && v !== undefined);
  return (
    <div className="ctl" data-set={on || undefined}>
      <div className="ctl__head">
        <label className="ctl__name" title={c.hint}>{c.label}</label>
        <span className="ctl__val">{readout}</span>
        <button type="button" className="ctl__reset" onClick={() => set(c.key, undefined)} disabled={!on} aria-label={`Reset ${c.label}`} title="Back to default">
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
      {children}
      {c.hint && <p className="ctl__hint">{c.hint}</p>}
    </div>
  );
}

function Control({ c, cfg, set }: { c: Ctl; cfg: Cfg; set: Set }) {
  const v = cfg[c.key];
  const id = `c-${c.key}`;
  if (c.kind === 'num') {
    const shown = typeof v === 'number' ? v : c.def;
    return (
      <Row c={c} set={set} v={v} readout={typeof v === 'number' ? `${+v.toFixed(2)}${c.unit ?? ''}` : 'default'}>
        <input id={id} className="range" type="range" min={c.min} max={c.max} step={c.step} value={shown}
          style={{ '--p': `${((shown - c.min) / (c.max - c.min)) * 100}%` } as React.CSSProperties}
          onChange={(e) => set(c.key, Number(e.target.value))} aria-label={c.label} />
      </Row>
    );
  }
  if (c.kind === 'sel') {
    return (
      <Row c={c} set={set} v={v} readout={typeof v === 'string' ? '' : 'inherit'}>
        <div className="seg" role="group" aria-label={c.label}>
          {c.options.map((o) => (
            <button key={o} type="button" className="seg__b" aria-pressed={v === o} onClick={() => set(c.key, v === o ? undefined : o)}>{o}</button>
          ))}
        </div>
      </Row>
    );
  }
  if (c.kind === 'bool') {
    const on = typeof v === 'boolean' ? v : c.def;
    return (
      <Row c={c} set={set} v={v} readout={on ? 'on' : 'off'}>
        <button id={id} type="button" role="switch" aria-checked={on} aria-label={c.label} className="switch" onClick={() => set(c.key, !on)}><i /></button>
      </Row>
    );
  }
  return (
    <Row c={c} set={set} v={v} readout={typeof v === 'string' ? v : 'derived from accent'}>
      <input id={id} className="color" type="color" value={typeof v === 'string' ? v : '#7c5cff'} onChange={(e) => set(c.key, e.target.value)} aria-label={c.label} />
    </Row>
  );
}

function GroupBox({ g, cfg, set }: { g: Group; cfg: Cfg; set: Set }) {
  const [open, setOpen] = React.useState(!!g.open);
  const used = g.ctls.filter((c) => isSet(c, cfg[c.key])).length;
  const bodyId = `g-${g.id}`;
  return (
    <section className="grp" data-open={open}>
      <h2 className="grp__h">
        <button type="button" aria-expanded={open} aria-controls={bodyId} onClick={() => setOpen(!open)}>
          <span>{g.title}</span>
          {used > 0 && <em>{used}</em>}
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </h2>
      {/* animated height: grid rows 0fr -> 1fr, so the group can hold any content */}
      <div className="grp__wrap" id={bodyId} role="region" aria-label={g.title} inert={!open}>
        <div className="grp__inner">{g.ctls.map((c) => <Control key={c.key} c={c} cfg={cfg} set={set} />)}</div>
      </div>
    </section>
  );
}

export function Controls({ cfg, set }: { cfg: Cfg; set: Set }) {
  return <>{GROUPS.map((g) => <GroupBox key={g.id} g={g} cfg={cfg} set={set} />)}</>;
}
