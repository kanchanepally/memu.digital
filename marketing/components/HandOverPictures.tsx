// The small picture Memu made for each thing handed over on the front page.
// Each one is drawn from the short list of made-up facts above it. Styles are in app/home.css.

import type { WorldKey } from './WorldChip';
import { WorldChip } from './WorldChip';

// Dad's care: two readings side by side, and where each line came from.
export function CarePicture() {
  return (
    <>
      <p className="hp-made-title">Kidneys, in plain words</p>
      <svg
        className="hp-pic hp-trend hp-w-care"
        viewBox="0 0 300 86"
        role="img"
        aria-label="Kidney filtering, eGFR: 59 in July, 49 in March"
      >
        <line x1="46" y1="30" x2="254" y2="52" />
        <circle cx="46" cy="30" r="6" />
        <circle cx="254" cy="52" r="6" />
        <text className="hp-v" x="46" y="16" textAnchor="middle">59</text>
        <text className="hp-v" x="254" y="38" textAnchor="middle">49</text>
        <text x="46" y="78" textAnchor="middle">July</text>
        <text x="254" y="78" textAnchor="middle">March</text>
        <text x="150" y="78" textAnchor="middle">kidney filtering</text>
      </svg>
      <ul className="hp-rows">
        <li>His kidneys are filtering less than in July.<small className="hp-from">From the report</small></li>
        <li>He takes a knee painkiller most evenings.<small className="hp-from">From Nikhil, 12 February</small></li>
      </ul>
      <p className="hp-note">A message to Dr Menon, with three questions, is written.</p>
    </>
  );
}

// A day that clashes: one morning as a calendar, three worlds side by side.
// Each block: its world, start and end in hours, its column, and its words.
const MORNING: { world: WorldKey; from: number; to: number; column: number; words: string }[] = [
  { world: 'work', from: 7 + 10 / 60, to: 10, column: 0, words: '7.10 train. Board day, 9 to 5' },
  { world: 'home', from: 8, to: 8.75, column: 1, words: 'Tara’s coach, 8.15' },
  { world: 'care', from: 9, to: 9.75, column: 2, words: 'Dad’s test, 9.00' },
];

// How far down the morning (7 to 10) an hour sits, as a percentage.
const downTheMorning = (hour: number) => ((hour - 7) / 3) * 100;

export function ClashPicture() {
  return (
    <>
      <p className="hp-made-title">Wednesday 10 March</p>
      <div
        className="hp-day"
        role="img"
        aria-label="Between seven and ten: a train at 7.10 for a board day, a school coach at 8.15 and Dad’s test at nine, all needing you"
      >
        {[7, 8, 9, 10].map(hour => (
          <span key={hour} className="hp-day-hour" style={{ top: `${downTheMorning(hour).toFixed(1)}%` }}>
            {hour}
          </span>
        ))}
        {MORNING.map(b => (
          <span
            key={b.words}
            className={`hp-day-block hp-w-${b.world}`}
            style={{
              top: `${downTheMorning(b.from).toFixed(1)}%`,
              // At least as tall as its time; taller if its words need the room.
              minHeight: `${(downTheMorning(b.to) - downTheMorning(b.from)).toFixed(1)}%`,
              left: `${2 + b.column * 33}%`,
            }}
          >
            {b.words}
          </span>
        ))}
      </div>
      <p className="hp-cap">Three places by nine. Here is a way through.</p>
      <ul className="hp-rows">
        <li><WorldChip world="home" />Sam does the coach run.</li>
        <li><WorldChip world="care" />Nikhil rings Mum after the test.</li>
        <li><WorldChip world="work" />You take the 7.10.</li>
      </ul>
    </>
  );
}

// This week's dinners. Some days have a reason, and the world the reason came from.
const DINNERS: { day: string; meal: string; world?: WorldKey; why?: string }[] = [
  { day: 'Mon', meal: 'Dal and rice' },
  { day: 'Tue', meal: 'Fish finger wraps', world: 'home', why: 'Tara swims, so something quick' },
  { day: 'Wed', meal: 'Pasta bake', world: 'work', why: 'You are in London. Sam cooks' },
  { day: 'Thu', meal: 'Chicken traybake' },
  { day: 'Fri', meal: 'Biryani for eight', world: 'home', why: 'Six friends are coming' },
  { day: 'Sat', meal: 'Leftovers' },
  { day: 'Sun', meal: 'Roast' },
];

export function MealsPicture() {
  return (
    <>
      <p className="hp-made-title">This week’s dinners</p>
      <ul className="hp-rows hp-week">
        {DINNERS.map(d => (
          <li key={d.day}>
            <b>{d.day}</b>
            <span>
              {d.meal}
              {d.world && d.why && (
                <small><span className={`hp-dot hp-w-${d.world}`} />{d.why}</small>
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className="hp-note"><b>The basket is filled:</b> 47 items, £118.20. No cod this week, so one gap.</p>
    </>
  );
}

// The car insurance: prices as bars, each as wide as its share of the renewal price.
const RENEWAL = 642;
const QUOTES: { label: string; price: number; kind?: 'old' | 'pick' }[] = [
  { label: 'Your renewal, up £153', price: RENEWAL, kind: 'old' },
  { label: 'Quote 1. Excess £500, twice yours', price: 471 },
  { label: 'Quote 2. The same excess as now', price: 498, kind: 'pick' },
  { label: 'Quote 3. The same excess as now', price: 512 },
];

export function CarPicture() {
  return (
    <>
      <p className="hp-made-title">Three quotes, like for like</p>
      {QUOTES.map(q => (
        <div key={q.label} className="hp-quote">
          <span>{q.label}</span>
          <div
            className={`hp-bar${q.kind ? ` hp-bar-${q.kind}` : ''}`}
            style={{ width: `${Math.round((q.price / RENEWAL) * 100)}%` }}
          >
            £{q.price}
          </div>
        </div>
      ))}
    </>
  );
}

// A half marathon: the long run each week, in miles, for fourteen weeks.
// Weeks 7 and 8 are the Easter holidays, 9 and 10 the weeks around a work trip abroad.
const LONG_RUNS = [3, 4, 5, 6, 7, 8, 8, 9, 6, 6, 10, 11, 7, 13.1];
const weekWorld = (i: number): WorldKey => (i === 6 || i === 7 ? 'home' : i === 8 || i === 9 ? 'work' : 'me');

export function RunPicture() {
  return (
    <>
      <p className="hp-made-title">Fourteen weeks to 13.1 miles</p>
      <svg
        className="hp-pic hp-plan"
        viewBox="0 0 300 118"
        role="img"
        aria-label="The long run for each of fourteen weeks, rising from 3 miles to 13.1, with two lighter weeks around a work trip abroad"
      >
        {LONG_RUNS.map((miles, i) => {
          const height = Math.round((miles / 13.1) * 74);
          const x = 2 + i * 21.4;
          return (
            <g key={i} className={`hp-w-${weekWorld(i)}`}>
              <rect x={x.toFixed(1)} y={92 - height} width="16" height={height} rx="3" />
              {/* A dot under the first three weeks: runs already done. */}
              {i < 3 && <circle cx={(x + 8).toFixed(1)} cy="101" r="3" />}
            </g>
          );
        })}
        <text className="hp-v" x="298" y="12" textAnchor="end">23 May</text>
        <text x="66" y="116">you are here</text>
      </svg>
      <p className="hp-cap">The long run each week. Dots are runs ticked off from your watch.</p>
    </>
  );
}

// The writing bench: how many passages each part of the chapter already has, and where the gaps are.
const CHAPTER_PARTS: { name: string; passages: number }[] = [
  { name: 'The house', passages: 4 },
  { name: 'The station', passages: 2 },
  { name: 'The first winter', passages: 0 },
  { name: 'Letters home', passages: 3 },
  { name: 'What he never said', passages: 0 },
  { name: 'Going back', passages: 0 },
];

export function WritePicture() {
  return (
    <>
      <p className="hp-made-title">Chapter 6: Leaving home</p>
      <ul className="hp-cov hp-w-write">
        {CHAPTER_PARTS.map(p =>
          p.passages ? (
            <li key={p.name}>
              <span>{p.name}</span>
              <span className="hp-cov-bar" style={{ width: p.passages * 24 }} role="img" aria-label={`${p.passages} passages`} />
            </li>
          ) : (
            <li key={p.name} className="hp-gap">
              <span>{p.name}</span>
              <span className="hp-cov-bar" role="img" aria-label="nothing yet" />
            </li>
          ),
        )}
      </ul>
      <p className="hp-cap">Nine passages gathered. Three parts have nothing yet.</p>
      <p className="hp-said">
        “We left before it was light.”
        <small className="hp-from">Interview 4. The speaker is Person-7 to the AI.</small>
      </p>
    </>
  );
}
