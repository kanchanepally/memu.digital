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
            It started with<br />
            <em>photographs</em>.
          </h1>
          <div className="hero-mark">
            <MarkFamily size={200} color="var(--brand)" />
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container-narrow">
          <p className="prose-serif" style={{ fontSize: '1.25rem', lineHeight: 1.7 }}>
            Before Memu was an assistant, it was a question about where my son&rsquo;s photos should live. Every service that offered to keep them wanted them on someone else&rsquo;s servers, under someone else&rsquo;s terms, feeding someone else&rsquo;s models. That felt wrong in a way I couldn&rsquo;t argue myself out of. So the first version of all this was almost embarrassingly simple: our family&rsquo;s photos, on our own hardware, in our own house.
          </p>

          <p className="prose-serif" style={{ fontSize: '1.25rem', lineHeight: 1.7, marginTop: 28 }}>
            Once the photos lived at home, a bigger thought followed. If the most precious things could stay ours, why was everything else — the plans, the lists, the letters, the life — still scattered across services that read it? And when AI arrived that could genuinely help with a family&rsquo;s life, the question sharpened: could it help without knowing who we are? That became the Digital Twin — the AI reasons about our days; it never learns whose days they are.
          </p>

          <h2 className="section-title" style={{ fontSize: '1.75rem', marginTop: 44, marginBottom: 24 }}>
            Then the honest part.
          </h2>

          <p className="prose-serif" style={{ fontSize: '1.25rem', lineHeight: 1.7, marginTop: 28 }}>
            While I was building walls, I started properly seeing what happens inside them. In our house — as in most houses, the research says — the remembering doesn&rsquo;t fall evenly. The spellings, the sizes he&rsquo;d grown out of, the dentist, the thing that&rsquo;s running out, the present for the party three Saturdays away: most of that lived with my wife. Not because we ever decided it. Because that&rsquo;s how it settles, quietly, in home after home. Researchers call it the mental load — the noticing, planning and remembering that never shows up on any list, because it is the work of keeping the list. Books like <em>Fair Play</em> built whole card decks just to make it visible. Mostly it stays invisible, and mostly it&rsquo;s carried by women.
          </p>

          <p className="prose-serif" style={{ fontSize: '1.25rem', lineHeight: 1.7, marginTop: 28 }}>
            I can&rsquo;t claim I built Memu because I carried that load. I built it, in part, because I watched it being carried — from the easier side.
          </p>

          <p className="prose-serif" style={{ fontSize: '1.25rem', lineHeight: 1.7, marginTop: 28 }}>
            So the aim sharpened: not one more thing to ask, but something that remembers for all of us, and gets things done. Rhythms, so the recurring things are carried by the system instead of a spouse. Spaces that file themselves, so nobody is the filing. A Brief each morning that we both wake up to — the same page, at last. The goal was never to help the one who remembers do it faster. It&rsquo;s that no one person has to be the family&rsquo;s memory — and no company gets to be it either.
          </p>

          <p className="prose-serif" style={{ fontSize: '1.25rem', lineHeight: 1.7, marginTop: 28 }}>
            Memu — మేము — means &ldquo;we&rdquo; in Telugu, my first language. That was the point all along. The remembering belongs to the <em>we</em>. Now it can.
          </p>

          <div style={{ marginTop: 40, paddingTop: 28, borderTop: '1px solid var(--border)', fontSize: '1.125rem', color: 'var(--text)' }}>
            <strong>— Hareesh</strong> · Devon, UK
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
