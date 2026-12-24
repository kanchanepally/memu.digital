'use client';

// The top of the front page: pick one of six things to hand over, and the "phone screen"
// beside it shows what Memu made, what it already knew, and what comes back to you.
// The family and every detail are made up. Styles are in app/home.css.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Logo } from './Logo';
import { WorldChip, type WorldKey } from './WorldChip';
import { CarePicture, ClashPicture, MealsPicture, CarPicture, RunPicture, WritePicture } from './HandOverPictures';

type SceneKey = 'care' | 'clash' | 'meals' | 'car' | 'run' | 'write';

interface Scene {
  pick: string;                 // the words on its button
  world: WorldKey;
  said: string;                 // what you said
  Picture: () => ReactNode;     // what Memu made
  knows: [WorldKey, string][];  // what it already knew, and from which world
  back: string;                 // what comes back to you
  button: string;
  after: string;                // what happens after your tap
}

const SCENES: Record<SceneKey, Scene> = {
  care: {
    pick: 'Dad’s test results',
    world: 'care',
    said: 'Dad’s kidney results are in. Can you deal with it?',
    Picture: CarePicture,
    knows: [
      ['care', 'What Nikhil said about the painkiller, weeks ago.'],
      ['care', 'He last saw Dr Menon on 4 September.'],
      ['work', 'You are in meetings until four today.'],
    ],
    back: 'Read the message, change it, and send it from your own phone.',
    button: 'Read the message',
    after: 'Memu sends nothing itself. Once you have sent it, Memu remembers you are waiting, and puts every page right when the doctor replies.',
  },
  clash: {
    pick: 'A day that clashes',
    world: 'home',
    said: 'Wednesday looks impossible. Find me a way through.',
    Picture: ClashPicture,
    knows: [
      ['home', 'The school’s letter: the coach leaves at 8.15.'],
      ['work', 'Your board day in London.'],
      ['care', 'The repeat test Dr Menon asked for.'],
    ],
    back: 'Two notes are written, one to Sam and one to Nikhil. Send them?',
    button: 'Read both notes',
    after: 'Each goes from your own phone. Nikhil is asked about the phone call and learns nothing about your work or your home.',
  },
  meals: {
    pick: 'This week’s dinners',
    world: 'home',
    said: 'Sort this week’s dinners and the shop.',
    Picture: MealsPicture,
    knows: [
      ['home', 'Tara swims on Tuesdays.'],
      ['work', 'You are in London on Wednesday.'],
      ['home', 'What the family really eats, from the last ten weeks.'],
    ],
    back: 'Thursday 7 to 8pm is free for delivery. Check out and pay?',
    button: 'Go to the checkout',
    after: 'The supermarket’s own checkout opens, signed in as you. You pay with your own card there. Memu never sees it.',
  },
  car: {
    pick: 'The car insurance',
    world: 'home',
    said: 'The car insurance has gone up. Sort it.',
    Picture: CarPicture,
    knows: [
      ['home', 'Last year’s policy, and its £250 excess.'],
      ['home', 'Sam was added as a driver in June.'],
      ['work', 'You changed jobs in May, so you drive half as far.'],
    ],
    back: 'The cheapest has a higher excess. Choose one and pay.',
    button: 'Choose a quote',
    after: 'You pay on the insurer’s own page. Memu never sees a card and never presses pay. It files the certificate when it arrives.',
  },
  run: {
    pick: 'A half marathon',
    world: 'me',
    said: 'I want to run the half marathon in May.',
    Picture: RunPicture,
    knows: [
      ['work', 'The board fortnight in April: two easier weeks.'],
      ['home', 'The Easter holidays: runs move to six in the morning.'],
      ['me', 'Your iron was low in March. A question is on your list for the GP.'],
    ],
    back: 'Entries close on Friday. The form is filled.',
    button: 'Enter the race',
    after: 'You pay for the entry yourself. If a week slips, the plan moves. Nothing is counted against you, and there are no scores.',
  },
  write: {
    pick: 'The next chapter',
    world: 'write',
    said: 'Get me ready to write the chapter on leaving home.',
    Picture: WritePicture,
    knows: [
      ['write', 'Fourteen interviews and two years of your notes.'],
      ['write', 'The theme you circled three times in your morning pages.'],
      ['home', 'Tuesday and Saturday mornings are free this month.'],
    ],
    back: 'Tuesday at seven is held for writing. Start with the first gap?',
    button: 'Open the bench',
    after: 'Memu gathers, checks and asks you questions. The writing stays yours.',
  },
};

const ORDER: SceneKey[] = ['care', 'clash', 'meals', 'car', 'run', 'write'];

// A world's own page on this site, where the whole story can be tapped through. Add one as each world is ready.
const STORY: Partial<Record<SceneKey, { href: string; label: string }>> = {
  care: { href: '/care', label: 'See the whole story of Dad’s care' },
};

// `children` is the headline and lead paragraph, which sit above the six choices.
export function HandOver({ children }: { children: ReactNode }) {
  const [picked, setPicked] = useState<SceneKey>('care');
  const [done, setDone] = useState<Partial<Record<SceneKey, boolean>>>({});
  const after = useRef<HTMLParagraphElement>(null);
  const justTapped = useRef(false);

  const scene = SCENES[picked];
  const story = STORY[picked];
  const isDone = done[picked] === true;

  // After the tap, the button gives way to a sentence. Move focus to it so a screen reader reads it.
  useEffect(() => {
    if (justTapped.current) {
      justTapped.current = false;
      after.current?.focus({ preventScroll: true });
    }
  }, [done]);

  return (
    <div className="hp-lead">
      <div>
        {children}
        <div className="eyebrow hp-picks-label" id="hp-picks-label">Hand Memu one of these</div>
        <div className="hp-picks" role="group" aria-labelledby="hp-picks-label">
          {ORDER.map(key => (
            <button
              key={key}
              type="button"
              className="hp-pill"
              aria-pressed={key === picked}
              onClick={() => setPicked(key)}
            >
              {SCENES[key].pick}
            </button>
          ))}
        </div>
      </div>

      <div className="hp-screen">
        <div className="hp-screen-top">
          <span className="hp-screen-brand">
            <Logo size={24} showRing={false} />
            <span className="brand-wordmark" style={{ fontSize: 19 }}>memu</span>
          </span>
          <WorldChip world={scene.world} />
        </div>
        <p className="hp-you">“{scene.said}”</p>

        <div className="hp-panel">
          <p className="hp-label">Memu made this</p>
          <scene.Picture />
        </div>

        <p className="hp-label hp-knows-label">It already knew</p>
        <ul className="hp-rows">
          {scene.knows.map(([world, fact]) => (
            <li key={fact}><WorldChip world={world} />{fact}</li>
          ))}
        </ul>

        <div className="hp-panel">
          <p className="hp-label hp-label-brand">Comes back to you</p>
          <p className="hp-back">{scene.back}</p>
          {isDone ? (
            <p className="hp-note" tabIndex={-1} ref={after}>{scene.after}</p>
          ) : (
            <button
              type="button"
              className="btn btn-primary hp-act"
              onClick={() => {
                justTapped.current = true;
                setDone(d => ({ ...d, [picked]: true }));
              }}
            >
              {scene.button}
            </button>
          )}
        </div>

        {story && <a className="hp-more" href={story.href}>{story.label}</a>}
      </div>
    </div>
  );
}
