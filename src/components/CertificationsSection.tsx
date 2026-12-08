"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '@/data/portfolio';
import styles from './CertificationsSection.module.css';

export default function CertificationsSection() {
  return (
    <section className="section" id="certifications" aria-labelledby="certifications-heading">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 id="certifications-heading" className={styles.title}>
            Licenses &amp; <span className="gradient-text">Certifications</span>
          </h2>
          <div className={styles.line}></div>
        </motion.div>

        <div className={styles.grid}>
          {CERTIFICATIONS.map((cert, index) => (
            <motion.article
              key={cert.title}
              className={`card ${styles.certCard}`}
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className={styles.iconWrapper} aria-hidden="true">
                <Award size={24} />
              </div>
              <div className={styles.content}>
                <h3 className={styles.certTitle}>{cert.title}</h3>
                <p className={styles.issuer}>{cert.issuer}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
