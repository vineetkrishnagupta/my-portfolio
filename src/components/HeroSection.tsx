"use client";

import React from 'react';
import Button from './Button';
import { ArrowRight, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { PERSON } from '@/data/portfolio';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero} id="home" aria-label="Introduction">
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.pulse} aria-hidden="true"></span>
            Available for new opportunities • {PERSON.location.display}
          </div>

          <h1 className={styles.heading}>
            <span className={styles.introText}>Hi, I&apos;m</span>
            <span className={styles.name}>{PERSON.name}</span>
            <span className={styles.roleTitle}>{PERSON.jobTitle}</span>
          </h1>

          <p className={styles.title}>
            Crafting digital <span className="gradient-text">excellence</span> with every line of code.
          </p>

          <p className={styles.subtitle}>
            {PERSON.jobTitle} with 3+ years of experience building fast, accessible, and scalable web &amp; mobile applications using React.js, Next.js, Node.js, TypeScript, and Supabase.
          </p>

          <div className={styles.actions}>
            <Button href="/#projects" className={styles.btnPrimary}>
              Explore Projects <ArrowRight size={20} aria-hidden="true" />
            </Button>
            <Button variant="outline" href="/#contact" className={styles.btnOutline}>
              Get In Touch <Mail size={20} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <motion.div
          className={styles.visual}
          initial={{ y: 18 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.glow} aria-hidden="true"></div>
          <div className={styles.cardContainer}>
            <div className={`glass ${styles.codeCard}`}>
              <div className={styles.windowHeader}>
                <div className={styles.dots} aria-hidden="true">
                  <div className={styles.dot} style={{ backgroundColor: '#ff5f56' }}></div>
                  <div className={styles.dot} style={{ backgroundColor: '#ffbd2e' }}></div>
                  <div className={styles.dot} style={{ backgroundColor: '#27c93f' }}></div>
                </div>
                <div className={styles.windowTitle}>vineet.ts</div>
              </div>
              <div className={styles.codeContent}>
                <pre>
                  <code>
                    <span className={styles.keyword}>interface</span> <span className={styles.type}>Developer</span> {'{'}{'\n'}
                    {'  '}name: <span className={styles.string}>string</span>;{'\n'}
                    {'  '}role: <span className={styles.string}>string</span>;{'\n'}
                    {'  '}focus: <span className={styles.string}>string[]</span>;{'\n'}
                    {'}'}{'\n\n'}
                    <span className={styles.keyword}>const</span> <span className={styles.variable}>vineet</span>: <span className={styles.type}>Developer</span> = {'{'}{'\n'}
                    {'  '}name: <span className={styles.string}>&apos;Vineet K. Gupta&apos;</span>,{'\n'}
                    {'  '}role: <span className={styles.string}>&apos;Full Stack Dev&apos;</span>,{'\n'}
                    {'  '}focus: [<span className={styles.string}>&apos;React&apos;</span>, <span className={styles.string}>&apos;Next.js&apos;</span>, <span className={styles.string}>&apos;Node.js&apos;</span>]{'\n'}
                    {'}'};
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
