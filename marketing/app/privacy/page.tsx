import Link from 'next/link';
import { MarkPrivacy, MarkWalls, MarkLens, MarkReceipts, MarkSovereign } from '@/components/Marks';

export const metadata = {
  title: 'Privacy | Memu',
  description: "Privacy isn't a feature here. It's the shape of the thing.",
};

const PRINCIPLES = [
  {
    mark: MarkPrivacy,
    title: 'The AI never knows who you are.',
    body: "Before anything reaches an external model, a layer called the Digital Twin replaces every identifying detail — names, family members, places, specifics — with stable anonymous labels. Not encrypted-so-we-could-decrypt-it. Anonymised, so there's nothing to decrypt.",
    example: {
      user: 'Does Jamie\'s swimming on Thursday clash with my dentist appointment?',
      ai: 'Does [Child-1]\'s [Activity-3] on [Day-Th] clash with [Appointment-2]?',
    },
  },
  {
    mark: MarkWalls,
    title: "Your worlds can't be correlated — even by us.",
    body: 'Each world has its own separate identity map. The same real person is a different anonymous label in your household and your work. There is no master key. We couldn\'t build the complete picture if we wanted to — and not wanting to isn\'t good enough, so we made it impossible.',
  },
  {
    mark: MarkLens,
    title: 'You hold the only lens that sees across.',
    body: 'You can look across your own worlds, because you own them. Nothing else can — not another user, not an external AI, not Memu itself acting on its own. The whole-life view exists for exactly one person: you.',
  },
  {
    mark: MarkReceipts,
    title: 'You can verify all of it.',
    body: "The Ledger shows you what was sent and what was done, every time. This isn't a trust exercise. It's an audit you can run yourself.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-glow" aria-hidden />
        <div className="container" style={{ position: 'relative' }}>
          <div className="eyebrow">Privacy</div>
          <h1 className="hero-title">
            Not a feature.<br />
            The <em>shape</em><br />
            of the thing.
          </h1>
          <p className="hero-subtitle" style={{ maxWidth: 640, marginTop: 24, fontSize: '1.25rem' }}>
            Most products bolt privacy on: a setting, a policy, a promise. Memu is built the other way round — the privacy is the architecture, and the architecture is what makes the product good.
          </p>
          <div className="hero-mark">
            <MarkPrivacy size={220} color="var(--brand)" />
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section section-tint">
        <div className="container">
          <div className="eyebrow">Four principles</div>
          <h2 className="section-title">
            Architecture, not <em>promise</em>.
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32, marginTop: 48 }}>
            {PRINCIPLES.map(p => (
              <div key={p.title} className="card" style={{ padding: '36px 36px' }}>
                <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
                  <div className="card-mark" style={{ flexShrink: 0 }}><p.mark size={56} color="var(--brand)" /></div>
                  <div style={{ flex: 1 }}>
                    <h3 className="card-title" style={{ fontSize: '1.5rem', marginBottom: 12 }}>{p.title}</h3>
                    <p className="card-body" style={{ fontSize: '1.125rem', lineHeight: 1.6 }}>{p.body}</p>
                    {p.example && (
                      <div style={{ marginTop: 24, padding: 24, background: 'var(--bg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                        <div style={{ marginBottom: 12 }}>
                          <strong style={{ color: 'var(--text-3)', fontSize: '0.8125rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Your query:</strong>
                          <div style={{ marginTop: 4, color: 'var(--text)', fontSize: '1rem' }}>&ldquo;{p.example.user}&rdquo;</div>
                        </div>
                        <div>
                          <strong style={{ color: 'var(--brand)', fontSize: '0.8125rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>What the AI sees:</strong>
                          <div className="mono" style={{ marginTop: 4, color: 'var(--brand)', fontSize: '0.9375rem' }}>{p.example.ai}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Edges */}
      <section className="section">
        <div className="container-narrow">
          <div className="eyebrow">The edges</div>
          <h2 className="section-title">
            What we won&rsquo;t pretend.
          </h2>
          <p className="prose-serif" style={{ fontSize: '1.1875rem', marginTop: 24 }}>
            Anonymisation protects identity, not omniscience: an external model still sees the shape of a question, and in rare, highly specific cases shape alone can narrow who&rsquo;s asking. The Ledger exists so you can judge that for yourself, exchange by exchange. If even that is too much, the answer isn&rsquo;t a promise — it&rsquo;s the box in your house.
          </p>
          <div style={{ marginTop: 24 }}>
            <Link href="/self-host" className="btn btn-secondary">
              Self-host →
            </Link>
          </div>
        </div>
      </section>

      {/* Children & Leaving */}
      <section className="section section-tint">
        <div className="container-narrow">
          <div className="eyebrow">Children &amp; Leaving</div>
          <h3 className="section-title" style={{ fontSize: '1.75rem', marginBottom: 16 }}>Children</h3>
          <p className="prose-serif" style={{ fontSize: '1.125rem' }}>
            Children&rsquo;s spaces are designed to the ICO Children&rsquo;s Code: high-privacy defaults, visibility that is disclosed to the child, and data that never feeds anything beyond their own world.
          </p>

          <h3 className="section-title" style={{ fontSize: '1.75rem', marginTop: 40, marginBottom: 16 }}>Leaving</h3>
          <p className="prose-serif" style={{ fontSize: '1.125rem' }}>
            And when you leave, you leave with everything — your understanding is yours to take.
          </p>

          <div style={{ marginTop: 36, textAlign: 'center' }}>
            <a href="https://tally.so/r/ODDZvA" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Get Early Access →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
