import { SiOpenjdk, SiReact, SiKubernetes, SiTerraform, SiJenkins, SiArgo } from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { Binary, Server } from 'lucide-react';

export const learning = [
  { title: 'Advanced Java Programming', icon: SiOpenjdk, color: '#ED8B00', goal: 'Deeper OOP, collections, concurrency and clean Java design.' },
  { title: 'Data Structures & Algorithms', icon: Binary, color: '#D4AF37', goal: 'Stronger problem solving and efficient, interview-ready solutions.' },
  { title: 'Advanced React.js', icon: SiReact, color: '#61DAFB', goal: 'Performance patterns, state architecture and reusable component systems.' },
  { title: 'Backend Architecture', icon: Server, color: '#B8862B', goal: 'Designing scalable APIs, auth, caching and service boundaries.' },
  { title: 'AWS Cloud Architecture', icon: FaAws, color: '#FF9900', goal: 'Designing secure, highly available architectures on AWS.' },
  { title: 'Kubernetes', icon: SiKubernetes, color: '#326CE5', goal: 'Deploying, scaling and operating containerized workloads.' },
  { title: 'Terraform', icon: SiTerraform, color: '#844FBA', goal: 'Reusable modules and reliable infrastructure provisioning.' },
  { title: 'Jenkins & CI/CD', icon: SiJenkins, color: '#D24939', goal: 'Automated build, test and deployment pipelines.' },
  { title: 'GitOps with ArgoCD', icon: SiArgo, color: '#EF7B4D', goal: 'Declarative, Git-driven continuous delivery to Kubernetes.' },
];
