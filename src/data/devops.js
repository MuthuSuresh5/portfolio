import { SiGithub, SiJenkins, SiTerraform, SiDocker, SiKubernetes, SiHelm, SiArgo } from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { Code, Package } from 'lucide-react';

export const devopsGroups = [
  {
    title: 'AWS Cloud',
    icon: FaAws,
    color: '#FF9900',
    items: ['EC2', 'S3', 'IAM', 'VPC', 'Route 53', 'CloudFront', 'CloudWatch', 'CloudTrail', 'Application Load Balancer', 'Auto Scaling', 'EBS', 'RDS concepts'],
  },
  { title: 'Containerization', icon: SiDocker, color: '#2496ED', items: ['Docker', 'Docker Images', 'Containers', 'Docker Hub'] },
  {
    title: 'Orchestration',
    icon: SiKubernetes,
    color: '#326CE5',
    items: ['Kubernetes', 'Pods', 'Deployments', 'Services', 'Ingress', 'Namespaces', 'RBAC', 'EKS concepts'],
  },
  { title: 'Infrastructure as Code', icon: SiTerraform, color: '#844FBA', items: ['Terraform', 'Infrastructure provisioning', 'Resource management'] },
  { title: 'CI/CD', icon: SiJenkins, color: '#D24939', items: ['Jenkins', 'GitHub', 'Docker Hub / Amazon ECR', 'Build pipelines', 'Automated deployment'] },
  { title: 'GitOps', icon: SiArgo, color: '#EF7B4D', items: ['Helm', 'ArgoCD'] },
];

/** The animated pipeline, in order. */
export const pipeline = [
  { name: 'Developer', icon: Code, color: '#D4AF37', detail: 'Writes application code and infrastructure definitions, then pushes changes.' },
  { name: 'GitHub Repository', icon: SiGithub, color: 'currentColor', detail: 'Single source of truth for app code, Dockerfiles, Terraform and Helm charts.' },
  { name: 'Jenkins Pipeline', icon: SiJenkins, color: '#D24939', detail: 'Webhook-triggered pipeline that checks out, tests and builds the application.' },
  { name: 'Terraform', icon: SiTerraform, color: '#844FBA', detail: 'Provisions cloud infrastructure (VPC, compute, cluster) declaratively.' },
  { name: 'Docker Build', icon: SiDocker, color: '#2496ED', detail: 'Packages the application into a versioned container image.' },
  { name: 'Container Registry', icon: Package, color: '#FF9900', detail: 'Pushes the image to Docker Hub or Amazon ECR.' },
  { name: 'Kubernetes / EKS', icon: SiKubernetes, color: '#326CE5', detail: 'Runs containers as Pods behind Services and Ingress on Amazon EKS.' },
  { name: 'Helm Deployment', icon: SiHelm, color: '#D4AF37', detail: 'Templated, versioned release of Kubernetes manifests.' },
  { name: 'ArgoCD GitOps', icon: SiArgo, color: '#EF7B4D', detail: 'Continuously syncs the cluster state with the Git repository.' },
];

/** Real hands-on repositories. Only add repos that exist. */
export const devopsRepos = [
  { name: 'devops-demoproject', url: 'https://github.com/MuthuSuresh5/devops-demoproject', note: 'Hands-on infrastructure practice (Terraform / HCL)' },
];

