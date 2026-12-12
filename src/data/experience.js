/**
 * EXPERIENCE — newest / most important first. Cenizas stays first.
 * `duration: null` hides the dates until you add the real ones.
 * To add an internship, copy one object and edit it.
 */
export const experience = [
  {
    id: 'cenizas',
    role: 'Full Stack Developer Intern',
    company: 'Cenizas',
    // TODO: real dates, e.g. 'Jun 2025 – Aug 2025'
    duration: null,
    type: 'Internship',
    featured: true,
    overview:
      'Worked as a Full Stack Developer Intern at Cenizas, contributing to the development of the company’s official website and a complete Customer Relationship Management (CRM) application — from understanding business requirements to responsive interfaces, backend integration and database management.',
    responsibilities: [
      {
        title: 'Company Website Development',
        points: [
          'Designed and developed the company’s official website.',
          'Created responsive, professional layouts and reusable UI components.',
          'Integrated company information, products, services and business content.',
          'Built business presentation pages and improved usability and responsiveness.',
        ],
      },
      {
        title: 'Complete CRM Application Development',
        points: [
          'Contributed to a complete CRM management system and its frontend dashboard.',
          'Developed business management interfaces and requirement-driven workflows.',
          'Worked on backend API integration, database operations and data management.',
          'Participated in application testing and debugging.',
        ],
      },
      {
        title: 'Software Development Practices',
        points: [
          'Translated business requirements into software functionality.',
          'Integrated frontend and backend and strengthened full-stack architecture skills.',
          'Solved practical development challenges to improve usability and functionality.',
        ],
      },
    ],
    // TODO: confirm — keep only technologies actually used during the internship
    tech: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'HTML', 'CSS', 'REST APIs'],
    deliverables: ['cenizas-website', 'cenizas-crm'], // project slugs from projects.js
  },
  {
    id: 'rd-infro',
    role: 'Web Development Intern',
    company: 'RD Info Technology',
    duration: 'May 2025 – Jun 2025',
    type: 'Internship',
    featured: false,
    overview: 'Gained practical exposure to website development and frontend development workflows.',
    responsibilities: [
      {
        title: 'Responsibilities',
        points: [
          'Worked with web development technologies.',
          'Practiced responsive website development.',
          'Improved frontend development skills.',
          'Gained experience with practical development workflows.',
        ],
      },
    ],
    tech: [],
    deliverables: [],
  },
];
