export const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    skills: ['TypeScript', 'React', 'NextJS', 'TailwindCSS', 'MUI'],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: ['NodeJS', 'Java', 'NestJS', 'Quarkus', 'PHP', 'Laravel'],
    subcategories: [
      {
        label: 'CMS',
        skills: ['WordPress', 'Winter CMS'],
      },
    ],
  },
  {
    id: 'databases',
    label: 'Base de Datos',
    skills: ['MongoDB', 'PostgreSQL', 'Firestore', 'SQLite', 'MySQL'],
  },
  {
    id: 'infrastructure',
    label: 'Infraestructura',
    skills: ['Docker', 'Google Cloud Platform', 'Vercel', 'Apigee', 'NGINX', 'CI/CD', 'Kubernetes', 'VPS', 'Hosting'],
  },
  {
    id: 'tools',
    label: 'Herramientas',
    skills: ['Git', 'VSCode', 'IntelliJ', 'GitHub', 'GitLab', 'Postman'],
    subcategories: [
      {
        label: 'IA',
        skills: ['Claude Code', 'Manejo de Skills', 'Integraciones con LLMs', 'Soluciones agénticas'],
      },
    ],
  },
  {
    id: 'methodologies',
    label: 'Metodologias',
    skills: ['Agile', 'Scrum', 'Design Thinking'],
  },
]
