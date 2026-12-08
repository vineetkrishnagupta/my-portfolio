import React from 'react';
import { PERSON } from '@/data/portfolio';
import Button from './Button';

export default function ContactSection() {
  return (
    <section
      className="section"
      id="contact"
      aria-labelledby="contact-heading"
      style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}
    >
      <div className="container">
        <h2 id="contact-heading" style={{ fontSize: 'clamp(2.5rem, 4vw, 3rem)', marginBottom: '1rem' }}>
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2.5rem' }}>
          I&apos;m based in {PERSON.location.display} and currently open to full-stack engineering opportunities and collaborations.
          Whether you have a React.js, Next.js, or Node.js project in mind or just want to say hi, feel free to reach out!
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Button
            href={`mailto:${PERSON.email}`}
            ariaLabel={`Email ${PERSON.name} at ${PERSON.email}`}
            style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}
          >
            Say Hello
          </Button>
          <Button
            variant="outline"
            href={PERSON.whatsappUrl}
            ariaLabel={`Message ${PERSON.name} on WhatsApp`}
            style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}
          >
            WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
