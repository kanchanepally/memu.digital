import type { Metadata } from 'next';
import { HandOver } from '@/components/HandOver';
import { ModelSwitch } from '@/components/ModelSwitch';
import { WhatWasSent } from '@/components/WhatWasSent';
import { WorldChip } from '@/components/WorldChip';
import './home.css';

const TITLE = 'Memu: hand it over. It gets done.';
const DESCRIPTION =
  'Memu holds every part of your life, each kept its own. Hand something over and it does the legwork. You still choose, pay and sign.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://memu.digital/',
    images: ['https://memu.digital/brand/memu-lockup.png'],
  },
};

const EARLY_ACCESS = 'https://tally.so/r/ODDZvA';

// The front page. The family and every detail on it are made up, to show where Memu is going.
export default function Home() {
  return (
    <div className="hp">
      {/* ─── Hero: one day with Memu, which speaks first ─── */}
      <section className="hero">
        <div className="hero-glow" aria-hidden />
        <div className="container" style={{ position: 'relative' }}>
          <HandOver>
            <span className="badge">
              <span className="badge-dot pulse-dot" />
              A look at what we&rsquo;re building
            </span>
            <h1 className="hero-title">
              Hand it over.<br />
              It gets <em>done</em>.
            </h1>
            <p className="hero-subtitle" style={{ maxWidth: 680, marginTop: 24, fontSize: '1.25rem' }}>
              Memu holds every part of your life, each kept its own. So it notices what needs you and gets it ready before you ask. Hand it anything else, and it already knows what a good assistant would have to ask. You still choose, pay and sign.
            </p>
          </HandOver>
        </div>
      </section>

      {/* ─── What Memu rests on: four links to sections lower down ─── */}
      <nav className="hp-pillars" aria-label="What Memu rests on">
        <div className="container hp-pillars-grid">
          <a href="#h-own"><strong>You own the context</strong>It stays behind walls you own, and it leaves with you.</a>
          <a href="#h-rent"><strong>The model is rented</strong>Pick who does the thinking. Swap any time.</a>
          <a href="#h-proof"><strong>Private and anonymous</strong>The AI is sent codes, never names.</a>
          <a href="#h-run"><strong>Your hardware, if you like</strong>Our cloud, your server, or a box at home.</a>
        </div>
      </nav>

      {/* ─── Why it can ─── */}
      <section className="section" aria-labelledby="h-why">
        <div className="container">
          <h2 className="section-title" id="h-why">It can do more because it knows more.</h2>
          <p className="section-lede">
            Most assistants meet you as a stranger each time. Memu already has the dates, the people and the promises from every part of your life. So the legwork is finished before it speaks.
          </p>
          {/* Four tiles, two by two, as in "Where Memu is today". */}
          <div className="grid-4">
            <div className="card">
              <h3 className="card-title">It speaks first</h3>
              <p className="card-body">
                Memu reads what arrives while you sleep and tells you in the morning what is ready. It does not wait to be asked.
              </p>
            </div>
            <div className="card">
              <h3 className="card-title">All your worlds, for you alone</h3>
              <p className="card-body">
                Home, work, a parent&rsquo;s care, your own health, the book you are writing. Each is its own world. Only you see across them.
              </p>
            </div>
            <div className="card">
              <h3 className="card-title">The people you invite see one world</h3>
              <p className="card-body">
                Your brother sees Dad&rsquo;s care and nothing else. Dad opens the same world and it reads as My health. Your work never meets your family.
              </p>
              <a className="hp-more" href="/care">See Dad&rsquo;s care as the family sees it</a>
            </div>
            <div className="card">
              <h3 className="card-title">Say it once</h3>
              <p className="card-body">
                Tell Memu something and it shows where it will go and who will see it, before it lands. If it isn&rsquo;t sure, it stays private.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── The signed sheet ─── */}
      <section className="section section-tint" aria-labelledby="h-sheet">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 60 }}>
            <div>
              <h2 className="section-title" id="h-sheet">One sheet, signed once, for everything that leaves.</h2>
              <p className="prose-serif" style={{ fontSize: '1.125rem', marginBottom: 0 }}>
                Inside your house Memu works freely: reading, comparing, drafting, filling forms ready. Anything that reaches another person goes on one sheet, in plain words. You sign it once. After that, code checks every act against it, not the AI.
              </p>
            </div>
            <div className="hp-sheet" role="group" aria-label="An example sheet">
              <h3 className="mono hp-sheet-title">GET QUOTES FOR THE BATHROOM</h3>
              <p className="hp-sheet-lead">I will write to five fitters and bring you their quotes side by side.</p>
              <dl>
                <dt>Who</dt><dd>The five firms listed. No one else.</dd>
                <dt>How</dt><dd>Email from your address, signed &ldquo;Memu, for Deepa&rdquo;.</dd>
                <dt>I will share</dt><dd>The one-page description. Three photos. Your postcode district.</dd>
                <dt>I will not share</dt><dd>Your address or phone number, until you choose who visits. Your budget.</dd>
                <dt>I may</dt><dd>Answer their questions. Offer survey times. Chase twice.</dd>
                <dt>I will not</dt><dd>Accept a quote, book work or agree a price.</dd>
                <dt>Comes back to you</dt><dd>Anything about money. Anyone who wants to phone.</dd>
                <dt>Ends</dt><dd>When all five have answered, or in three weeks.</dd>
              </dl>
              {/* A picture of the sheet's three buttons, not working ones. */}
              <p className="hp-sheet-buttons" aria-hidden="true">
                <span>Read the first email</span><span>Change</span><span>Go</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── What stays yours, and how much you can hand over ─── */}
      <section className="section">
        <div className="container hp-pair">
          <h2 className="section-title">What stays yours.</h2>
          <ul className="hp-yours">
            <li>Every payment. Memu never sees a card.</li>
            <li>Every signature.</li>
            <li>Every choice that commits you.</li>
            <li>Anything about a child, shown to you in its exact words.</li>
            <li>Anything that would show one person&rsquo;s life to another.</li>
          </ul>
          <h2 className="section-title">Hand over as much as you like.</h2>
          <div className="hp-sizes">
            <div className="card hp-size">
              <strong>One thing</strong>
              <span>&ldquo;Tell the plumber Tuesday is fine.&rdquo;</span>
              <p className="card-body">One message, whose words you saw.</p>
            </div>
            <div className="card hp-size">
              <strong>A job</strong>
              <span>&ldquo;Get quotes for the bathroom.&rdquo;</span>
              <p className="card-body">Days of writing, answering and chasing, until it ends.</p>
            </div>
            <div className="card hp-size">
              <strong>A job that repeats</strong>
              <span>&ldquo;Send the meter readings each month.&rdquo;</span>
              <p className="card-body">The same act each time its moment comes.</p>
            </div>
            <div className="card hp-size">
              <strong>A whole area</strong>
              <span>&ldquo;Keep the car.&rdquo;</span>
              <p className="card-body">A year of renewals, the MOT and the service, with one page each February on what it did.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Own the context, rent the model ─── */}
      <section className="section section-tint" aria-labelledby="h-own">
        <div className="container">
          <h2 className="section-title" id="h-own">Own the context. Rent the model.</h2>
          <p className="section-lede">
            Other assistants ask you to move your life into their model. Memu does the opposite. Your life stays behind walls you own, and a model is brought to it. Models will keep changing. What Memu knows about your life stays yours, and grows.
          </p>
          <div className="hp-rig">
            <div className="card hp-mine">
              <p className="hp-label hp-label-brand">Yours, for good</p>
              <h3 className="card-title">Your context</h3>
              <p className="card-body">The dates, the people, the promises and how you like things done, from every world.</p>
              <div className="hp-chips">
                <WorldChip world="care" />
                <WorldChip world="home" />
                <WorldChip world="work" />
                <WorldChip world="me" />
                <WorldChip world="write" />
              </div>
              <p className="hp-cap">Take a copy whenever you like. If you leave, it leaves with you.</p>
            </div>
            <div className="hp-door" role="img" aria-label="Only codes cross between your context and the model">
              <span>Only codes cross</span>
              <span className="token-chip hp-code">Adult-1</span>
            </div>
            <div className="card hp-rent">
              <p className="hp-label">Rented, and swappable</p>
              <h3 className="card-title" id="h-rent">The model</h3>
              <p className="card-body">Pick who does the thinking, on your own account if you like. Change your mind tomorrow.</p>
              <ModelSwitch />
            </div>
          </div>
        </div>
      </section>

      {/* ─── What the AI is sent ─── */}
      <section className="section" aria-labelledby="h-proof">
        <div className="container">
          <h2 className="section-title" id="h-proof">The AI gets the facts, not the names.</h2>
          <p className="section-lede" style={{ marginBottom: 32 }}>
            Names, places and numbers that identify people become codes before any words leave. Each world has its own codes. And you can read every word that was sent.
          </p>
          <WhatWasSent />
          <p className="section-lede" style={{ marginBottom: 0 }}>
            For anything you would rather never left at all, Memu can think at home, on a box you own.
          </p>
        </div>
      </section>

      {/* ─── Where Memu is today ─── */}
      <section className="section section-tint" aria-labelledby="h-today">
        <div className="container">
          <h2 className="section-title" id="h-today">Where Memu is today</h2>
          <p className="section-lede">The scenes on this page show where Memu is going. This is what runs now.</p>
          <div className="grid-4">
            <div className="card">
              <h3 className="card-title">In daily use</h3>
              <p className="card-body">One family has run on Memu every day since October 2025, from a small server in their house.</p>
            </div>
            <div className="card">
              <h3 className="card-title">On phone and laptop</h3>
              <p className="card-body">An Android app, and a web version for a laptop or any phone. Names become codes before an AI company sees a word.</p>
            </div>
            <div className="card">
              <h3 className="card-title">Open to read</h3>
              <p className="card-body">The code for the home server is public.</p>
              <a className="hp-more" href="https://github.com/kanchanepally/memu.digital" target="_blank" rel="noopener noreferrer">See it on GitHub</a>
            </div>
            <div className="card">
              <h3 className="card-title">Next</h3>
              <p className="card-body">A hosted Memu for the first ten families, so nobody needs a server at home to start.</p>
              <a className="hp-more" href="/care">See what they will use first</a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Three ways to run it, and the way in ─── */}
      <section className="section" aria-labelledby="h-run">
        <div className="container">
          <h2 className="section-title" id="h-run">Your data. Your hardware.<br />Your call.</h2>
          <div className="grid-3" style={{ marginTop: 40 }}>
            <div className="card">
              <h3 className="card-title">Memu&rsquo;s cloud</h3>
              <p className="card-body">The easy way in. Names are coded before anything reaches an AI company.</p>
            </div>
            <div className="card">
              <h3 className="card-title">Your own server</h3>
              <p className="card-body">Your data sits on a machine you rent or own. The thinking is rented, behind the codes.</p>
            </div>
            <div className="card">
              <h3 className="card-title">A box in your house</h3>
              <p className="card-body">Your record lives in your house. This is how Memu runs today, in its founder&rsquo;s home.</p>
            </div>
          </div>
          <div className="btn-group" style={{ marginTop: 40, alignItems: 'center', gap: '12px 20px' }}>
            <a href={EARLY_ACCESS} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Get early access
            </a>
            <p className="card-body">Private beta, opening to a few families first.</p>
          </div>
          <p className="hp-fineprint">
            The family and every detail on this page are made up, to show where Memu is going. Memu explains and helps you ask. It doesn&rsquo;t replace a doctor, and it never pays for anything.
          </p>
        </div>
      </section>
    </div>
  );
}
