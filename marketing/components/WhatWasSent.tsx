'use client';

// Front page, "The AI gets the facts, not the names.": the same three lines as the AI saw them
// (codes) and as you see them (the real words). The family is made up.

import { useState } from 'react';

// One line is a list of pieces. A plain piece is a string; a coded piece is [code, real word].
type Piece = string | [code: string, real: string];

const SENT: { line: Piece[]; from: string }[] = [
  { line: [['Adult-1', 'Dad'], '’s kidney filtering is 49. The last result was 59.'], from: 'From Dad’s care' },
  { line: [['Child-1', 'Tara'], ' has a school trip. The coach leaves ', ['Detail-2', 'Hillside Primary'], ' at 8.15.'], from: 'From Home' },
  { line: [['Adult-4', 'Dad'], ' is coming to stay in June.'], from: 'From Home. The same person has a different code in each world.' },
];

export function WhatWasSent() {
  const [asAi, setAsAi] = useState(true);

  return (
    <>
      <div className="hp-picks" role="group" aria-label="Whose eyes">
        <button type="button" className="hp-pill" aria-pressed={asAi} onClick={() => setAsAi(true)}>The AI saw</button>
        <button type="button" className="hp-pill" aria-pressed={!asAi} onClick={() => setAsAi(false)}>You see</button>
      </div>
      <div className="card hp-sent" aria-live="polite">
        {SENT.map(({ line, from }) => (
          <p key={from}>
            {line.map((piece, i) =>
              typeof piece === 'string' ? piece : (
                <span key={i} className="token-chip hp-code">{asAi ? piece[0] : piece[1]}</span>
              ),
            )}
            <small>{from}</small>
          </p>
        ))}
      </div>
    </>
  );
}
