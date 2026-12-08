import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/ProjectCard';
import { PERSON, PROJECTS } from '@/data/portfolio';
import { getProjectsCollectionSchemaGraph, serializeJsonLd } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'Projects & Case Studies',
  description: `Explore full-stack software engineering projects by ${PERSON.name}, including Royal-Spice Restaurant POS, AI Content Generator, Test Easy Quiz System, QRGenPro, and Map My Location.`,
  keywords: [
    'Vineet Krishna Gupta Projects',
    'React.js Portfolio Projects',
    'Restaurant POS System React Node.js',
    'AI Content Generator OpenAI',
    'QR Code Generator React',
    'Full Stack Developer Case Studies',
  ],
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: `Projects & Case Studies | ${PERSON.name}`,
    description: `Full-stack React.js, Next.js, Node.js, and Supabase projects built by ${PERSON.name}.`,
    url: '/projects',
    type: 'website',
  },
};

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(getProjectsCollectionSchemaGraph()),
        }}
      />
      <Navbar />
      <main id="main-content" style={{ paddingTop: '7rem', paddingBottom: '4rem' }}>
        <section className="section" style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
          <div className="container">
            <nav aria-label="Breadcrumb" style={{ marginBottom: '2rem', fontSize: '0.95rem', color: 'var(--muted)' }}>
              <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 500 }}>
                <ArrowLeft size={16} /> Back to Portfolio Home
              </Link>
            </nav>

            <header style={{ maxWidth: '760px', marginBottom: '3.5rem' }}>
              <h1 style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.25rem)', marginBottom: '1rem' }}>
                Featured <span className="gradient-text">Projects</span>
              </h1>
              <p style={{ color: 'var(--muted)', fontSize: '1.1rem', lineHeight: 1.7 }}>
                Production web, mobile, and full-stack software systems built by {PERSON.name} using React.js, Node.js, Supabase, Google Maps API, and OpenAI API.
              </p>
            </header>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '2rem',
              }}
            >
              {PROJECTS.map((project) => (
                <ProjectCard key={project.slug} {...project} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
