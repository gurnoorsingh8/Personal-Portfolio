export const navItems = [
  { id: 'about', label: 'about' },
  { id: 'skills', label: 'skills' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'contact', label: 'contact' },
];

export const projects = [
  {
    id: 1,
    name: 'Swarn Homoeopathy',
    description: 'A complete website for a homoeopathy clinic built with React. Deployed on Netlify.',
    tech: ['React', 'CSS', 'Netlify'],
    liveUrl: 'https://swarnhomoeopathy.netlify.app/',
    githubUrl: null,
    status: 'live',
  },
  {
    id: 2,
    name: 'Project Alpha',
    description: 'Placeholder project — coming soon.',
    tech: ['React', 'Node.js', 'MongoDB'],
    liveUrl: null,
    githubUrl: null,
    status: 'coming-soon',
  },
  {
    id: 3,
    name: 'Project Beta',
    description: 'Placeholder project — coming soon.',
    tech: ['Angular', 'TypeScript', 'RxJS'],
    liveUrl: null,
    githubUrl: null,
    status: 'coming-soon',
  },
];

export const skills = [
  { category: 'Frontend', items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'GitHub Copilot', 'Postman'] },
  { category: 'Currently Learning', items: ['React Advanced Patterns', 'Redux', 'Node.js'] },
];

export const experience = [
  {
    id: 1,
    company: 'Infosys Ltd.',
    role: 'Technology Analyst',
    duration: '2022 — Present',
    description: [
      'Worked as a frontend-focused engineer across enterprise-grade web applications, collaborating closely with cross-functional teams including design, QA, and backend. Implemented features involving QR code scanning, form validation, and dashboard functionality with strong emphasis on API integration and client-driven enhancements.',
      'Integrated complex data visualizations (e.g., heatmaps, charts) using dynamic libraries, supporting interactive and real-time user experiences.',
      'Pioneered the adoption of GitHub Copilot\'s Instructions.md configuration across multiple projects — identified the feature independently, implemented it and presented it to the team lead, leading to org-wide rollout. This significantly reduced repetitive prompt overhead and standardized AI-assisted coding practices across teams.',
      'Actively participated in Agile sprints and coordinated with backend developers to ensure RESTful API integration, data consistency, and application stability.',
      'Supported multiple version upgrades and refactors (Angular v14 to v21) to maintain modern code standards and improve long-term maintainability.',
    ],
  },
];

export const about = {
  name: 'Gurnoor Singh',
  role: 'Technology Analyst',
  company: 'Infosys Ltd.',
  education: 'B.Tech in Information Technology — Guru Tegh Bahadur Institute of Technology',
  bio: [
    'Frontend developer with 4 years of experience specializing in Angular and React. I build clean, performant interfaces for enterprise-scale applications.',
    'At Infosys, I independently discovered and drove the org-wide rollout of a GitHub Copilot Instructions.md initiative — turning a personal experiment into a team-wide productivity standard.',
    'Outside of work I am sharpening my React skills through personal projects and learning new things every day.',
  ],
};