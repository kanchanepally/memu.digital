import { Fragment } from 'react';
import Link from 'next/link';
import { Logo } from './Logo';

const LINKS = [
  { href: '/how', label: 'How it works' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/self-host', label: 'Self-host' },
  { href: '/platform', label: 'Platform' },
  { href: '/story', label: 'Story' },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <Logo size={20} showRing={false} />
        <span className="footer-brand-text">memu</span>
      </div>
      <div>Private beta · Built on Solid standards · Open architecture</div>
      <div className="footer-telugu">మేము — &ldquo;we&rdquo; in Telugu</div>
      <nav className="footer-links" aria-label="More about Memu">
        {LINKS.map(l => (
          // The space after each link lets the row break between links on a narrow screen.
          <Fragment key={l.href}><Link href={l.href}>{l.label}</Link>{' '}</Fragment>
        ))}
      </nav>
      <div className="footer-made">
        Made by Hareesh Kanchanepally in Devon, UK.{' '}
        <span>Write to <a href="mailto:hareesh@memu.digital">hareesh@memu.digital</a></span>
      </div>
    </footer>
  );
}
