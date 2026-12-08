"use client";

import React from 'react';
import Image from 'next/image';
import { BookOpen, Code2, Cpu, Database, Layout, Server, Smartphone, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';
import { PERSON } from '@/data/portfolio';
import styles from './AboutSection.module.css';

const skillCategories = [
  {
    name: 'Languages',
    icon: <Code2 size={24} aria-hidden="true" />,
    items: ['JavaScript (ES6+)', 'TypeScript', 'Java', 'C/C++', 'Python', 'PHP'],
  },
  {
    name: 'Frontend',
    icon: <Layout size={24} aria-hidden="true" />,
    items: ['React.js', 'Next.js', 'Ionic', 'Tailwind', 'Bootstrap 5', 'Vite'],
  },
  {
    name: 'Backend',
    icon: <Server size={24} aria-hidden="true" />,
    items: ['Node.js', 'Express.js', 'Laravel', 'Flask', 'Django'],
  },
  {
    name: 'Databases',
    icon: <Database size={24} aria-hidden="true" />,
    items: ['PostgreSQL', 'MySQL', 'Supabase', 'MongoDB'],
  },
  {
    name: 'Mobile / Hybrid',
    icon: <Smartphone size={24} aria-hidden="true" />,
    items: ['Ionic & Capacitor', 'React Native (CLI)', 'Electron.js'],
  },
  {
    name: 'Core Concepts',
    icon: <BookOpen size={24} aria-hidden="true" />,
    items: ['DSA', 'OOP', 'OS', 'Networking', 'Security'],
  },
  {
    name: 'Tools',
    icon: <Wrench size={24} aria-hidden="true" />,
    items: ['Git', 'Postman', 'VS Code', 'Axios', 'cPanel', 'SFTP'],
  },
  {
    name: 'Other',
    icon: <Cpu size={24} aria-hidden="true" />,
    items: ['REST APIs', 'JWT Auth', 'Performance Opt.', 'Software Testing'],
  },
];

export default function AboutSection() {
  const slideUp = {
    rest: { y: 16 },
    visible: { y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className={`section ${styles.about}`} id="about" aria-labelledby="about-heading">
      <div className="container">
        <motion.div
          className={styles.header}
          initial="rest"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={slideUp}
        >
          <h2 id="about-heading" className={styles.title}>
            About <span className="gradient-text">Me</span>
          </h2>
          <div className={styles.line}></div>
        </motion.div>

        <div className={styles.mainGrid}>
          <motion.div
            className={styles.imageSide}
            initial="rest"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={slideUp}
          >
            <div className={styles.imageContainer}>
              <Image
                src={PERSON.profileImage}
                alt={`${PERSON.name} — ${PERSON.jobTitle} based in ${PERSON.location.display}`}
                width={400}
                height={500}
                sizes="(max-width: 992px) 320px, 400px"
                className={styles.featuredImage}
              />
              <div className={styles.imageBorder} aria-hidden="true"></div>
            </div>
          </motion.div>

          <motion.div
            className={styles.contentSide}
            initial="rest"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={slideUp}
          >
            <p className={styles.text}>
              I&apos;m {PERSON.name}, a passionate Full Stack Developer based in {PERSON.location.display} with over 3 years of experience crafting beautiful and performant web applications.
              I love turning complex problems into simple, elegant solutions.
            </p>
            <p className={styles.text}>
              Adept at delivering clean, maintainable code and intuitive user experiences across React.js, Next.js, Node.js, and Supabase, I focus on leveraging technology
              to solve real-world problems and continuously enhancing development practices.
            </p>

            <p className={styles.techTitle}>Core technologies I work with:</p>
            <ul className={styles.techList}>
              <li>JavaScript (ES6+) &amp; TypeScript</li>
              <li>React.js &amp; Next.js</li>
              <li>Node.js &amp; Express.js</li>
              <li>Supabase &amp; PostgreSQL</li>
              <li>Bootstrap 5</li>
              <li>Tailwind CSS</li>
            </ul>
          </motion.div>
        </div>

        <div className={styles.skillsGrid}>
          {skillCategories.map((category) => (
            <motion.article
              key={category.name}
              className={`card ${styles.skillCard}`}
              initial="rest"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={slideUp}
            >
              <div className={styles.categoryHeader}>
                <div className={styles.skillIcon}>{category.icon}</div>
                <h3 className={styles.skillName}>{category.name}</h3>
              </div>
              <div className={styles.skillItems}>
                {category.items.map((skill) => (
                  <span key={skill} className={styles.skillPill}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
