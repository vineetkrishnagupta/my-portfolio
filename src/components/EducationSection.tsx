"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '@/data/portfolio';
import styles from './EducationSection.module.css';

export default function EducationSection() {
  return (
    <section className="section" id="education" aria-labelledby="education-heading">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 id="education-heading" className={styles.title}>
            Academic <span className="gradient-text">Background</span>
          </h2>
          <div className={styles.line}></div>
        </motion.div>

        <div className={styles.grid}>
          {EDUCATION.map((edu, index) => (
            <motion.article
              key={edu.degree}
              className={`card ${styles.eduCard}`}
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className={styles.eduIcon} aria-hidden="true">
                <GraduationCap size={24} />
              </div>
              <h3 className={styles.degree}>{edu.degree}</h3>
              <p className={styles.school}>{edu.school}</p>
              <p className={styles.meta}>
                {edu.location} • <time>{edu.period}</time>
              </p>
              <ul className={styles.details}>
                {edu.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
