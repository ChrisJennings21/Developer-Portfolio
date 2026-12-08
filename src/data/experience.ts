export interface Experience {
  date: string;
  title: string;
  company: string;
  description: string;
}

export const experiences: Experience[] = [
  {
    date: 'August 2026 — Present',
    title: 'Senior Software Engineer',
    company: 'Xerox, Dublin',
    description: 'Leading the design and delivery of features for an enterprise document management platform used by businesses across the UK and Ireland, with deployments of up to 10,000 users and tens of terabytes of documents. Full-stack across Vue, .NET and SQL Server, working directly with customers to shape solutions.',
  },
  {
    date: 'July 2023 — August 2026',
    title: 'Full Stack Software Engineer',
    company: 'Xerox, Dublin',
    description: 'Promoted to Senior in August 2026. Led the design and implementation of single sign-on across multiple identity providers, removing a key barrier for prospective customers and helping win 5+ new clients. Major contributor to modernising a 20-year-old codebase, and drove team-wide adoption of AI-assisted and autonomous development with Claude Code and Codex. Introduced Playwright integration and UI testing with automated test pipelines in Azure DevOps. Mentored developers and onboarded QA testers in a team of 3-4 developers and 1-2 QA engineers.',
  },
  {
    date: 'April 2022 — July 2023',
    title: 'Career Break',
    company: 'Travel',
    description: 'Took time out between roles to travel.',
  },
  {
    date: 'May 2019 — April 2022',
    title: 'Full Stack Software Developer',
    company: 'IRLCA, Dublin',
    description: 'Work placement and part-time during university, then full-time. Built features for regulation-compliant enterprise web applications using Angular, ASP.NET (C#), Entity Framework and SQL Server, contributing heavily to a project that went live at AstraZeneca. Implemented authentication and permission-based authorisation with Okta and other identity providers, plus an internal IAM system, and an electronic signature system with secure key management. Designed the AWS deployment architecture (EC2, VPC, AWS Backup). Published internal NuGet and Node packages and wrote unit tests with Karma. Achieved the highest probation review score in the company at the time.',
  },
  {
    date: '2017 — 2021',
    title: 'BSc Computer Applications',
    company: 'Dublin City University',
    description: 'Graduated with 2:1 honours. Relevant modules included Concurrent Programming, Object-Oriented Programming, Operating Systems, Software Engineering, Relational Database Design, Data Communication & Cryptography, AI & Machine Learning, and Computer Vision.',
  },
];
