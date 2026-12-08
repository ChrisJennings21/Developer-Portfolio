export interface Skill {
  name: string;
  percentage: number;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend Development',
    skills: [
      { name: 'Vue 2 & 3', percentage: 92 },
      { name: 'Angular / React', percentage: 88 },
      { name: 'TypeScript / JavaScript', percentage: 92 },
      { name: 'HTML / CSS / SCSS', percentage: 95 },
    ],
  },
  {
    title: 'Backend Development',
    skills: [
      { name: 'C# / .NET & ASP.NET', percentage: 90 },
      { name: 'Entity Framework', percentage: 88 },
      { name: 'Node.js', percentage: 82 },
      { name: 'Python / Java', percentage: 75 },
      { name: 'SSO / OAuth 2.0 / IAM', percentage: 85 },
    ],
  },
  {
    title: 'Data, Testing & DevOps',
    skills: [
      { name: 'MSSQL / MySQL', percentage: 88 },
      { name: 'Playwright / Karma', percentage: 85 },
      { name: 'Azure DevOps Pipelines', percentage: 85 },
      { name: 'AWS (EC2, VPC)', percentage: 80 },
      { name: 'Git / CI/CD', percentage: 90 },
    ],
  },
  {
    title: 'AI Engineering',
    skills: [
      { name: 'Claude Code / Codex', percentage: 92 },
      { name: 'AI-Assisted & Autonomous Development', percentage: 90 },
      { name: 'MCP Servers', percentage: 88 },
      { name: 'GitHub Copilot', percentage: 85 },
    ],
  },
];
