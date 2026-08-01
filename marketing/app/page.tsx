import Link from 'next/link';
import {
  MarkLens,
  MarkWalls,
  MarkEngine,
  MarkThread,
  MarkPrivacy,
  MarkReceipts,
  MarkFamily,
  MarkSovereign,
  MarkGarden,
} from '@/components/Marks';

export const metadata = {
  title: 'Memu — Intelligence without surveillance',
  description: "A private chief of staff for your household, your work, and what you're building — each in its own world, on hardware you choose.",
};

export default function Home() {
  return (
    <>
      {/* ─── Hero ─── */}
      <section className="hero">
        <div className="hero-glow" aria-hidden />
        <div className="container" style={{ position: 'relative' }}>
          <span className="badge">
            <span className="badge-dot pulse-dot" />
            Private Beta
          </span>
          <h1 className="hero-title">
            Run every part of your life.<br />
            <em>Keep every part its own.</em>
          </h1>
          <p className="hero-subtitle" style={{ maxWidth: 680, marginTop: 24, fontSize: '1.25rem' }}>
            Memu is a private chief of staff for your household, your work, and whatever you&rsquo;re building on the side — each in its own world, with its own memory, on hardware you choose.
          </p>
          <div className="btn-group" style={{ marginTop: 32 }}>
            <a href="https://tally.so/r/ODDZvA" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Get Early Access →
            </a>
            <a href="#tuesday" className="btn btn-secondary">
              See a day with Memu
            </a>
          </div>

          <div className="hero-mark">
            <MarkLens size={220} color="var(--brand)" />
          </div>
        </div>
      </section>

      {/* ─── The problem ─── */}
      <section className="section section-tint">
        <div className="container-narrow">
          <div className="eyebrow">The problem</div>
          <p className="prose-serif">
            Every big assistant is racing to the same place: remember everything about you, anticipate, act on your behalf. Genuinely useful — and it works by piling your entire life into one profile on their servers. Your work, your family, your private worries: one merged record, theirs to hold, theirs to learn from, theirs to lose.
          </p>
          <p className="prose-serif">
            You already feel this. It&rsquo;s why you&rsquo;d never paste a confidential work thought into the same thread as your kid&rsquo;s schedule. Why something in you hesitates before handing over the full, annotated map of your life.
          </p>
          <div className="pull-quote">
            That hesitation is correct.<br />
            Memu is built around it.
          </div>
        </div>
      </section>

      {/* ─── The Shape ─── */}
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: 48, maxWidth: 640 }}>
            <div className="eyebrow">The shape</div>
            <h2 className="section-title">
              Your life isn&rsquo;t<br />one pile. It&rsquo;s worlds.
            </h2>
            <p className="section-lede">
              Your household. Your work. The venture. The research. Memu gives each one its own world — its own memory, its own boundary, walls built into the architecture rather than promised in a policy. One mind runs in all of them; nothing bleeds between them.
            </p>
            <p className="section-lede" style={{ marginTop: 16 }}>
              And because every world is yours, you&rsquo;re the one who gets the view across: ask &ldquo;what does my week actually look like&rdquo; and Memu assembles it — a lens you pick up, never a pile someone else keeps.
            </p>
          </div>

          <div className="grid-3">
            <div className="card">
              <div className="card-mark"><MarkWalls size={64} color="var(--brand)" /></div>
              <h3 className="card-title">Separate worlds.</h3>
              <p className="card-body">
                Each world has its own memory and boundary. They can&rsquo;t bleed into each other. The separation is built into the architecture, not promised in a policy.
              </p>
            </div>
            <div className="card">
              <div className="card-mark"><MarkEngine size={64} color="var(--brand)" /></div>
              <h3 className="card-title">One engine, pointed wherever you need it.</h3>
              <p className="card-body">
                The same intelligence runs in every world. Point it at family logistics, fieldwork, or quarterly portfolio. One mind that adapts to each part of your life.
              </p>
            </div>
            <div className="card">
              <div className="card-mark"><MarkThread size={64} color="var(--brand)" /></div>
              <h3 className="card-title">You are the thread.</h3>
              <p className="card-body">
                You can look across all your worlds, because you own all of them. Ask &ldquo;what does my week actually look like&rdquo; and Memu assembles the answer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── A Tuesday ─── */}
      <section className="section section-tint" id="tuesday">
        <div className="container">
          <div style={{ marginBottom: 56, maxWidth: 640 }}>
            <div className="eyebrow">A Tuesday</div>
            <h2 className="section-title">
              What living with it<br />looks like.
            </h2>
          </div>

          <div className="grid-2" style={{ gap: 24 }}>
            <div className="card" style={{ padding: '36px 32px' }}>
              <div className="mono" style={{ color: 'var(--brand)', fontWeight: 600, fontSize: '1.125rem', marginBottom: 8 }}>7:02</div>
              <p className="card-body" style={{ fontSize: '1rem', color: 'var(--text)' }}>
                The Brief is waiting: bins tonight, the car&rsquo;s MOT booked for Friday, your daughter&rsquo;s spelling test Thursday, and the one thing your side project needs this week. Four worlds, one glance, nothing leaked between them.
              </p>
            </div>

            <div className="card" style={{ padding: '36px 32px' }}>
              <div className="mono" style={{ color: 'var(--brand)', fontWeight: 600, fontSize: '1.125rem', marginBottom: 8 }}>8:40</div>
              <p className="card-body" style={{ fontSize: '1rem', color: 'var(--text)' }}>
                You talk at it while making coffee — the plumber&rsquo;s quote, a half-idea for the venture, &ldquo;we&rsquo;re out of cumin.&rdquo; Memu files each in the right world. The cumin lands on the meal workbench; the half-idea opens a space of its own without you asking.
              </p>
            </div>

            <div className="card" style={{ padding: '36px 32px' }}>
              <div className="mono" style={{ color: 'var(--brand)', fontWeight: 600, fontSize: '1.125rem', marginBottom: 8 }}>Thursday, every Thursday</div>
              <p className="card-body" style={{ fontSize: '1rem', color: 'var(--text)' }}>
                Rhythms carry what recurs — the bins, the spellings, the renewal that used to live in one parent&rsquo;s head. Nobody is the family&rsquo;s memory anymore. The family has one.
              </p>
            </div>

            <div className="card" style={{ padding: '36px 32px' }}>
              <div className="mono" style={{ color: 'var(--brand)', fontWeight: 600, fontSize: '1.125rem', marginBottom: 8 }}>The boat you&rsquo;re saving for</div>
              <p className="card-body" style={{ fontSize: '1rem', color: 'var(--text)' }}>
                That&rsquo;s a pursuit: opened months ago, steered when there&rsquo;s news, parked when life intervenes, closed with a decision. Memu holds the thread so Tuesday-you doesn&rsquo;t have to re-find it.
              </p>
            </div>

            <div className="card" style={{ padding: '36px 32px', gridColumn: '1 / -1' }}>
              <div className="mono" style={{ color: 'var(--brand)', fontWeight: 600, fontSize: '1.125rem', marginBottom: 8 }}>2 a.m.</div>
              <p className="card-body" style={{ fontSize: '1rem', color: 'var(--text)' }}>
                Night Shift tidies: files the strays, notices the pattern, drafts tomorrow&rsquo;s Brief. You wake to a house that already knows what today is.
              </p>
            </div>
          </div>

          <p className="prose-serif" style={{ marginTop: 40, fontSize: '1.125rem', fontStyle: 'italic', textAlign: 'center', color: 'var(--text-2)' }}>
            Each world comes furnished for its work — the household&rsquo;s meal workbench, the founder&rsquo;s decision log, the researcher&rsquo;s reading desk. Same mind, different rooms.
          </p>
        </div>
      </section>

      {/* ─── Proof ─── */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 60 }}>
            <div>
              <div className="eyebrow">Proof</div>
              <h2 className="section-title">
                Show the work.<br />Never show <em>yours</em>.
              </h2>
              <p className="prose-serif" style={{ fontSize: '1.125rem' }}>
                Before anything reaches an external AI, Memu swaps your names, your family, your places for anonymous labels. The model reasons over the structure of your life and never learns whose life it is. And you don&rsquo;t take that on faith: the Ledger shows every query, every action, every time. Most products ask for trust. Memu shows receipts.
              </p>
              <div style={{ marginTop: 28 }}>
                <Link href="/privacy" className="btn btn-secondary">
                  How the privacy works →
                </Link>
              </div>
            </div>
            <div style={{ padding: 32, background: 'var(--surface)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-card)', position: 'relative' }}>
              <div style={{ position: 'relative', width: '100%', minHeight: 240, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ position: 'absolute', top: 0, left: 0 }}><MarkPrivacy size={140} color="var(--brand)" /></div>
                <div style={{ position: 'absolute', bottom: 0, right: 0 }}><MarkReceipts size={120} color="var(--brand)" /></div>
                <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, var(--brand-glow), transparent 70%)', pointerEvents: 'none' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Sovereignty ─── */}
      <section className="section section-tint">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 60 }}>
            <div style={{ padding: 36, background: 'var(--surface)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-card)' }}>
              <MarkSovereign size={80} color="var(--brand)" />
            </div>
            <div>
              <div className="eyebrow">Sovereignty</div>
              <h2 className="section-title">
                Your data. Your hardware.<br />Your call.
              </h2>
              <p className="prose-serif" style={{ fontSize: '1.125rem' }}>
                Run Memu in our cloud, on your own server, or on a box in your home. And when someone starts a new chapter — a grown child, a closed venture — their context leaves with them. The engine stays. The understanding goes with the person it belongs to.
              </p>
              <div style={{ marginTop: 28 }}>
                <Link href="/self-host" className="btn btn-secondary">
                  Three ways to run it →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Founder quote ─── */}
      <section className="section">
        <div className="container-narrow text-center">
          <div className="pull-quote" style={{ borderLeft: 'none', paddingLeft: 0, fontStyle: 'italic', fontSize: '1.5rem', lineHeight: 1.4 }}>
            &ldquo;I built Memu, in part, because I watched the mental load being carried from the easier side — and knew a family&rsquo;s memory shouldn&rsquo;t belong to a data company.&rdquo;
          </div>
          <p style={{ marginTop: 24, fontSize: '1.125rem', color: 'var(--text-2)' }}>
            <strong>— Hareesh, founder</strong> · <Link href="/story" style={{ color: 'var(--brand)', textDecoration: 'underline' }}>the longer story →</Link>
          </p>
        </div>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="section text-center" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border-soft)', borderBottom: '1px solid var(--border-soft)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 32 }}>
            <MarkGarden size={88} color="var(--brand)" />
          </div>
          <h2 className="section-title" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', margin: '0 auto 18px', maxWidth: 720 }}>
            The whole picture.<br />Without the <em>pile</em>.
          </h2>
          <div className="btn-group" style={{ justifyContent: 'center', marginTop: 32 }}>
            <a href="https://tally.so/r/ODDZvA" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Get Early Access →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
