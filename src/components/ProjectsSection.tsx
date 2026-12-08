"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio';
import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <motion.div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
            marginBottom: '3rem',
          }}
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexGrow: 1 }}>
            <h2 id="projects-heading" style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', whiteSpace: 'nowrap' }}>
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div style={{ height: '1px', background: 'var(--border)', flexGrow: 1, maxWidth: '300px' }}></div>
          </div>
          <Link
            href="/projects"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--primary)',
              fontWeight: 600,
              fontSize: '0.95rem',
            }}
          >
            All Case Studies <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '2rem',
          }}
        >
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
