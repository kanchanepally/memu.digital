'use client';

// Front page, "Own the context. Rent the model.": pick who does the thinking.
// The context on the other side of that picture never changes when this does.

import { useState } from 'react';

type ModelKey = 'claude' | 'gemini' | 'box';

const MODELS: { key: ModelKey; name: string; note: string }[] = [
  { key: 'claude', name: 'Claude', note: 'A frontier model, paid by the question. It is sent code names, never yours.' },
  { key: 'gemini', name: 'Gemini', note: 'A different maker, the same Memu. Switching moves nothing, because your context never lived inside a model.' },
  { key: 'box', name: 'A model on your own box', note: 'A smaller model in your own house. Nothing leaves at all. It is slower and plainer, and Memu says so.' },
];

export function ModelSwitch() {
  const [picked, setPicked] = useState<ModelKey>('claude');
  const note = MODELS.find(m => m.key === picked)?.note;

  return (
    <>
      <div className="hp-picks" role="group" aria-label="Who does the thinking">
        {MODELS.map(m => (
          <button
            key={m.key}
            type="button"
            className="hp-pill"
            aria-pressed={m.key === picked}
            onClick={() => setPicked(m.key)}
          >
            {m.name}
          </button>
        ))}
      </div>
      <p className="hp-note" aria-live="polite">{note}</p>
    </>
  );
}
