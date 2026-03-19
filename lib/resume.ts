export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  achievements?: string[];
}

export interface Skill {
  category: string;
  items: string[];
}

export const experience: Experience[] = [
  {
    id: '1',
    company: 'AMD',
    position: 'Software Engineering Intern (Incoming)',
    startDate: '2026-01',
    endDate: '2026-05',
    description: [
      'Incoming Software Engineering Intern for Spring 2026',
    ],
    technologies: [],
  },
  {
    id: '2',
    company: 'Spirebluff Assets',
    position: 'Co-Owner and Founder',
    startDate: '2024-07',
    endDate: 'Present',
    description: [
      'Founded Spirebluff Assets, a Magic: The Gathering collectibles business, generating over $25,000 in revenue year-to-date through strategic buying and selling of collectible cards and merchandise',
      'Maintain an overall net profit margin of over 80% for the business by effectively managing costs and optimizing pricing strategies',
    ],
    technologies: ['E-commerce', 'Market Analysis', 'Inventory Management'],
  },
  {
    id: '3',
    company: 'Smart Reporting GmbH',
    position: 'Software Engineering Intern',
    startDate: '2024-06',
    endDate: '2024-08',
    description: [
      'Analyzed U.S. cybersecurity compliance requirements and competitive landscape to support company\'s market expansion strategy',
      'Engineered automated document backup system utilizing AWS cloud services, Jira integration, and Ubuntu virtual machines to enhance data security and disaster recovery capabilities',
    ],
    technologies: ['AWS', 'Jira', 'Linux', 'Ubuntu', 'Cloud Services'],
  },
];

export const education: Education[] = [
  {
    id: '1',
    institution: 'Northeastern University',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    startDate: '2023-09',
    endDate: '2027-05',
    achievements: [
      'Coursework: Computer Systems, Algorithms and Data, Database Design, Cybersecurity, Network Fundamentals',
      'First Team Competitor, Northeastern Fencing Team',
      '1st Place: Boston University Invitational, NEIFC Men\'s 3 Weapon Club Team, USACFC Club Nationals',
    ],
  },
];

export const skills: Skill[] = [
  {
    category: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'Kotlin', 'C', 'Assembly', 'CSS'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Leaflet', 'HTML/CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'Flask', 'SQLAlchemy', 'Drizzle ORM'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'SQLite'],
  },
  {
    category: 'Cloud & Tools',
    items: ['AWS', 'Google Cloud Platform', 'Git', 'Linux', 'Jira'],
  },
  {
    category: 'APIs & Services',
    items: ['Claude API', 'Discord.py', 'OpenRouteService', 'Google Maps API', 'Scryfall API'],
  },
];

export function getExperience(): Experience[] {
  return experience;
}

export function getEducation(): Education[] {
  return education;
}

export function getSkills(): Skill[] {
  return skills;
}

