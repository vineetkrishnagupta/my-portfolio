import { PERSON } from '@/data/portfolio';
import { OG_SIZE, renderOgCard } from '@/lib/og-card';

export const alt = `${PERSON.name} — ${PERSON.jobTitle}`;
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return renderOgCard({
    eyebrow: `${PERSON.jobTitle} • 3+ Years Experience`,
    title: PERSON.name,
    subtitle:
      'Building fast, scalable web & mobile applications with React.js, Next.js, Node.js, TypeScript, and Supabase.',
    tags: ['React.js', 'Next.js', 'Node.js', 'TypeScript', 'Supabase'],
  });
}
