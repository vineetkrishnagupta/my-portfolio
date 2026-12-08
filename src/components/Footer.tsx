import React from 'react';
import Link from 'next/link';
import { NAV_LINKS, PERSON } from '@/data/portfolio';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Footer() {
  return (
    <footer style={{ padding: '2.5rem 0', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        <nav aria-label="Footer navigation" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.25rem', fontSize: '0.9rem', color: 'var(--muted)' }}>
          {NAV_LINKS.map((link) => (
            <Link key={link.name} href={link.href}>
              {link.name}
            </Link>
          ))}
          <Link href="/projects">All Projects</Link>
          <a href={PERSON.resumePath} download="vineet-krishna-gupta-resume.pdf">
            Resume
          </a>
        </nav>

        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a
            href={PERSON.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${PERSON.name} on GitHub`}
            style={{ color: 'var(--muted)' }}
          >
            <GithubIcon size={24} />
          </a>
          <a
            href={PERSON.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${PERSON.name} on LinkedIn`}
            style={{ color: 'var(--muted)' }}
          >
            <LinkedinIcon size={24} />
          </a>
        </div>

        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
          Designed &amp; Built by <span className="gradient-text">{PERSON.name}</span> • {PERSON.jobTitle} in {PERSON.location.display}
        </p>
      </div>
    </footer>
  );
}
