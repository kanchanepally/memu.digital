import { MarkFamily } from '@/components/Marks';

export const metadata = {
  title: 'The story | Memu',
  description: 'Why Memu was built — from the founder.',
};

export default function StoryPage() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow" aria-hidden />
        <div className="container-narrow" style={{ position: 'relative' }}>
          <div className="eyebrow">The story</div>
          <h1 className="hero-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.75rem)' }}>
            I was my family&rsquo;s<br />
            <em>memory</em>.
          </h1>
          <div className="hero-mark">
            <MarkFamily size={200} color="var(--brand)" />
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container-narrow">
          <p className="prose-serif" style={{ fontSize: '1.25rem', lineHeight: 1.7 }}>
            The MOT date, the school-club payment, the size my son had grown out of, the thing my wife mentioned in passing three weeks ago — it all lived in one place, and the place was me. Plenty of households run this way: one person quietly holding the whole thing in their head, and nobody, including them, quite naming the weight of it.
          </p>

          <p className="prose-serif" style={{ fontSize: '1.25rem', lineHeight: 1.7, marginTop: 28 }}>
            The obvious fix already existed. The big assistants will happily remember everything for you — your family, your work, your worries — piled into one profile, on their servers, under their terms. I sat with that trade for a long time and couldn&rsquo;t take it. Not because the products are bad. Because the shape is wrong: my family&rsquo;s life, merged and held by someone whose business depends on knowing us.
          </p>

          <p className="prose-serif" style={{ fontSize: '1.25rem', lineHeight: 1.7, marginTop: 28 }}>
            So I built the other thing. An assistant where each part of life is its own world with its own wall. Where the AI reasons about our days without ever learning whose days they are. Where every query it sends and every action it takes is on a ledger I can read. It has run in my house, every day, for months — planning the meals, carrying the rhythms, holding the thread on the boat we&rsquo;re saving for.
          </p>

          <p className="prose-serif" style={{ fontSize: '1.25rem', lineHeight: 1.7, marginTop: 28 }}>
            Memu — మేము — means &ldquo;we&rdquo; in Telugu, my first language. That&rsquo;s the whole idea, really: the intelligence serves the <em>we</em>, and the <em>we</em> stays ours.
          </p>

          <div style={{ marginTop: 40, paddingTop: 28, borderTop: '1px solid var(--border)', fontSize: '1.125rem', color: 'var(--text)' }}>
            <strong>— Hareesh</strong> · Ivybridge, Devon
          </div>

          <div style={{ marginTop: 40, textAlign: 'center' }}>
            <a href="https://tally.so/r/ODDZvA" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Get Early Access →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
