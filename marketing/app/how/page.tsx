import Link from 'next/link';
import { MarkLens } from '@/components/Marks';

export const metadata = {
  title: 'How it works | Memu',
  description: 'What Memu actually does with your week — and how it compounds.',
};

const STEPS = [
  {
    num: '1',
    title: 'You hand it over. It does the legwork.',
    body: "Say it, type it, photograph it — the plumber's quote, \"we're out of cumin,\" a half-idea for the thing you're building on the side. Each lands in the world it belongs to, and Memu starts on it: comparing, drafting, filling the form. You still choose, pay and sign.",
  },
  {
    num: '2',
    title: "It compiles. It doesn't retrieve.",
    body: "Memu doesn't keep a pile of your messages and search it when you ask. It compiles living pages of understanding — one per person, per routine, per project — and keeps them current as your life moves. When something changes, the page changes; when something's superseded, Memu unlearns it. Ask a question and you get what's true now, not what was said once.",
  },
  {
    num: '3',
    title: 'What recurs gets carried.',
    body: "Bins on alternate Thursdays. Spellings before Friday. The insurance renewal that used to live in one parent's head. Declare a rhythm once and it's carried — surfaced in the Brief when it matters, not fired at you as alarms. Whoever used to carry all of this in their head gets to put it down.",
  },
  {
    num: '4',
    title: "What you're driving gets steered.",
    body: "Long-running things — the boat you're saving for, the job hunt, the kitchen — are pursuits: opened, steered when there's news, parked when life intervenes, closed with a decision. Months later, the thread is exactly where you left it.",
  },
  {
    num: '5',
    title: 'Every world comes furnished.',
    body: 'Skills are what a world can do; a workbench is where they live. The household\'s meal workbench plans the week and keeps the pantry honest. A research world reads, files, and protects its participants. A venture world holds decisions and what\'s owed. Same mind, different rooms, each shaped for its work.',
  },
  {
    num: '6',
    title: 'Nights are for tidying.',
    body: 'While the house sleeps, Night Shift files the strays, merges duplicates, lets stale things fade, and prepares tomorrow. The compounding happens off-hours; you only ever see the results.',
  },
  {
    num: '7',
    title: 'Mornings start oriented.',
    body: "One page each morning: what needs you today, and what Memu has already got ready. Bins tonight, MOT Friday, the one thing the side project needs this week. Four worlds, one glance, nothing bleeding between them.",
  },
];

export default function HowPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-glow" aria-hidden />
        <div className="container" style={{ position: 'relative' }}>
          <div className="eyebrow">How it works</div>
          <h1 className="hero-title">
            What a week with<br />
            <em>Memu looks like.</em>
          </h1>
          <p className="hero-subtitle" style={{ maxWidth: 640, marginTop: 24, fontSize: '1.25rem' }}>
            Not a chatbot you visit. A chief of staff that runs alongside your life — capturing, carrying, steering, tidying — and shows you everything it does.
          </p>
          <div className="hero-mark">
            <MarkLens size={220} color="var(--brand)" />
          </div>
        </div>
      </section>

      {/* 7 Steps */}
      <section className="section section-tint">
        <div className="container-narrow">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
            {STEPS.map(s => (
              <div key={s.num} style={{ padding: '36px 32px', background: 'var(--surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-card)' }}>
                <div className="mono" style={{ color: 'var(--brand)', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
                  {s.num} · {s.title}
                </div>
                <p style={{ fontSize: '1.125rem', lineHeight: 1.6, color: 'var(--text-2)', margin: 0 }}>
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coda */}
      <section className="section text-center">
        <div className="container-narrow">
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Coda</div>
          <h2 className="section-title" style={{ marginTop: 12 }}>
            And all of it stays private.
          </h2>
          <p className="prose-serif" style={{ fontSize: '1.25rem', marginTop: 24 }}>
            Everything above happens behind the walls: names swapped for codes before anything reaches an AI company, and a record you can read of every word that left. Proactive, never unsupervised — Memu gets things ready before you ask. Anything that reaches another person goes on one sheet, and you sign it.
          </p>
          <div className="btn-group" style={{ justifyContent: 'center', marginTop: 36 }}>
            <Link href="/privacy" className="btn btn-secondary">
              How the privacy works →
            </Link>
            <a href="https://tally.so/r/ODDZvA" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Get Early Access →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
