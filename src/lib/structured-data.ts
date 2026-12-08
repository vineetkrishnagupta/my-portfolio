import {
  CERTIFICATIONS,
  EDUCATION,
  PERSON,
  PROJECTS,
  SITE_URL,
  type ProjectItem,
} from '@/data/portfolio';

/**
 * Serialize JSON-LD safely by escaping `<` to prevent script tag breakouts.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function getRootSchemaGraph() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: PERSON.name,
        alternateName: PERSON.shortName,
        url: SITE_URL,
        image: `${SITE_URL}${PERSON.profileImage}`,
        jobTitle: PERSON.jobTitle,
        description: PERSON.summary,
        email: `mailto:${PERSON.email}`,
        worksFor: {
          '@type': 'Organization',
          name: PERSON.company.name,
          address: {
            '@type': 'PostalAddress',
            addressLocality: PERSON.location.locality,
            addressRegion: PERSON.location.region,
            addressCountry: PERSON.location.country,
          },
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: PERSON.location.locality,
          addressRegion: PERSON.location.region,
          postalCode: PERSON.location.postalCode,
          addressCountry: PERSON.location.country,
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: EDUCATION[0].school,
          address: {
            '@type': 'PostalAddress',
            addressLocality: EDUCATION[0].location,
            addressRegion: 'Uttar Pradesh',
            addressCountry: 'IN',
          },
        },
        hasCredential: CERTIFICATIONS.map((cert) => ({
          '@type': 'EducationalOccupationalCredential',
          name: cert.title,
          credentialCategory: 'certificate',
          recognizedBy: {
            '@type': 'Organization',
            name: cert.recognizedBy,
          },
        })),
        knowsAbout: [...PERSON.knowsAbout],
        sameAs: [PERSON.social.github, PERSON.social.linkedin],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: SITE_URL,
        name: `${PERSON.name} Portfolio`,
        description: PERSON.summary,
        inLanguage: 'en',
        publisher: {
          '@id': personId,
        },
      },
    ],
  };
}

export function getHomePageSchemaGraph() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: `${PERSON.name} | ${PERSON.jobTitle}`,
        description: PERSON.summary,
        inLanguage: 'en',
        isPartOf: {
          '@id': websiteId,
        },
        mainEntity: {
          '@id': personId,
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#projects`,
        name: `Featured Software Projects by ${PERSON.name}`,
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: project.title,
            applicationCategory: 'WebApplication',
            operatingSystem: 'Web',
            description: project.description,
            url: `${SITE_URL}/projects/${project.slug}`,
            image: project.imageUrl,
            keywords: project.tags.join(', '),
            author: {
              '@id': personId,
            },
          },
        })),
      },
    ],
  };
}

export function getProjectsCollectionSchemaGraph() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const pageUrl = `${SITE_URL}/projects`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Projects | ${PERSON.name}`,
        description: `Featured full-stack React.js, Next.js, Node.js, and Supabase software projects built by ${PERSON.name}.`,
        inLanguage: 'en',
        isPartOf: { '@id': websiteId },
        about: { '@id': personId },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function getProjectDetailSchemaGraph(project: ProjectItem) {
  const personId = `${SITE_URL}/#person`;
  const projectUrl = `${SITE_URL}/projects/${project.slug}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${projectUrl}#software`,
        name: project.title,
        applicationCategory: 'WebApplication',
        operatingSystem: 'Web',
        description: project.overview,
        url: projectUrl,
        image: project.imageUrl,
        keywords: project.tags.join(', '),
        sameAs: [project.liveUrl, project.githubUrl].filter(Boolean),
        author: {
          '@id': personId,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: `${SITE_URL}/projects`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
    ],
  };
}
