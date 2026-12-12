/**
 * PROJECTS — centralized project data.
 *
 * Rules kept on purpose:
 *  - `cover` / `screenshots`: only real screenshots. Drop files in /public/images/projects/
 *    and reference them like '/images/projects/attendance-1.webp'. While empty, a neutral
 *    "screenshot coming soon" panel is shown — never a fake image.
 *  - `github` / `live`: only real URLs. `null` hides the button.
 *  - `filter` drives the category filter chips on the Projects section.
 */
export const projectFilters = ['All', 'Internship', 'Full Stack', 'Automation'];

const MERN = ['React.js', 'Node.js', 'Express.js', 'MongoDB'];

const mernArchitecture = [
  { layer: 'Client', detail: 'React.js single-page application with responsive UI' },
  { layer: 'API', detail: 'Node.js + Express.js REST endpoints' },
  { layer: 'Data', detail: 'MongoDB collections for application records' },
];

export const projects = [
  {
    slug: 'cenizas-website',
    visual: 'website',
    accent: '#D4AF37',
    title: 'Cenizas Official Company Website',
    category: 'Professional Internship Project',
    filter: 'Internship',
    featured: true,
    status: 'Completed',
    summary:
      'A modern, responsive company website built during my Full Stack Developer internship to showcase Cenizas’ identity, services, products and business information.',
    problem:
      'The company needed a professional digital presence that clearly presents who they are, what they offer and how customers can reach them.',
    objective:
      'Design and develop an official website that communicates the company’s offerings professionally and works well on every screen size.',
    solution:
      'A responsive website built from reusable UI components, with dedicated sections for the company introduction, services, products, client portfolio and enquiries.',
    features: [
      'Professional homepage',
      'Company introduction',
      'Services showcase',
      'Product information',
      'Client portfolio',
      'Contact and enquiry section',
      'Responsive layouts',
      'Modern UI/UX',
    ],
    // TODO: confirm the exact stack used for the website
    tech: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    architecture: [
      { layer: 'Presentation', detail: 'Reusable, responsive page components' },
      { layer: 'Content', detail: 'Company, services, products and client portfolio content' },
      { layer: 'Enquiry', detail: 'Contact and enquiry section' },
    ],
    cover: '/images/projects/cenizas-website.jpg', // live-site screenshot
    screenshots: ['/images/projects/cenizas-website.jpg'],
    github: null, // usually private for company work — leave null
    live: 'https://www.cenizas.in/',
  },
  {
    slug: 'cenizas-crm',
    visual: 'crm',
    accent: '#D4AF37',
    title: 'Cenizas CRM Management System',
    category: 'Business Management Software / Full Stack Development',
    filter: 'Internship',
    featured: true,
    status: 'Completed',
    summary:
      'A complete CRM application developed during my internship to manage business information and streamline company workflows through one centralized system.',
    problem:
      'Business information and management workflows were spread out, making them harder to organize and track.',
    objective:
      'Build a centralized Customer Relationship Management application that brings business data and management workflows into a single digital platform.',
    solution:
      'A full-stack CRM with a management dashboard, business data interfaces and requirement-driven workflows, backed by API integration and a database.',
    features: [
      'CRM dashboard',
      'Business data management',
      'Management interfaces',
      'Workflow management',
      'Frontend and backend integration',
      'Database connectivity',
      'Organized business information',
    ],
    // TODO: list the exact CRM modules you built, e.g. { name: 'Leads', text: '...' }. Only real ones.
    modules: [],
    // TODO: confirm the exact stack used for the CRM
    tech: [...MERN, 'REST APIs'],
    architecture: [
      { layer: 'Dashboard', detail: 'Frontend dashboard and management interfaces' },
      { layer: 'API', detail: 'Backend APIs implementing business workflows' },
      { layer: 'Data', detail: 'Database operations for business records' },
    ],
    cover: '/images/projects/cenizas-crm-dashboard.jpg', // CEO dashboard screenshot
    screenshots: ['/images/projects/cenizas-crm-dashboard.jpg', '/images/projects/cenizas-crm.jpg'],
    github: null,
    live: 'https://cenizas-crm.vercel.app/',
  },
  {
    slug: 'attendance-tracker',
    visual: 'crm',
    accent: '#E0B84C',
    title: 'Attendance Tracker',
    category: 'Full Stack Development',
    filter: 'Full Stack',
    featured: false,
    status: 'Completed',
    summary:
      'A full-stack attendance management application that simplifies attendance monitoring and student attendance record management.',
    problem: 'Tracking attendance manually is slow, error-prone and makes history hard to review.',
    objective: 'Provide one place to record attendance, manage student records and review attendance history.',
    solution: 'A MERN application with a dashboard for marking attendance, managing students and browsing past records.',
    features: [
      'Attendance management',
      'Student records',
      'Attendance tracking',
      'Dashboard',
      'Attendance history',
      'Organized data management',
    ],
    tech: MERN,
    architecture: mernArchitecture,
    cover: '/images/projects/attendance-tracker.jpg', // live-site screenshot
    screenshots: ['/images/projects/attendance-tracker.jpg'],
    
    github: 'https://github.com/MuthuSuresh5/ATTENDANCE-TRACKER',
    live: 'https://attendance-tracker-sigma-ruddy.vercel.app',
  },
  {
    slug: 'decode-studio',
    visual: 'website',
    accent: '#C9A227',
    title: 'Decode Studio — Service Management Platform',
    category: 'Full Stack Development',
    filter: 'Full Stack',
    featured: false,
    status: 'Completed',
    summary:
      'A service management platform that simplifies digital service requests, customer management and order tracking.',
    problem: 'A digital services studio needs to take requests across several service types and keep track of customers and orders.',
    objective: 'Centralize service listings, customer requests and order tracking behind an admin dashboard.',
    solution:
      'A MERN platform offering Web Development, Video Editing, Logo Making and Digital Marketing services, with request management and an admin dashboard.',
    features: [
      'Service listings',
      'Customer management',
      'Order tracking',
      'Admin dashboard',
      'Service request management',
      'Multiple service categories: Web Development, Video Editing, Logo Making, Digital Marketing',
    ],
    tech: MERN,
    architecture: mernArchitecture,
    cover: '/images/projects/decode-studio.jpg', // live-site screenshot
    screenshots: ['/images/projects/decode-studio.jpg'],
    
    github: 'https://github.com/MuthuSuresh5/Decode-studio',
    live: 'https://decode-studio.vercel.app',
  },
  {
    slug: 'constituency-complaint-tracker',
    visual: 'complaints',
    accent: '#F59E0B',
    title: 'Constituency Complaint Tracker',
    category: 'Full Stack Development / Civic Technology',
    filter: 'Full Stack',
    featured: false,
    status: 'Completed',
    summary:
      'A digital grievance management platform where citizens submit complaints and track their resolution status.',
    problem: 'Citizens have little visibility into what happens after they raise a grievance, and officers lack an organized way to manage them.',
    objective: 'Give citizens a simple way to file and track complaints, and give officers and admins tools to resolve and report on them.',
    solution:
      'A bilingual (Tamil/English) MERN platform with unique tracking IDs, an officer portal, ward-wise management, analytics and exportable reports.',
    features: [
      'Complaint submission',
      'Unique complaint tracking ID',
      'Tamil and English language support',
      'Officer portal',
      'Admin dashboard',
      'Ward-wise management',
      'Complaint status updates',
      'Analytics and reports',
      'PDF and Excel reports',
      'Cloud-based image uploads',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Cloudinary'],
    architecture: [
      { layer: 'Client', detail: 'React.js citizen, officer and admin interfaces (Tamil / English)' },
      { layer: 'API', detail: 'Express.js REST API for complaints, status and reports' },
      { layer: 'Data', detail: 'MongoDB for complaints, wards and users' },
      { layer: 'Media', detail: 'Cloudinary for complaint image uploads' },
    ],
    cover: '/images/projects/constituency-complaint-tracker.jpg', // live-site screenshot
    screenshots: ['/images/projects/constituency-complaint-tracker.jpg'],
    github: null, // TODO: add repo URL if public
    live: 'https://vkpuramtvk.vercel.app/',
  },
  {
    slug: 'faculty-substitution',
    visual: 'faculty',
    accent: '#10B981',
    title: 'AI-Assisted Faculty Substitution Management',
    category: 'Full Stack Development',
    filter: 'Full Stack',
    featured: false,
    status: 'Completed',
    summary:
      'A faculty management application that simplifies availability monitoring and substitute faculty assignment.',
    problem: 'Finding a suitable substitute when a faculty member is unavailable is a manual, time-consuming task.',
    objective: 'Track faculty availability and make substitute assignment faster with AI-assisted suggestions.',
    solution: 'A MERN application with faculty management, availability tracking and AI-assisted substitution suggestions on a management dashboard.',
    features: [
      'Faculty management',
      'Availability tracking',
      'Substitute faculty assignment',
      'AI-assisted substitution suggestions',
      'Management dashboard',
    ],
    tech: MERN,
    architecture: mernArchitecture,
    cover: null,
    screenshots: [],
    github: null,
    live: null,
  },
  {
    slug: 'lead-generation-agent',
    visual: 'automation',
    accent: '#EC4899',
    title: 'Business Lead Generation Automation Agent',
    category: 'Workflow Automation / AI Automation',
    filter: 'Automation',
    featured: false,
    status: 'In Progress',
    summary:
      'An automation solution that discovers businesses that may need website development services and stores qualified leads.',
    problem: 'Finding businesses without a proper website by hand takes a lot of repetitive searching.',
    objective: 'Automate discovery, verification and storage of potential website-development leads.',
    solution:
      'An n8n workflow triggered by chatbot requests that searches the web with Tavily, checks website availability, extracts business details and stores qualified leads in Google Sheets.',
    features: [
      'Business discovery',
      'Web search integration',
      'Website availability verification',
      'Business information extraction',
      'Lead qualification',
      'Google Sheets integration',
      'Automated lead storage',
      'Chatbot-based requests',
    ],
    tech: ['n8n', 'React.js', 'Tavily Search', 'Google Sheets', 'Telegram'],
    architecture: [
      { layer: 'Trigger', detail: 'Chatbot request (Telegram / React UI)' },
      { layer: 'Workflow', detail: 'n8n orchestrates search, verification and extraction' },
      { layer: 'Search', detail: 'Tavily Search for business discovery' },
      { layer: 'Storage', detail: 'Google Sheets for qualified leads' },
    ],
    cover: null,
    screenshots: [],
    github: null,
    live: null,
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
