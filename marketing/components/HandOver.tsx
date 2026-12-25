'use client';

// The top of the front page: the headline and six moments of a day on the left, and beside them a
// "phone screen" that opens on All my worlds and then walks, by itself, through one day with Memu.
// Memu speaks first in every scene: what it noticed, what it made, what it already knew, and what
// comes back to you. The family and every detail are made up. Styles are in app/home.css.

import {
  useEffect,
  useLayoutEffect,
  useReducer,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { Logo } from './Logo';
import { AllWorldsChip, WorldChip, type WorldKey } from './WorldChip';
import { CarePicture, ClashPicture, MealsPicture, CarPicture, RunPicture, WritePicture } from './HandOverPictures';

type SceneKey = 'clash' | 'car' | 'care' | 'meals' | 'run' | 'write';

interface Scene {
  pick: string;                 // the words on its button
  time: string;                 // when in the day Memu speaks
  world: WorldKey;
  noticed: string;              // what Memu noticed, in its own words
  source: string;               // where that came from
  Picture: () => ReactNode;     // what Memu made
  asked?: { words: string; when: string };  // your own words that the picture came from, if it came from a wish
  knows: [WorldKey, string][];  // what it already knew, and from which world
  back: string;                 // what comes back to you
  button: string;
  after: string;                // what happens after your tap
}

const SCENES: Record<SceneKey, Scene> = {
  clash: {
    pick: 'The trip moved',
    time: '7.05am',
    world: 'home',
    noticed: 'The school moved Tara’s trip to tomorrow. That makes three places to be by nine.',
    source: 'From the school’s email, 6.40 this morning.',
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
  car: {
    pick: 'The renewal came',
    time: '9.40am',
    world: 'home',
    noticed: 'The car insurance renewal came. It is up £153, so I gathered three quotes, like for like.',
    source: 'From the insurer’s email. Under the sheet you signed for renewals.',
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
  care: {
    pick: 'Dad’s report arrived',
    time: '11.20am',
    world: 'care',
    noticed: 'Nikhil added Dad’s kidney report. I read it and set it beside July’s.',
    source: 'From Nikhil’s upload, 11.05 this morning.',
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
  meals: {
    pick: 'The week’s dinners',
    time: '1.15pm',
    world: 'home',
    noticed: 'It is Tuesday and the shop is not done. I planned the week around what is on, and filled the basket.',
    source: 'From ten weeks of what the family really eats.',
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
  run: {
    pick: 'Tomorrow’s run',
    time: '5.30pm',
    world: 'me',
    noticed: 'Tomorrow morning is dry, and you are free until nine. Your long run is due: seven miles.',
    source: 'From your plan, your calendar and the forecast.',
    Picture: RunPicture,
    asked: { words: 'I want to run the half marathon in May.', when: 'You, on 11 February. This plan came from that.' },
    knows: [
      ['work', 'You are in Singapore for a week from 12 April. Those two weeks are lighter, with routes from your hotel.'],
      ['home', 'The Easter holidays: runs move to six in the morning.'],
      ['me', 'Your iron was low in January. A question is on your list for the GP.'],
    ],
    back: 'Hold 6.45 to 8.00 tomorrow for it? Entries close on Friday, and the form is filled.',
    button: 'Hold the time',
    after: 'You pay for the entry yourself. If a week slips, the plan moves. Nothing is counted against you, and there are no scores.',
  },
  write: {
    pick: 'Tonight’s chapter',
    time: '6.55pm',
    world: 'write',
    noticed: 'Seven is held for the chapter. Here is where you left it.',
    source: 'From your interviews, your notes and last Tuesday.',
    Picture: WritePicture,
    knows: [
      ['write', 'Fourteen interviews and two years of your notes.'],
      ['write', 'The theme you circled three times in your morning pages.'],
      ['home', 'Sam has bedtime tonight, so the hour is yours.'],
    ],
    back: 'Start with the first gap?',
    button: 'Start writing',
    after: 'Memu gathers, checks and asks you questions. The writing stays yours.',
  },
};

// The day's order. The phone shows the start screen first (moment 0), then these (moments 1 to 6).
const ORDER: SceneKey[] = ['clash', 'car', 'care', 'meals', 'run', 'write'];

// A world's own page on this site, where the whole story can be tapped through. Add one as each world is ready.
const STORY: Partial<Record<SceneKey, { href: string; label: string }>> = {
  care: { href: '/care', label: 'See the whole story of Dad’s care' },
};

// The start screen: one view across every world, as the app opens. Memu has read what came overnight.
const START_TIME = '7.02am';
const OVERNIGHT = 'Overnight: 31 emails, two letters, one report. Five things are ready.';
const READY: [WorldKey, string][] = [
  ['home', 'The school trip moved to Wednesday. I found a way through.'],
  ['home', 'The car insurance is up £153. Three quotes are in.'],
  ['care', 'Nikhil added Dad’s results. A note for the doctor is ready.'],
  ['me', 'Tomorrow is dry and free till nine. Your long run fits.'],
  ['write', 'Seven tonight is held for the chapter.'],
];

// ─── The play: where the phone is in the day, and how much of a scene is showing ───

type Wish = 'play' | 'pause';

interface Play {
  turn: number;       // goes up each time the phone shows a new screen
  moment: number;     // 0 is the start screen; 1 to 6 are the scenes, in the day's order
  part: number;       // in a scene: 0 only what Memu noticed; 1 what it made, under that; 2 the screen moves down to show all of what it made;
                      // then one more for each thing it knew; last, what comes back.
                      // on the start screen: 0 as it opens; 1 scrolled to its end, if it is longer than the phone
  tapped: boolean;    // the scene's own button has been pressed
  wish: Wish | null;  // what the visitor asked for. null: nothing yet, so it plays unless they prefer no motion
}

type Move =
  | { type: 'tick' }                   // the clock moves it on
  | { type: 'show'; moment: number }   // a choice was pressed: that scene, complete, and stop
  | { type: 'again' }                  // back to the start screen, and play
  | { type: 'wish'; wish: Wish }
  | { type: 'tap' };                   // the scene's own button was pressed

const START: Play = { turn: 0, moment: 0, part: 0, tapped: false, wish: null };

const sceneAt = (moment: number): Scene | null => (moment > 0 ? SCENES[ORDER[moment - 1]] : null);
const lastPart = (scene: Scene | null) => (scene ? 3 + scene.knows.length : 1);

function move(play: Play, m: Move): Play {
  switch (m.type) {
    case 'tick': {
      if (play.part < lastPart(sceneAt(play.moment))) return { ...play, part: play.part + 1 };
      const moment = (play.moment + 1) % (ORDER.length + 1);
      return { ...play, turn: play.turn + 1, moment, part: 0, tapped: false };
    }
    case 'show': {
      const scene = sceneAt(m.moment);
      if (!scene) return play;
      return { turn: play.turn + 1, moment: m.moment, part: lastPart(scene), tapped: false, wish: 'pause' };
    }
    case 'again':
      return { ...START, turn: play.turn + 1, wish: 'play' };
    case 'wish':
      return { ...play, wish: m.wish };
    case 'tap':
      return { ...play, tapped: true, wish: 'pause' };
  }
}

// How long the phone stays as it is before the clock moves it on, in milliseconds.
// A scene takes just under seven seconds, and one whole day about 45.
function stay(play: Play): number {
  const scene = sceneAt(play.moment);
  if (!scene) return play.part === 0 ? 1100 : 2400;   // the start screen: three and a half seconds in all, most of it at its end
  const last = lastPart(scene);
  if (play.part === 0) return 450;                     // what Memu noticed; what it made follows at once
  if (play.part === 1) return 1450;                    // the two are read together, Memu's words still at the top
  if (play.part === 2) return 1250;                    // the screen has moved down, if it had to: a look at all of what it made
  if (play.part < last - 1) return 400;                // between the things it knew
  if (play.part === last - 1) return 450;              // then what comes back
  return 2500;                                         // the finished scene, held to be read
}

// ─── What the browser can tell us ───

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const never = () => false;

const prefersLessMotion = () => window.matchMedia(REDUCED_MOTION).matches;
function watchMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

const tabIsHidden = () => document.hidden;
function watchTab(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange);
  return () => document.removeEventListener('visibilitychange', onChange);
}

// True when focus arrived by keyboard (the browser would draw a focus ring), not by a click or a tap.
function arrivedByKeyboard(el: Element): boolean {
  try {
    return el.matches(':focus-visible');
  } catch {
    return true;
  }
}

// ─── Scrolling inside the phone, never the page ───

const EDGE = 20; // the room left under the newest part, the same as the padding at the foot of the screen
const PULL = 12; // how firmly the screen is drawn to where it is going: nine tenths of the way in a third of a second

// How far down the phone's content an element starts.
function topInside(box: HTMLElement, el: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== box) {
    top += node.offsetTop;
    node = node.offsetParent instanceof HTMLElement ? node.offsetParent : null;
  }
  return top;
}

// One movement of the phone's content, which can be given a new end while it is still moving.
// Parts that arrive close together then read as one glide, not a row of small jumps,
// and it moves the same way in every browser.
interface Glide {
  to: (box: HTMLElement, top: number) => void;
  stop: () => void;
}

function makeGlide(): Glide {
  let frame = 0;
  let box: HTMLElement | null = null;
  let end = 0;      // where it is going
  let at = 0;       // where it is
  let speed = 0;    // pixels a second
  let last = 0;

  const step = (now: number) => {
    frame = 0;
    if (!box) return;
    const dt = Math.min(0.034, Math.max(0, (now - last) / 1000));
    last = now;
    // A spring with no bounce: it sets off gently, and slows as it arrives.
    speed += (PULL * PULL * (end - at) - 2 * PULL * speed) * dt;
    at += speed * dt;
    if (Math.abs(end - at) < 0.5 && Math.abs(speed) < 6) {
      box.scrollTop = end;
      speed = 0;
      return;
    }
    box.scrollTop = at;
    frame = requestAnimationFrame(step);
  };

  return {
    to(el, top) {
      if (!frame || el !== box) {
        box = el;
        at = el.scrollTop;
        speed = 0;
        last = performance.now();
      }
      end = top;
      if (!frame) frame = requestAnimationFrame(step);
    },
    stop() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      speed = 0;
    },
  };
}

// Scroll the phone's content down until this element shows: its end, or its start if it is taller than the screen.
function bringUp(box: HTMLElement, el: HTMLElement, glide: Glide) {
  const room = box.clientHeight;
  const top = topInside(box, el);
  const wanted = el.offsetHeight + 2 * EDGE > room ? top - EDGE : top + el.offsetHeight + EDGE - room;
  const to = Math.min(wanted, box.scrollHeight - room);
  if (to <= box.scrollTop) return;
  if (prefersLessMotion()) {
    glide.stop();
    box.scrollTop = to;
  } else {
    glide.to(box, to);
  }
}

// `children` is the headline and lead paragraph, which sit above the six moments of the day.
export function HandOver({ children }: { children: ReactNode }) {
  const [play, dispatch] = useReducer(move, START);
  const lessMotion = useSyncExternalStore(watchMotion, prefersLessMotion, never);
  const tabHidden = useSyncExternalStore(watchTab, tabIsHidden, never);
  const [inView, setInView] = useState(false);          // enough of the phone is on screen
  const [pointerOver, setPointerOver] = useState(false);
  const [focusInside, setFocusInside] = useState(false);

  const screen = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const after = useRef<HTMLParagraphElement>(null);
  const justTapped = useRef(false);
  const turnShown = useRef(0);
  const glide = useRef<Glide | null>(null);

  const scene = sceneAt(play.moment);
  const sceneKey = scene ? ORDER[play.moment - 1] : null;
  const story = sceneKey ? STORY[sceneKey] : undefined;

  // It plays unless the visitor paused it, or prefers no motion and has not pressed Play.
  // It waits while the phone is off screen, the tab is hidden, the pointer is over it or the keyboard is inside it.
  const wanted = play.wish ? play.wish === 'play' : !lessMotion;
  const playing = wanted && inView && !tabHidden && !pointerOver && !focusInside;

  // The clock: one step at a time, so stopping it leaves the phone exactly as it is.
  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => dispatch({ type: 'tick' }), stay(play));
    return () => window.clearTimeout(id);
  }, [playing, play]);

  // Is at least half the phone on screen, below the menu (the 76px)?
  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const watcher = new IntersectionObserver(
      entries => {
        const latest = entries[entries.length - 1];
        setInView(latest.intersectionRatio >= 0.5);
      },
      { threshold: 0.5, rootMargin: '-76px 0px 0px 0px' },
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  // A new screen starts at its top. After that, each part that arrives is scrolled into view
  // inside the phone, as a person would scroll it. The page itself never moves.
  useLayoutEffect(() => {
    const box = scroller.current;
    if (!box) return;
    const moving = (glide.current ??= makeGlide());
    if (turnShown.current !== play.turn) {
      turnShown.current = play.turn;
      moving.stop();
      box.scrollTop = 0;
      return;
    }
    if (play.part === 0) return; // as a screen opens (and on load), it stays at its top
    const parts = box.querySelectorAll<HTMLElement>('[data-part]');
    if (parts.length) bringUp(box, parts[parts.length - 1], moving);
  }, [play.turn, play.part]);

  // After the tap, the button gives way to a sentence. Show it, and move focus to it so a screen reader reads it.
  useEffect(() => {
    if (justTapped.current) {
      justTapped.current = false;
      if (scroller.current && after.current) bringUp(scroller.current, after.current, (glide.current ??= makeGlide()));
      after.current?.focus({ preventScroll: true });
    }
  }, [play.tapped]);

  // Nothing is left moving when the reader goes to another page.
  useEffect(() => () => glide.current?.stop(), []);

  const onPointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') setPointerOver(true);
  };
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    if (arrivedByKeyboard(e.target)) setFocusInside(true);
  };
  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setFocusInside(false);
  };
  // Once it has stopped, the visitor's own scrolling wins over a movement that is still finishing.
  const letGo = () => {
    if (!playing) glide.current?.stop();
  };

  return (
    <div className="hp-lead">
      <div className="hp-words">
        {children}
        <div className="eyebrow hp-picks-label" id="hp-picks-label">A day with Memu</div>
        <div className="hp-picks" role="group" aria-labelledby="hp-picks-label">
          {ORDER.map((key, i) => (
            <button
              key={key}
              type="button"
              className="hp-pill"
              aria-pressed={key === sceneKey}
              onClick={() => dispatch({ type: 'show', moment: i + 1 })}
            >
              {SCENES[key].pick}
            </button>
          ))}
        </div>
      </div>

      <div className="hp-phone">
        <div
          className="hp-screen"
          role="group"
          aria-label="A phone showing Memu through one made-up day"
          ref={screen}
          onPointerEnter={onPointerEnter}
          onPointerLeave={() => setPointerOver(false)}
          onFocus={onFocus}
          onBlur={onBlur}
        >
          <div className="hp-screen-head">
            <p className="hp-when mono">{scene ? scene.time : START_TIME}</p>
            <div className="hp-screen-top">
              <span className="hp-screen-brand">
                <Logo size={24} showRing={false} />
                <span className="brand-wordmark" style={{ fontSize: 19 }}>memu</span>
              </span>
              {scene ? <WorldChip world={scene.world} /> : <AllWorldsChip />}
            </div>
          </div>

          {/* While it plays, the phone scrolls itself and a swipe moves the page. Once it stops, the visitor can scroll inside. */}
          <div
            className="hp-scroll"
            ref={scroller}
            tabIndex={0}
            role="group"
            aria-label="On the phone’s screen"
            data-free={!playing}
            onWheel={letGo}
            onTouchStart={letGo}
            onKeyDown={letGo}
          >
            <div key={play.turn} className={`hp-page${scene ? '' : ' hp-all'}${play.turn > 0 ? ' hp-part' : ''}`}>
              {scene ? (
                <>
                  {/* Memu speaks first: what it noticed, and where that came from. */}
                  <p className="hp-label">Memu noticed</p>
                  <p className="hp-noticed">{scene.noticed}</p>
                  <p className="hp-cap">{scene.source}</p>

                  {/* What it made arrives under Memu's words. Only a moment later does the screen move down to show all of it. */}
                  {play.part >= 1 && (
                    <div className="hp-panel hp-part" data-part={play.part >= 2 ? true : undefined}>
                      <p className="hp-label">Memu made this</p>
                      <scene.Picture />
                      {scene.asked && (
                        <p className="hp-said">
                          “{scene.asked.words}”
                          <small className="hp-from">{scene.asked.when}</small>
                        </p>
                      )}
                    </div>
                  )}

                  {play.part >= 3 && (
                    <>
                      <p className="hp-label hp-knows-label hp-part">It already knew</p>
                      <ul className="hp-rows">
                        {scene.knows.slice(0, play.part - 2).map(([world, fact]) => (
                          <li key={fact} className="hp-part" data-part><WorldChip world={world} />{fact}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  {play.part >= lastPart(scene) && (
                    <>
                      <div className="hp-panel hp-part" data-part>
                        <p className="hp-label hp-label-brand">Comes back to you</p>
                        <p className="hp-back">{scene.back}</p>
                        {play.tapped ? (
                          <p className="hp-note" tabIndex={-1} ref={after}>{scene.after}</p>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-primary hp-act"
                            onClick={() => {
                              justTapped.current = true;
                              dispatch({ type: 'tap' });
                            }}
                          >
                            {scene.button}
                          </button>
                        )}
                      </div>
                      {story && <a className="hp-more hp-part" data-part href={story.href}>{story.label}</a>}
                    </>
                  )}
                </>
              ) : (
                <>
                  <p className="hp-hello">Good morning, Deepa.</p>
                  <p className="hp-cap">Tuesday 9 March. Only you see this.</p>
                  <p className="hp-cap">{OVERNIGHT}</p>

                  <p className="hp-label hp-label-brand hp-knows-label">Ready for you</p>
                  <ul className="hp-rows">
                    {READY.map(([world, line], i) => (
                      <li key={line} data-part={i === READY.length - 1 ? true : undefined}><WorldChip world={world} />{line}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>

          {/* On the start screen, a picture of the box you type in (not a working one) stays at the foot. */}
          {!scene && (
            <div key={play.turn} className={play.turn > 0 ? 'hp-screen-foot hp-part' : 'hp-screen-foot'}>
              <p className="hp-ask">What can I take off your hands?</p>
            </div>
          )}
        </div>

        <div className="hp-controls" role="group" aria-label="The walk-through on the phone">
          <button
            type="button"
            className="btn btn-secondary hp-control hp-control-toggle"
            aria-label={wanted ? 'Pause the walk-through' : 'Play the walk-through'}
            onClick={() => dispatch({ type: 'wish', wish: wanted ? 'pause' : 'play' })}
          >
            {wanted ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className="btn btn-secondary hp-control"
            aria-label="Play again from the start"
            onClick={() => dispatch({ type: 'again' })}
          >
            Play again
          </button>
        </div>
      </div>
    </div>
  );
}
