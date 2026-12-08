import { PERSON, PROJECTS, getProjectBySlug } from '@/data/portfolio';
import { OG_SIZE, renderOgCard } from '@/lib/og-card';

export const alt = `${PERSON.name} Project Case Study`;
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return renderOgCard({
      eyebrow: 'Project Case Study',
      title: PERSON.name,
      subtitle: PERSON.summary,
      tags: ['React.js', 'Next.js', 'Node.js', 'Supabase'],
    });
  }

  return renderOgCard({
    eyebrow: `${project.category} • ${PERSON.name}`,
    title: project.title,
    subtitle: project.description,
    tags: project.tags,
  });
}
