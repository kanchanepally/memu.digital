// The worlds shown on the front page, and the small coloured label for each.
// The colours are set in app/home.css (one "hp-w-" class per world).

export type WorldKey = 'care' | 'home' | 'work' | 'me' | 'write';

export const WORLD: Record<WorldKey, string> = {
  care: 'Dad’s care',
  home: 'Home',
  work: 'Work',
  me: 'My health',
  write: 'Writing',
};

export function WorldChip({ world }: { world: WorldKey }) {
  return <span className={`hp-chip hp-w-${world}`}>{WORLD[world]}</span>;
}

// The view across every world, which only you see. It has no colour of its own.
export function AllWorldsChip() {
  return <span className="hp-chip hp-chip-all">All my worlds</span>;
}
