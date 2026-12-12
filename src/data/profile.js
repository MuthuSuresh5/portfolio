/**
 * PERSONAL PROFILE — single source of truth for name, links and brand copy.
 * Anything set to `null` is hidden on the site until you fill it in.
 */
export const profile = {
  name: 'Muthu Suresh N',
  designation: 'Full Stack Developer | Cloud & DevOps Enthusiast',
  headline: 'Engineering Digital Experiences. Building Scalable Solutions.',
  tagline:
    'From responsive web applications to complete business management systems, I turn ideas into practical digital solutions.',
  heroHeading: 'Building Modern Applications & Scalable Digital Solutions.',
  heroDescription:
    'I build modern web applications, develop complete business management systems, and explore scalable cloud technologies to transform ideas into impactful digital solutions.',
  rotatingTitles: ['Full Stack Developer', 'MERN Stack Developer', 'Software Engineer', 'Cloud & DevOps Enthusiast'],
  footerTagline: 'Building applications. Solving problems. Exploring possibilities.',
  location: 'Chennai, India',

  email: 'nmuthusuresh2024@gmail.com',
  github: 'https://github.com/MuthuSuresh5',
  githubUsername: 'MuthuSuresh5',
  linkedin: 'https://linkedin.com/in/muthu-suresh',
  // TODO: add your LeetCode profile URL, e.g. 'https://leetcode.com/u/your-handle/'
  leetcode: null,

  // Put your resume PDF at /public/Muthu_Suresh_N_Resume.pdf (same file name) before deploying.
  resume: '/Muthu_Suresh_N_Resume.pdf',

  // Put a professional photo at /public/images/profile.jpg and set this to '/images/profile.jpg'.
  // While null, a monogram is shown instead (no stock photos).
  photo: null,

  // Only set this if it is true right now, e.g. 'Open to Full Stack / Cloud internships & roles'.
  availability: null,
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'devops', label: 'DevOps' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  subheading: 'Passionate About Building Technology That Solves Real Problems.',
  paragraphs: [
    'I am a third-year B.Tech Artificial Intelligence and Data Science student at Rajalakshmi Institute of Technology, Chennai. My primary interest is Full Stack Development — creating complete applications from frontend interfaces to backend systems and database integration.',
    'During my Full Stack Developer internship at Cenizas, I gained practical experience building business-oriented software: the company’s official website and a complete CRM management system.',
    'I have also built real-world projects for attendance management, service management, citizen complaint tracking and workflow automation. Alongside development, I keep learning cloud computing and DevOps to understand how applications are deployed, automated, scaled and maintained.',
  ],
  motto: ['Learn', 'Build', 'Improve', 'Deliver'],
  highlights: [
    {
      no: '01',
      title: 'Full Stack Development',
      text: 'Developing end-to-end applications using modern frontend, backend, and database technologies.',
    },
    {
      no: '02',
      title: 'Business Software Solutions',
      text: 'Building practical business websites, CRM systems, dashboards, and management platforms.',
    },
    {
      no: '03',
      title: 'Cloud & DevOps',
      text: 'Exploring AWS, containerization, orchestration, infrastructure automation, and CI/CD.',
    },
  ],
};
