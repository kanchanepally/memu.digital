import { MarkSovereign, MarkLens, MarkEngine, MarkThread } from '@/components/Marks';

export const metadata = {
  title: 'Self-host | Memu',
  description: 'Run it on your cloud, your server, or a box in your house.',
};

const OPTIONS = [
  {
    mark: MarkLens,
    title: 'Our cloud',
    tagline: 'the simplest start.',
    body: 'Anonymised by the Digital Twin before anything reaches an external model; every exchange in your Ledger.',
    trade: 'fastest to begin, and your (anonymised) worlds are hosted by us.',
  },
  {
    mark: MarkEngine,
    title: 'Your own server',
    tagline: 'hardware you control.',
    body: 'The same architecture, whole, on machines you own; your data never reaches us.',
    trade: 'the updates are yours to carry.',
  },
  {
    mark: MarkSovereign,
    title: 'A box in your home',
    tagline: 'the fullest form of ownership.',
    body: "Your context lives in your house. Memu has been running this way, daily, in its founder's home for months — this isn't a someday plan.",
    trade: 'today it wants someone comfortable with a terminal. Plug-and-play hardware is the roadmap, not the present.',
  },
];

export default function SelfHostPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-glow" aria-hidden />
        <div className="container" style={{ position: 'relative' }}>
          <div className="eyebrow">Self-host</div>
          <h1 className="hero-title">
            Run it on our cloud,<br />
            your server, or<br />
            <em>a box in your house</em>.
          </h1>
          <p className="hero-subtitle" style={{ maxWidth: 680, marginTop: 24, fontSize: '1.25rem' }}>
            Memu doesn&rsquo;t require our infrastructure. It&rsquo;s designed to run where you decide — and the cloud version and the box run the same Memu. Sovereignty here is a dial, not a different product.
          </p>
          <div className="hero-mark">
            <MarkSovereign size={220} color="var(--brand)" />
          </div>
        </div>
      </section>

      {/* The Three Rungs */}
      <section className="section section-tint">
        <div className="container">
          <div className="eyebrow">The three rungs</div>
          <h2 className="section-title">
            Same Memu.<br />Three places to <em>run it</em>.
          </h2>
          <div className="grid-3" style={{ marginTop: 56 }}>
            {OPTIONS.map(o => (
              <div key={o.title} className="card" style={{ padding: '36px 32px' }}>
                <div className="card-mark"><o.mark size={64} color="var(--brand)" /></div>
                <h3 className="card-title" style={{ marginBottom: 4 }}>{o.title}</h3>
                <div style={{ fontStyle: 'italic', color: 'var(--text-3)', fontSize: '0.9375rem', marginBottom: 16 }}>{o.tagline}</div>
                <p className="card-body" style={{ fontSize: '1rem', color: 'var(--text)' }}>{o.body}</p>
                <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border-soft)', fontSize: '0.9375rem', color: 'var(--text-2)' }}>
                  <strong style={{ color: 'var(--brand)' }}>The trade:</strong> {o.trade}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Principle */}
      <section className="section text-center">
        <div className="container-narrow">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
            <MarkThread size={88} color="var(--brand)" />
          </div>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>The principle</div>
          <h2 className="section-title" style={{ margin: '0 auto 24px' }}>
            <em>Portability</em> is the point.
          </h2>
          <p className="prose-serif" style={{ fontSize: '1.25rem', marginBottom: 40 }}>
            Wherever it runs, your understanding belongs to you and travels with you. When a family member starts a new chapter, their context goes with the person it belongs to. The model is rented, and you can swap it any time. <strong>What Memu knows about your life is yours</strong>.
          </p>
        </div>
      </section>

      {/* For the technical reader */}
      <section className="section section-tint" style={{ borderTop: '1px solid var(--border-soft)' }}>
        <div className="container-narrow text-center">
          <div className="eyebrow" style={{ justifyContent: 'center', marginBottom: 24 }}>For the technical reader</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px 32px', fontSize: '1.0625rem', color: 'var(--text-2)', lineHeight: 1.6 }}>
            <span><strong style={{ color: 'var(--text)' }}>Built on Solid standards</strong> — your data lives in standards-based pods you control</span>
            <span>·</span>
            <span><strong style={{ color: 'var(--text)' }}>Open architecture</strong> — inspectable, extensible, no lock-in by design</span>
            <span>·</span>
            <span><strong style={{ color: 'var(--text)' }}>AGPL</strong> — run it for your family freely; host it for others, share your code</span>
          </div>
          <div style={{ marginTop: 40 }}>
            <a href="https://tally.so/r/ODDZvA" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Get Early Access →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
