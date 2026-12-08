import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  imageAlt?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export default function ProjectCard({
  slug,
  title,
  description,
  tags,
  imageUrl,
  imageAlt,
  githubUrl,
  liveUrl,
}: ProjectCardProps) {
  const detailHref = `/projects/${slug}`;

  return (
    <article className={`card ${styles.projectCard}`}>
      <Link href={detailHref} className={styles.imageContainer} aria-label={`Read ${title} case study`}>
        <div className={styles.imageWrapper}>
          <Image
            src={imageUrl}
            alt={imageAlt || title}
            fill
            className={styles.image}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>

      <div className={styles.content}>
        <h3 className={styles.title}>
          <Link href={detailHref} className={styles.titleLink}>
            {title}
          </Link>
        </h3>
        <p className={styles.description}>{description}</p>

        <div className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className={styles.linksRow}>
          <div className={styles.links}>
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
                aria-label={`${title} GitHub repository`}
              >
                <GithubIcon size={20} />
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
                aria-label={`${title} live demo`}
              >
                <ExternalLink size={20} aria-hidden="true" />
              </a>
            )}
          </div>
          <Link href={detailHref} className={styles.caseStudyLink}>
            Case Study <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
