export const personal = {
  brand: 'Krishan',
  title: 'Web Developer & Digital Solutions Partner',
  email: 'iamkrishan111@gmail.com',
  linkedin: 'https://www.linkedin.com/in/krishan-murari-barnwal/',
  github: 'https://github.com/krishan-here',
  location: 'India · Remote collaboration',
  availability: 'Available for freelance projects',
  contactEndpoint: '',
};

export const navigation = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const heroPhrases = [
  'Help businesses grow online.',
  'Turn ideas into digital products.',
  'Create better customer experiences.',
  'Make technology work for you.',
  'Help brands stand out online.',
];

export const services = [
  {
    number: '01',
    title: 'Business Website Development',
    description:
      'Modern, responsive websites that help businesses present their services clearly, build trust, and reach more customers.',
  },
  {
    number: '02',
    title: 'Website Redesign',
    description:
      'Improve an outdated or difficult-to-use website with a cleaner design, better usability, and a responsive experience.',
  },
  {
    number: '03',
    title: 'Custom Web Applications',
    description:
      'Build practical web applications and internal tools that simplify workflows and solve specific business problems.',
  },
  {
    number: '04',
    title: 'Website Maintenance & Support',
    description:
      'Keep your website reliable with bug fixes, updates, improvements, and ongoing technical support.',
  },
];

export type Project = {
  id: string;
  title: string;
  category: string;
  status: string;
  description: string;
  contribution: string;
  technologies: string[];
  technologyNote?: string;
  demoUrl?: string;
  githubUrl?: string;
  previewLabel: string;
  imageUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'sports-club',
    title: 'Sports Club Website',
    category: 'Business Website / Website Redesign',
    status: 'Self-initiated concept demo',
    description:
      'A modern website concept for a sports club, designed to make its sports facilities, activities, and food offerings easier to discover.',
    contribution:
      'Designed and developed a premium homepage concept with a focus on clear navigation, strong visual presentation, and responsive layout.',
    technologies: ['React', 'Vite', 'JavaScript'],
    // technologyNote: 'Technology details pending repository confirmation.',
    previewLabel: 'Club concept',
    imageUrl: 'sportclub_demo.png',
    demoUrl: 'https://sportclub-demo-mocha.vercel.app/',
    featured: true,
  },
  {
    id: 'creatorhub',
    title: 'CreatorHub',
    category: 'Full-Stack Web Application',
    status: 'Personal concept',
    description:
      'A personal content-management dashboard concept for creators to organize content ideas, manage media, and plan publishing across social platforms.',
    contribution:
      'Built the application interface and backend workflows for managing ideas, media uploads, content status, and planning.',
    technologies: [
      'React',
      'Vite',
      'JavaScript',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Cloudinary',
      'FullCalendar',
    ],
    imageUrl: 'creator_hub.png',
    demoUrl: 'https://creator-hub-seven-lyart.vercel.app/',
    previewLabel: 'Creator dashboard',
  },
  {
    id: 'youtube-banner',
    title: 'YouTube Subscriber Banner Updater',
    category: 'Automation / Web Tool',
    status: 'Prototype concept',
    description:
      'A tool concept for keeping a YouTube channel banner updated with the latest subscriber count.',
    contribution:
      'Presenting the project as an automation-focused tool that combines subscriber data with a reusable banner design.',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'YouTube Data API',
      'Google OAuth 2.0',
      'GitHub Actions',
    ],
    imageUrl: 'youtube_banner.png',
    // technologyNote: 'Implementation details pending confirmation.',
    previewLabel: 'Banner automation',
  },
  {
    id: 'snapfish',
    title: 'Snapfish — Photo Auto-enhance',
    category: 'Professional Experience / Product Feature',
    status: 'Professional work',
    description:
      'Worked on an Auto-enhance photo-editing feature within an existing photo-editing experience.',
    contribution:
      'Contributed to integrating an enhancement workflow that could apply photo corrections based on image scenes or conditions, with an option for users to turn the feature off.',
    technologies: [
      'jQuery',
      'JavaScript',
      'AI Image Processing',
      'Photo Editing',
    ],
    imageUrl: 'snapfish.png',
    // technologyNote: 'Implementation technologies intentionally omitted.',
    previewLabel: 'Photo editing feature',
  },
];

export const skillGroups = [
  {
    title: 'Frontend',
    skills: ['JavaScript', 'React', 'Angular', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL'],
  },
  {
    title: 'Database / ORM',
    skills: ['PostgreSQL', 'Prisma'],
  },
  {
    title: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'Postman', 'Vercel', 'Render', 'Cloudinary'],
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand your business, goals, users, and requirements.',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'Define the scope, structure, and approach before development begins.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Develop the solution with attention to usability, responsiveness, and quality.',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description: 'Test, deploy, and help keep the solution running smoothly.',
  },
];

export const experience = [
  {
    role: 'Software Engineer',
    company: 'ValueLabs',
    duration: 'Jan, 2023 - Dec, 2023',
    description:
      'Developed a customer-facing web application for Shaw Systems, building responsive interfaces, integrating APIs, and implementing secure authentication and private routing.',
  },
  {
    role: 'Frontend Developer',
    company: 'ByteLearn',
    duration: 'Jun, 2022 - Dec, 2022',
    description:
      'Built an interactive StoryBook add-on with customizable SVG components for visualizing mathematical equations and diagrams, helping reduce development time by 30%.',
  },
  {
    role: 'Frontend Developer',
    company: 'Technomize',
    duration: 'Jun, 2021 - Dec, 2021',
    description:
      'Developed responsive Angular interfaces using Angular Material and Tailwind CSS, integrated APIs, and delivered the project within 1.5 months using Agile practices.',
  },
];
