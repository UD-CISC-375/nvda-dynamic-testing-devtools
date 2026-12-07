import { useState } from 'react';

const SECTIONS = [
  { q: 'What is NVDA?', a: 'NVDA (NonVisual Desktop Access) is a free, open-source screen reader for Windows.' },
  { q: 'Which browsers does NVDA support?', a: 'NVDA works with Chrome, Edge and Firefox.' },
  { q: 'How do I stop speech?', a: 'Press the Control key to silence NVDA immediately.' },
];

function useOpenSet() {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  return { open, toggle };
}

export function Accordion() {
  const { open, toggle } = useOpenSet();
  return (
    <div className="accordion">
      {SECTIONS.map((s, i) => (
        <div key={s.q} className="accordion-item">
          <div
            className="accordion-header"
            data-testid={i === 0 ? 'trigger' : `accordion-header-${i + 1}`}
            onClick={() => toggle(i)}
          >
            {s.q}
          </div>
          <div
            className="accordion-panel"
            data-testid={`accordion-panel-${i + 1}`}
            style={{ display: open.has(i) ? 'block' : 'none' }}
          >
            <p>{s.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
