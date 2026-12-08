import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/components/SocialIcons';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import { PERSON, PROJECTS, getProjectBySlug } from '@/data/portfolio';
import { getProjectDetailSchemaGraph, serializeJsonLd } from '@/lib/structured-data';
import styles from './project-detail.module.css';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.description,
    keywords: [
      project.title,
      project.category,
      ...project.tags,
      PERSON.name,
      PERSON.jobTitle,
    ],
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${PERSON.name}`,
      description: project.description,
      url: `/projects/${project.slug}`,
      type: 'article',
      authors: [PERSON.name],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | ${PERSON.name}`,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = PROJECTS.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(getProjectDetailSchemaGraph(project)),
        }}
      />
      <Navbar />
      <main id="main-content" className={styles.pageMain}>
        <div className="container">
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/projects">Projects</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{project.title}</span>
          </nav>

          <article>
            <div className={styles.heroCard}>
              <div>
                <span className={styles.categoryBadge}>{project.category}</span>
                <h1 className={styles.title}>{project.title}</h1>
                <p className={styles.overview}>{project.overview}</p>

                <div className={styles.tags} aria-label="Technologies used">
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className={styles.actions}>
                  {project.liveUrl && (
                    <Button href={project.liveUrl}>
                      Live Demo <ExternalLink size={18} aria-hidden="true" />
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button variant="outline" href={project.githubUrl}>
                      Source Code <GithubIcon size={18} />
                    </Button>
                  )}
                  <Button variant="outline" href="/projects">
                    <ArrowLeft size={18} aria-hidden="true" /> All Projects
                  </Button>
                </div>
              </div>

              <div className={styles.imageFrame}>
                <Image
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  fill
                  priority
                  className={styles.image}
                  sizes="(max-width: 900px) 100vw, 45vw"
                />
              </div>
            </div>

            <div className={styles.detailsGrid}>
              <section className="card" aria-labelledby="highlights-heading">
                <h2 id="highlights-heading" className={styles.sectionHeading}>
                  Key Engineering Highlights
                </h2>
                <ul className={styles.highlightsList}>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </section>

              <aside className="card" aria-labelledby="author-heading">
                <h2 id="author-heading" className={styles.sectionHeading}>
                  Built by {PERSON.name}
                </h2>
                <p className={styles.authorSummary}>
                  {PERSON.jobTitle} based in {PERSON.location.display} with 3+ years of experience delivering full-stack applications in React.js, Next.js, Node.js, and Supabase.
                </p>
                <div className={styles.actions}>
                  <Button href="/#contact">Discuss a Project</Button>
                  <Button variant="outline" href="/">
                    View Full Portfolio
                  </Button>
                </div>
              </aside>
            </div>
          </article>

          <section aria-labelledby="more-projects-heading">
            <h2 id="more-projects-heading" className={styles.relatedHeading}>
              More Projects by <span className="gradient-text">{PERSON.shortName}</span>
            </h2>
            <div className={styles.relatedGrid}>
              {otherProjects.map((item) => (
                <Link key={item.slug} href={`/projects/${item.slug}`} className={`card ${styles.relatedCard}`}>
                  <h3 className={styles.relatedTitle}>{item.title}</h3>
                  <p className={styles.relatedDesc}>{item.description}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
