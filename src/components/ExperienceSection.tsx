"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '@/data/portfolio';
import styles from './ExperienceSection.module.css';

export default function ExperienceSection() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-heading">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 id="experience-heading" className={styles.title}>
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <div className={styles.line}></div>
        </motion.div>

        <div className={styles.timeline}>
          {EXPERIENCES.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.role}`}
              className={styles.timelineItem}
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className={styles.timelineIcon} aria-hidden="true">
                <Briefcase size={20} />
              </div>
              <div className={`card ${styles.experienceCard}`}>
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.role}>{exp.role}</h3>
                    <p className={styles.company}>
                      {exp.company} • {exp.location}
                    </p>
                  </div>
                  <time className={styles.period} dateTime={exp.startDate}>
                    {exp.period}
                  </time>
                </div>
                <ul className={styles.highlights}>
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
