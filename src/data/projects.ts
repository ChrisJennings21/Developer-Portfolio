export interface Project {
  number: string;
  title: string;
  description: string;
  tech: string[];
}

export const projects: Project[] = [
  {
    number: '01',
    title: 'Enterprise Document Management Platform',
    description: 'Full-stack platform at Xerox used by businesses across the UK and Ireland, with deployments of up to 10,000 users and tens of terabytes of documents. Leading feature design and customer projects with a Vue frontend and .NET backend, including single sign-on across multiple identity providers that helped win 5+ new clients.',
    tech: ['Vue 3', '.NET Core', 'SQL Server', 'Azure DevOps'],
  },
  {
    number: '02',
    title: 'Legacy Platform Modernisation',
    description: 'Major contributor to modernising a 20-year-old codebase: migrating tens of thousands of lines of core logic from .NET Framework 3.5 to .NET Core and the front end from Vue 2 to Vue 3, while keeping legacy WinForms applications supported. Reverse-engineered undocumented workflow-processing features and rebuilt them on the modern stack, improving performance by over 50%.',
    tech: ['.NET Core', 'Vue 3', 'WinForms', 'SQL Server'],
  },
  {
    number: '03',
    title: 'AI Engineering Tooling',
    description: "Built the team's AI engineering tooling: boundary packs and AI pipeline tools, multiple MCP servers, and a framework for ranking AI tools and models and continuously improving the AI context documents that guide generated code. Drove adoption across the team, with features completed per sprint up around 5x.",
    tech: ['Claude Code', 'Codex', 'MCP', 'TypeScript'],
  },
  {
    number: '04',
    title: 'Pharmaceutical Compliance System',
    description: 'High-level industry regulation-compliant web application that went live at AstraZeneca. Built with an Angular frontend, ASP.NET and Entity Framework backend on SQL Server, with unit test coverage using Karma.',
    tech: ['Angular', 'ASP.NET', 'Entity Framework', 'Karma'],
  },
  {
    number: '05',
    title: 'Identity & Electronic Signature System',
    description: 'Implemented authentication and permission-based authorisation with Okta and other identity providers, plus an internal IAM system. Built an electronic signature system for documents with secure key management, and designed the AWS deployment architecture it ran on.',
    tech: ['OAuth 2.0', 'Okta', 'C#', 'AWS (EC2, VPC)'],
  },
  {
    number: '06',
    title: 'Soccer Event Detection AI',
    description: 'Trained a TensorFlow model to detect events in soccer video from a 500 GB+ dataset, and built an Angular and Node.js web app that turns uploaded matches into highlight videos.',
    tech: ['Python', 'TensorFlow', 'Angular', 'Node.js'],
  },
];
