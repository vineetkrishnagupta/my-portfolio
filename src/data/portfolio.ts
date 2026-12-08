export const SITE_URL = 'https://vineet-krishna-gupta.vercel.app';

export const PERSON = {
  name: 'Vineet Krishna Gupta',
  shortName: 'Vineet K. Gupta',
  jobTitle: 'Full Stack Developer',
  tagline: 'Crafting digital excellence with every line of code.',
  summary:
    'Full Stack Developer in Agra, India with 3+ years of experience building fast, scalable web and mobile applications with React.js, Next.js, Node.js, TypeScript, and Supabase.',
  email: 'vineetkrishnagupta@gmail.com',
  whatsappUrl: 'https://wa.me/916394512899',
  resumePath: '/vineet-krishna-gupta-resume.pdf',
  profileImage: '/profile-imgs.png',
  location: {
    locality: 'Agra',
    region: 'Uttar Pradesh',
    postalCode: '282001',
    country: 'IN',
    display: 'Agra, India',
  },
  company: {
    name: 'Vyqda Technologies',
    location: 'Agra, Uttar Pradesh, India',
  },
  social: {
    github: 'https://github.com/vineetkrishnagupta',
    linkedin: 'https://www.linkedin.com/in/vineet-krishna-gupta-6989a5209',
  },
  knowsAbout: [
    'Full Stack Development',
    'JavaScript (ES6+)',
    'TypeScript',
    'React.js',
    'Next.js',
    'Node.js',
    'Express.js',
    'Supabase',
    'PostgreSQL',
    'MySQL',
    'SQLite',
    'MongoDB',
    'Laravel',
    'Python',
    'Flask',
    'Django',
    'Ionic',
    'Capacitor',
    'React Native',
    'Electron.js',
    'REST APIs',
    'Tailwind CSS',
    'Bootstrap 5',
    'JWT Authentication',
    'Performance Optimization',
  ],
} as const;

export const NAV_LINKS = [
  { name: 'About', href: '/#about' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Education', href: '/#education' },
  { name: 'Certs', href: '/#certifications' },
  { name: 'Contact', href: '/#contact' },
] as const;

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  description: string;
  overview: string;
  highlights: string[];
  tags: string[];
  imageUrl: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'royal-spice-restaurant-pos',
    title: 'Royal-Spice (Restaurant POS)',
    category: 'Full-Stack POS Ecosystem',
    description:
      'A full-featured Restaurant POS system that streamlines order management, billing, and operations. Includes dynamic cart handling with variants and addons, real-time order tracking, and GST calculations.',
    overview:
      'Engineered a scalable multi-platform Restaurant POS ecosystem across Web, Mobile, and Desktop to manage end-to-end restaurant operations—from QR-based contactless ordering to dynamic cart state, GST billing, and printing.',
    highlights: [
      'Engineered a scalable multi-platform Restaurant POS ecosystem across Web, Mobile, and Desktop',
      'Enabled offline-first architecture using SQLite with seamless cloud synchronization via Supabase',
      'Implemented QR-based contactless ordering and dynamic variant/addon pricing state management',
      'Built role-based authentication and permission controls for Admin, Staff, and Super Admin',
      'Delivered end-to-end order lifecycle management covering order intake, billing, GST, printing, and delivery',
      'Developed cross-platform apps using React Native and Electron for wider device accessibility',
    ],
    tags: ['React.js', 'Node.js', 'Supabase', 'Bootstrap', 'REST API'],
    imageUrl:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2070&auto=format&fit=crop',
    imageAlt: 'Royal-Spice Restaurant POS order management and billing system interface',
    githubUrl: 'https://github.com/vineetkrishnagupta/Royal-Spice',
    liveUrl: 'https://royalspice-eight.vercel.app/blog',
  },
  {
    slug: 'ai-content-generator',
    title: 'AI Content Generator',
    category: 'AI & SaaS Web Application',
    description:
      'A full-stack AI-powered content generation platform built using ChatGPT API. Enables real-time content creation with scalable APIs, cloud storage, and an intuitive interface.',
    overview:
      'Built an end-to-end AI-powered content creation platform integrating the ChatGPT / OpenAI API with scalable Node.js backend endpoints and Supabase cloud storage for user history and generated copy.',
    highlights: [
      'Engineered an AI-based content generation platform leveraging the ChatGPT / OpenAI API',
      'Developed end-to-end frontend, backend, and database architecture for real-time content creation',
      'Integrated Supabase cloud database for storing generated content and user workspace data',
      'Built scalable REST APIs designed to handle high-frequency content generation requests',
      'Delivered an intuitive user interface for instant AI-driven writing workflows',
    ],
    tags: ['React.js', 'Node.js', 'OpenAI API', 'Supabase', 'REST API'],
    imageUrl:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop',
    imageAlt: 'AI Content Generator full-stack React and OpenAI API platform',
    githubUrl: 'https://github.com/vineetkrishnagupta',
  },
  {
    slug: 'test-easy-quiz-system',
    title: 'Test Easy (Quiz System)',
    category: 'EdTech & Assessment Platform',
    description:
      'A scalable quiz management platform with automated scheduling, time-based execution, and instant result generation. Features student management and performance tracking.',
    overview:
      'Designed and built an automated online quiz and assessment management platform featuring scheduled test windows, auto-start/auto-submit timers, instant scoring, and a centralized admin analytics dashboard.',
    highlights: [
      'Engineered an automated quiz platform with scheduling and real-time result generation',
      'Built time-based quiz execution with automated start and auto-submission timers',
      'Developed student and quiz management modules backed by scalable Node.js REST APIs',
      'Implemented instant result calculation to eliminate manual grading effort',
      'Designed a centralized admin dashboard for monitoring student performance and assessment data',
    ],
    tags: ['React.js', 'Node.js', 'Supabase', 'Dashboard', 'REST API'],
    imageUrl:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop',
    imageAlt: 'Test Easy online quiz management platform and assessment dashboard',
    githubUrl: 'https://github.com/vineetkrishnagupta',
  },
  {
    slug: 'qr-code-generator',
    title: 'QR Code Generator',
    category: 'Developer & Utility Web Tool',
    description:
      'A dynamic QR code generation tool supporting multiple formats like UPI, contact, and email. Includes customization options and multi-format export with real-time preview.',
    overview:
      'Created QRGenPro, a lightweight real-time QR code generator supporting UPI payments, vCard contacts, email, and URLs with custom colors, themes, logo embedding, and PNG/JPG/PDF export.',
    highlights: [
      'Engineered a dynamic QR code generator supporting UPI, contact (vCard), email, and URL payloads',
      'Built a live customization engine for brand colors, visual themes, and center logo embedding',
      'Implemented multi-format export supporting PNG, JPG, and PDF downloads',
      'Delivered instant real-time QR rendering and preview updates as inputs change',
      'Architected a lightweight React application optimized for fast loading and deployment',
    ],
    tags: ['React.js', 'JavaScript', 'QR API', 'UI/UX'],
    imageUrl:
      'https://images.unsplash.com/photo-1595079676339-1534801ad6cf?q=80&w=2070&auto=format&fit=crop',
    imageAlt: 'QRGenPro dynamic QR code generator supporting UPI, contact, and custom logos',
    githubUrl: 'https://github.com/vineetkrishnagupta/QRGenPro',
    liveUrl: 'https://qr-gen-pro-zeta.vercel.app',
  },
  {
    slug: 'map-my-location',
    title: 'Map My Location',
    category: 'Geolocation & Mapping System',
    description:
      'A map-based location management system with real-time updates, address autocomplete, and interactive markers. Built for smooth geolocation experiences.',
    overview:
      'Developed a real-time geolocation and store/branch mapping platform powered by Google Maps APIs, offering multi-role admin controls, address autocomplete, live coordinates, dynamic markers, and embeddable iframe widgets.',
    highlights: [
      'Engineered a scalable map-based location management system with real-time data synchronization',
      'Implemented multi-role access control (Super Admin & Client Admin) for managing business locations',
      'Enabled embeddable map widgets (iframe) for seamless integration into external client websites',
      'Integrated Google Maps services for address search, autocomplete, and live coordinate capture',
      'Built a dynamic marker rendering system with efficient data fetching',
    ],
    tags: ['React.js', 'Google Maps API', 'Vite', 'Geolocation'],
    imageUrl:
      'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop',
    imageAlt: 'Map My Location interactive geolocation and Google Maps autocomplete system',
    githubUrl: 'https://github.com/vineetkrishnagupta',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export const EXPERIENCES = [
  {
    role: 'Full Stack Developer',
    company: 'Vyqda Technologies',
    location: 'Agra',
    period: 'May, 2023 — Present',
    startDate: '2023-05',
    highlights: [
      'Implemented real-time order management system with cart, billing, GST & printing features',
      'Developed and maintained a restaurant POS web application using React.js and Node.js',
      'Built variant & addon selection system with dynamic pricing and state management',
      'Designed and integrated REST APIs for product, staff roles, and order handling',
      'Implemented staff role & permission management system with secure access control',
      'Integrated SQLite/MySQL databases for efficient data storage and retrieval',
      'Built Google Maps-based location system with autocomplete and live coordinates',
      'Optimized UI/UX for mobile responsiveness and performance improvements',
      'Worked with Capacitor plugins (File System, SQLite) for hybrid app functionality',
    ],
  },
  {
    role: 'Laravel Developer',
    company: 'Raidlayer Webhost',
    location: 'Ahmedabad, Gujarat',
    period: '2022 — Nov, 2022',
    startDate: '2022-01',
    endDate: '2022-11',
    highlights: [
      'Developed and optimized robust APIs using Laravel 9.0',
      'Achieved a 40% reduction in response time through code optimization and efficient database queries',
      'Improved overall system performance and backend stability',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'The Sparks Foundation',
    location: 'Remote',
    period: 'Jul, 2022 — Aug, 2022',
    startDate: '2022-07',
    endDate: '2022-08',
    highlights: [
      'Successfully completed the Graduate Rotational Internship Program (GRIP)',
      'Built web projects focusing on frontend and backend integration',
    ],
  },
] as const;

export const EDUCATION = [
  {
    degree: 'B.Tech / B.E. (Computer Science & Engineering)',
    school: 'Kali Charan Nigam Institute of Technology (AKTU)',
    location: 'Banda',
    period: '2019 — 2023',
    details: [
      'CGPA: 7.4/10',
      'Relevant coursework: DSA, DBMS, OS, Computer Network, Software Engineering',
    ],
  },
  {
    degree: 'Senior Secondary School (12th)',
    school: 'Saraswati Vidya Mandir Inter College',
    location: 'Banda',
    period: '2017 — 2019',
    details: ['Percentage: 68%', 'Subjects: Physics, Chemistry, and Mathematics'],
  },
  {
    degree: 'Secondary School (10th)',
    school: 'Saraswati Vidya Mandir Inter College',
    location: 'Banda',
    period: '2015 — 2017',
    details: [
      'Percentage: 71.9%',
      'Subjects: Hindi, English, Mathematics, Science, Social Science, Computer',
    ],
  },
] as const;

export const CERTIFICATIONS = [
  {
    title: 'Programming Foundations with JavaScript, HTML and CSS',
    issuer: 'Coursera (Duke University)',
    recognizedBy: 'Duke University',
  },
  {
    title: 'Introduction to Web Development with HTML, CSS, JavaScript',
    issuer: 'Coursera (IBM)',
    recognizedBy: 'IBM',
  },
  {
    title: 'Front-End Developer Capstone',
    issuer: 'Coursera (Meta)',
    recognizedBy: 'Meta',
  },
  {
    title: 'Database Management Systems',
    issuer: 'NPTEL (IIT Kharagpur)',
    recognizedBy: 'IIT Kharagpur',
  },
  {
    title: 'Java Programming: Solving Problems with Software',
    issuer: 'Coursera (Duke University)',
    recognizedBy: 'Duke University',
  },
] as const;
