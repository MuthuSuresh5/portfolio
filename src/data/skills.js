import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiRedux, SiNodedotjs, SiExpress, SiJsonwebtokens,
  SiMongodb, SiDocker, SiKubernetes, SiTerraform, SiJenkins, SiHelm, SiArgo, SiGithub,
  SiLinux, SiGit, SiPostman, SiOpenjdk,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { Smartphone, KeyRound, Plug, Database, Network, Server, Gauge, GitBranch, Shield, Globe, Activity, Scale, HardDrive } from 'lucide-react';

/**
 * SKILLS — no percentages on purpose. Add/remove items freely.
 * `icon` is any React icon component; `color` is the logo's brand color.
 */
export const skillCategories = [
  {
    no: '01',
    title: 'Frontend Development',
    items: [
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#1572B6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
      { name: 'Redux Toolkit', icon: SiRedux, color: '#764ABC' },
      { name: 'Responsive Web Design', icon: Smartphone, color: '#D4AF37' },
    ],
  },
  {
    no: '02',
    title: 'Backend Development',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express.js', icon: SiExpress, color: 'currentColor' },
      { name: 'REST APIs', icon: Server, color: '#D4AF37' },
      { name: 'JWT Authentication', icon: SiJsonwebtokens, color: '#D63AFF' },
      { name: 'bcrypt', icon: KeyRound, color: '#B8862B' },
      { name: 'API Integration', icon: Plug, color: '#D4AF37' },
    ],
  },
  {
    no: '03',
    title: 'Database',
    items: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'SQL', icon: Database, color: '#D4AF37' },
    ],
  },
  {
    no: '04',
    title: 'Cloud Computing',
    items: [
      { name: 'AWS EC2', icon: FaAws, color: '#FF9900' },
      { name: 'AWS S3', icon: HardDrive, color: '#FF9900' },
      { name: 'AWS IAM', icon: Shield, color: '#FF9900' },
      { name: 'AWS VPC', icon: Network, color: '#FF9900' },
      { name: 'AWS Route 53', icon: Globe, color: '#FF9900' },
      { name: 'AWS CloudFront', icon: Globe, color: '#FF9900' },
      { name: 'AWS CloudWatch', icon: Activity, color: '#FF9900' },
      { name: 'Load Balancing', icon: Scale, color: '#FF9900' },
      { name: 'Auto Scaling', icon: Gauge, color: '#FF9900' },
    ],
  },
  {
    no: '05',
    title: 'DevOps & Automation',
    items: [
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Kubernetes', icon: SiKubernetes, color: '#326CE5' },
      { name: 'Terraform', icon: SiTerraform, color: '#844FBA' },
      { name: 'Jenkins', icon: SiJenkins, color: '#D24939' },
      { name: 'Helm', icon: SiHelm, color: '#5B6CFF' },
      { name: 'ArgoCD', icon: SiArgo, color: '#EF7B4D' },
      { name: 'GitHub', icon: SiGithub, color: 'currentColor' },
      { name: 'CI/CD', icon: GitBranch, color: '#B8862B' },
      { name: 'Linux', icon: SiLinux, color: '#FCC624' },
    ],
  },
  {
    no: '06',
    title: 'Programming',
    items: [
      { name: 'Java', icon: SiOpenjdk, color: '#ED8B00' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    ],
  },
  {
    no: '07',
    title: 'Development Tools',
    items: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: 'currentColor' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
    ],
  },
];

/** Logos that float around the hero visual. */
export const heroTech = [
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'AWS', icon: FaAws, color: '#FF9900' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
];
