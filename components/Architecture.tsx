'use client';
import { useState } from 'react';
import type { Project } from '@/data/projects';
import { Minus, Plus } from 'lucide-react';
export function Architecture({ steps }: { steps: Project['architecture'] }) {
  const [open, select] = useState<number | null>(0);
  return (
    <div className="architecture">
      {steps.map(([name, body], i) => (
        <div className="step" key={name}>
          <h3>
            <button
              aria-expanded={open === i}
              aria-controls={'step-' + i}
              onClick={() => select(i === open ? null : i)}
            >
              {name}
              {open === i ? <Minus size={18} /> : <Plus size={18} />}
            </button>
          </h3>
          <p hidden={open !== i} id={'step-' + i}>
            {body}
          </p>
        </div>
      ))}
      <noscript>
        {steps.slice(1).map(([label, description]) => (
          <p key={label}>
            {label} — {description}
          </p>
        ))}
      </noscript>
    </div>
  );
}
