import Link from 'next/link';
import { MarkEngine, MarkFamily, MarkGarden, MarkSpace, MarkLens } from '@/components/Marks';

export const metadata = {
  title: 'Platform | Memu',
  description: 'One engine. As many worlds as your life has.',
};

const WORLDS = [
  { title: 'Home', body: 'Shared logistics, each member\'s private space, children with guardrails. Where Memu was born.', mark: MarkFamily },
  { title: 'Work', body: "What you're tracking, what you can't drop, the thinking you don't want sitting in a general chatbot under your name.", mark: MarkEngine },
  { title: "Dad's care", body: "A parent's health, shared with the brother and sister who help. Each of you sees the same page, and nobody outside it sees anything.", mark: MarkGarden },
  { title: 'Writing', body: 'Interviews, notes and drafts, with the people in them kept as codes. Memu gathers and checks. The writing stays yours.', mark: MarkSpace },
];

const INSIDE_PARTS = [
  { term: 'Spaces', desc: 'its rooms. A space per person, per project, per running concern; new ones open themselves as life does.' },
  { term: 'Rhythms', desc: 'what recurs, carried for you: the bins, the renewals, the revision cycle.' },
  { term: 'Pursuits', desc: 'what the world is driving: opened, steered, parked, closed, never lost.' },
  { term: 'Skills & the workbench', desc: 'what the world can do, and the shaped surface where it does it: the household\'s meal workbench, the researcher\'s reading desk.' },
  { term: 'Night Shift & the Brief', desc: 'the tidying while you sleep; the one true page each morning.' },
];

const GLOSSARY = [
  { term: 'World', desc: "a walled part of your life: home, work, a parent's care, your writing" },
  { term: 'Space', desc: 'a room inside a world' },
  { term: 'Pursuit', desc: 'something a world is driving, with a lifecycle' },
  { term: 'Rhythm', desc: 'anything that recurs, carried for you' },
  { term: 'Skill', desc: 'a capability a world has' },
  { term: 'Workbench', desc: "where a world's skills live" },
  { term: 'Night Shift', desc: 'the tidying while you sleep' },
  { term: 'Brief', desc: "each morning's one true page" },
  { term: 'Ledger', desc: 'the receipts for everything sent and done' },
];

export default function PlatformPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-glow" aria-hidden />
        <div className="container" style={{ position: 'relative' }}>
          <div className="eyebrow">Platform</div>
          <h1 className="hero-title">
            One engine.<br />
            <em>As many worlds</em><br />
            as your life has.
          </h1>
          <p className="hero-subtitle" style={{ maxWidth: 640, marginTop: 24, fontSize: '1.25rem' }}>
            Most tools make you choose: an app for the family, another for work — each a separate pile, none aware they&rsquo;re all you. Memu holds every part of your life, each kept its own, and brings whichever model you choose to it.
          </p>
          <div className="hero-mark">
            <MarkEngine size={220} color="var(--brand)" />
          </div>
        </div>
      </section>

      {/* What a world is */}
      <section className="section section-tint">
        <div className="container-narrow">
          <div className="eyebrow">What a world is</div>
          <h2 className="section-title">
            A single, <em>walled</em> world.
          </h2>
          <p className="prose-serif" style={{ fontSize: '1.25rem' }}>
            A world holds its own people, its own rhythms, its own pursuits, its own compiled understanding — and it <strong>cannot see</strong>, and is never mixed with, any of your others.
          </p>
          <p className="prose-serif" style={{ fontSize: '1.25rem' }}>
            The same real person can appear in two of your worlds and Memu treats them as unconnected, on purpose. That&rsquo;s not a limitation. <strong>That&rsquo;s the product.</strong>
          </p>
        </div>
      </section>

      {/* Inside every world */}
      <section className="section">
        <div className="container-narrow">
          <div className="eyebrow">Inside</div>
          <h2 className="section-title">
            Inside <em>every</em> world.
          </h2>
          <p className="section-lede" style={{ marginBottom: 36 }}>
            Each world comes with the same working parts, shaped to its purpose:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {INSIDE_PARTS.map(p => (
              <div key={p.term} style={{ padding: '24px 28px', background: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                <strong style={{ color: 'var(--text)', fontSize: '1.125rem' }}>{p.term}</strong> — <span style={{ color: 'var(--text-2)', fontSize: '1.125rem' }}>{p.desc}</span>
              </div>
            ))}
          </div>
          <p className="prose-serif" style={{ marginTop: 32, fontSize: '1.125rem' }}>
            One engine provides all of it. Each world gets its own copy, behind its own wall.
          </p>
          <div style={{ marginTop: 24 }}>
            <Link href="/how" className="btn btn-secondary">
              See a week with Memu →
            </Link>
          </div>
        </div>
      </section>

      {/* What you can point it at */}
      <section className="section section-tint">
        <div className="container">
          <div className="eyebrow">What you can point it at</div>
          <h2 className="section-title">
            Four worlds.<br />One <em>mind</em>.
          </h2>
          <div className="grid-2" style={{ marginTop: 56 }}>
            {WORLDS.map(w => (
              <div key={w.title} className="card" style={{ flexDirection: 'row', gap: 24, alignItems: 'flex-start', padding: '36px 36px' }}>
                <div style={{ color: 'var(--brand)', flexShrink: 0 }}>
                  <w.mark size={72} color="var(--brand)" />
                </div>
                <div>
                  <h3 className="card-title" style={{ marginBottom: 10 }}>{w.title}</h3>
                  <p className="card-body">{w.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Across all of them */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: 60, alignItems: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <MarkLens size={200} color="var(--brand)" />
            </div>
            <div>
              <div className="eyebrow">Across all of them</div>
              <h2 className="section-title">
                And <em>you</em> — across all of them.
              </h2>
              <p className="prose-serif" style={{ fontSize: '1.1875rem' }}>
                You own every world, so you — and only you — see across them. All my worlds is that view: there when you ask, speaking up when something needs you, never merged into a permanent pile and never visible to anyone else.
              </p>
              <p className="prose-serif" style={{ fontSize: '1.375rem', color: 'var(--text)' }}>
                One engine. Many worlds. <em>One owner who sees the whole.</em>
              </p>
              <a href="https://tally.so/r/ODDZvA" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: 16 }}>
                Get Early Access →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Glossary strip */}
      <section className="section section-tint" style={{ borderTop: '1px solid var(--border-soft)' }}>
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 24 }}>Glossary</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 24px', fontSize: '0.9375rem', color: 'var(--text-2)', lineHeight: 1.6 }}>
            {GLOSSARY.map((g, i) => (
              <span key={g.term}>
                <strong style={{ color: 'var(--text)' }}>{g.term}</strong> — {g.desc}
                {i < GLOSSARY.length - 1 && <span style={{ opacity: 0.4, marginLeft: 16 }}>·</span>}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
