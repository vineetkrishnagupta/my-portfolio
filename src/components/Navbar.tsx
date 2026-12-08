"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSON } from '@/data/portfolio';
import { ThemeToggle } from './ThemeToggle';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''} glass`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo} aria-label={`${PERSON.name} Home`}>
          <span className="gradient-text">Vineet.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className={styles.navLink}>
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={PERSON.resumePath}
                download="vineet-krishna-gupta-resume.pdf"
                className="btn btn-outline"
                style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>

        {/* Global Actions */}
        <div className={styles.mobileActions}>
          <ThemeToggle />
          <button
            className={styles.mobileMenuBtn}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <nav id="mobile-navigation" className={`${styles.mobileNav} glass`} aria-label="Mobile navigation">
          <ul className={styles.mobileNavList}>
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={styles.mobileNavLink}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={PERSON.resumePath}
                download="vineet-krishna-gupta-resume.pdf"
                className="btn btn-outline"
                style={{ display: 'flex', justifyContent: 'center', marginTop: '0.5rem', width: '100%' }}
                onClick={() => setIsMenuOpen(false)}
              >
                Download Resume
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
