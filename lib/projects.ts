export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  link?: string;
  github?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Travel Time Visualization Web Application',
    description: 'A full-stack interactive mapping application for visualizing travel zones across multiple transportation modes (walking, cycling, driving, public transport). Integrated real-time routing APIs including OpenRouteService and Google Maps Distance Matrix for accurate isochrone calculations with live transit schedules.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Leaflet', 'Tailwind CSS', 'Drizzle ORM', 'OpenRouteService API', 'Google Maps API'],
    category: 'Web Development',
  },
  {
    id: '2',
    title: 'Scryfall Search Discord Bot',
    description: 'Built a Python Discord bot that leverages Claude API to translate natural language queries into precise Scryfall search syntax for Magic: The Gathering card searches. Implemented fuzzy string matching algorithm for card name recognition, enabling accurate searches despite typos and partial card names. Deployed to production environment serving multiple Discord servers with thousands of combined members.',
    technologies: ['Python', 'Discord.py', 'Claude API', 'Scryfall API', 'PostgreSQL', 'Fuzzy String Matching'],
    category: 'Discord Bot',
    github: 'https://github.com/Souprem',
  },
  {
    id: '3',
    title: 'MTG Deck Guide Web Application',
    description: 'Developed a full-stack web application using Flask and SQLAlchemy for managing Magic: The Gathering deck guides and ratings with secure authentication system and admin controls.',
    technologies: ['Python', 'Flask', 'SQLAlchemy', 'JavaScript', 'Tailwind CSS', 'PostgreSQL', 'Google Cloud Platform'],
    category: 'Web Development',
  },
  {
    id: '4',
    title: 'Shell Implementation',
    description: 'Developed a Unix-like shell in C with command execution, tokenization, and robust string parsing including quoted text, special characters, and command sequences.',
    technologies: ['C', 'Python', 'Unix/Linux System Calls', 'Git'],
    category: 'Systems Programming',
    github: 'https://github.com/Souprem',
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectsByCategory(category: string): Project[] {
  return projects.filter((project) => project.category === category);
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function getAllCategories(): string[] {
  const categories = projects.map((project) => project.category);
  return Array.from(new Set(categories));
}

